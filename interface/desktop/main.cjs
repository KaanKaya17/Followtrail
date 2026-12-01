const {
  app,
  BrowserWindow,
  session,
  ipcMain,
  dialog,
  Notification,
  shell,
  clipboard,
  Tray,
  Menu,
  nativeImage,
  nativeTheme,
} = require("electron");
const path = require("node:path");
const os = require("node:os");
const fs = require("node:fs/promises");
const { existsSync } = require("node:fs");
const { pathToFileURL } = require("node:url");
const { Backend } = require("./service.cjs");
const { Background } = require("./background.cjs");
const { RendererUpdates } = require("./renderer-updates.cjs");
const themeBackgrounds = require('./theme.cjs');
const i18n = require('../web/i18n.js');
const profileLinks = require('../web/profile-links.js');
const t = (message, ...values) => i18n.translate(message, values, backend?.state?.settings.language || 'tr');
const {
  APP_ID,
  appIconPath,
  TOAST_ID,
  ensureShortcut,
  showNotification,
  changeNotification,
  openAccountNotification,
} = require("./notifications.cjs");
const { readAlertNotification, readReport, openReadAlert } = require("./read-alerts.cjs");

app.setName("Followtrail");
app.setAppUserModelId(APP_ID);
app.setToastActivatorCLSID(TOAST_ID);
const testArg = process.argv.find((x) => x.startsWith("--tracker-test-home="));
let testHome = null;
if (testArg) {
  testHome = path.resolve(testArg.slice("--tracker-test-home=".length));
  if (
    path.dirname(testHome).toLowerCase() !==
      path.resolve(os.tmpdir()).toLowerCase() ||
    !path.basename(testHome).startsWith("TrackerQA-")
  )
    throw new Error("Invalid isolated test home");
}
// The data folders keep the pre-Followtrail name so existing encrypted vaults keep opening.
app.setPath(
  "userData",
  testHome
    ? path.join(testHome, "electron")
    : path.join(app.getPath("appData"), "InstagramTracker-Desktop"),
);
const dataDir =
  testHome || path.join(process.env.LOCALAPPDATA, "InstagramTracker-Desktop");
const entry = path.join(__dirname, "..", "web", "desktop.html");
const entryUrl = pathToFileURL(entry).href;
let window,
  backend,
  background,
  quitting = false;
const rendererUpdates = new RendererUpdates({
  getWindow: () => window,
  getStatus: () => ({
    state: backend.state,
    busy: backend.busy,
    progress: backend.progress,
    error: backend.failure ? { message: backend.failure } : null,
  }),
});
const allowed = new Set([
  "export_browser_summary", "export_browser_content", "export_browser_insights", "export_browser_search", "export_browser_compare", "export_browser_comparison_page",
  "export_browser_portable_page", "export_browser_portable_close",
  "export_browser_text", "export_browser_media", "export_browser_close", "export_browser_browse", "export_browser_lists",
  "history_page", "history_detail",
  "state",
  "switch_account",
  "login",
  "import_counter",
  "refresh",
  "scan",
  "add_person",
  "search_people",
  "search_avatar",
  "cancel_search_images",
  "list_avatar",
  "list_page",
  "list_membership",
  "list_exception",
  "daily_stats",
  "daily_clear",
  "story_view",
  "story_fetch",
  "story_media",
  "story_clear",
  "profile_detail",
  "cancel_list_images",
  "save_person",
  "save_profile_about",
  "remove_person",
  "settings",
  "disconnect",
  "delete_all",
  "cancel",
  "code",
  "check_access",
  "notification_rule",
  "read_notification",
  "read_all_notifications",
  "wayback",
]);

function senderValid(event) {
  return (
    window &&
    event.sender === window.webContents &&
    event.senderFrame === window.webContents.mainFrame &&
    event.senderFrame.url.split("#")[0] === entryUrl
  );
}
function validate(operation, args) {
  if (
    !allowed.has(operation) ||
    !args ||
    typeof args !== "object" ||
    Array.isArray(args)
  )
    throw new Error("Invalid command");
  if (Buffer.byteLength(JSON.stringify(args)) > 12000)
    throw new Error("Command too large");
  const fields = {
    export_browser_text: ['token','index','record','offset','view'],
    export_browser_browse: ['token','index','query','offset','since','until','order','record'],
    export_browser_summary: ['token'],
    export_browser_content: ['token','month','day','offset'],
    export_browser_insights: ['token','offset'],
    export_browser_portable_page: ['section','offset','index'],
    export_browser_portable_close: [],
    export_browser_search: ['token','query','index','start'],
    export_browser_compare: ['token','candidate','reverse'],
    export_browser_comparison_page: ['token','direction','change','offset','query','order'],
    export_browser_lists: ['token'],
    export_browser_media: ['token','index'],
    export_browser_close: ['token'],
    history_page: ['accountId','revision','kind','type','personId','section','read','offset'],
    history_detail: ['accountId','revision','kind','id'],
    state: [],
    switch_account: ["id"],
    login: ["username", "password"],
    import_counter: [],
    refresh: ["id"],
    scan: ["id", "direction"],
    add_person: ["username", "id"],
    search_people: ["query"],
    search_avatar: ["token", "id"],
    cancel_search_images: [],
    daily_stats: ["accountId","id","metric","range"],
    daily_clear: ["accountId","id"],
    story_view: ["accountId","id"],
    story_fetch: ["accountId","id"],
    story_media: ["accountId","id","storyId"],
    story_clear: ["accountId","id"],
    list_page: ["accountId","revision","ownerId","peerOwnerId","direction","scanId","previousScanId","comparison","relation","query","offset"],
    list_membership: ["accountId","id"],
    list_exception: ["accountId","revision","id","enabled"],
    list_avatar: ["accountId", "ownerId", "direction", "scanId", "id"],
    profile_detail: ["accountId", "id", "fresh"],
    cancel_list_images: [],
    save_person: ["id", "favorite", "watching", "group", "note"],
    save_profile_about: ["accountId", "id", "about"],
    remove_person: ["id"],
    settings: [
      "theme",
      "language",
      "compact",
      "notifications",
      "automatic",
      "automaticLists",
      "automaticOwn",
      "interval",
      "investigateMissing",
      "historyRetentionDays",
      "dailyRetentionDays",
      "applyRetention",
    ],
    check_access: ["id"],
    notification_rule: ["id", "enabled", "fields"],
    read_notification: ["id"],
    read_all_notifications: ["accountId"],
    wayback: ["id", "enabled", "clear"],
    disconnect: [],
    delete_all: [],
    cancel: [],
    code: ["code"],
  }[operation];
  if (Object.keys(args).some((k) => !fields.includes(k)))
    throw new Error("Unknown command field");
}
function send(event) {
  if (event.state) {
    const mode = event.state.settings.theme || 'system';
    const source = mode === 'oled' ? 'dark' : mode;
    if (nativeTheme.themeSource !== source) nativeTheme.themeSource = source;
    window?.setBackgroundColor(themeBackgrounds[mode === 'oled' ? 'oled' : nativeTheme.shouldUseDarkColors ? 'dark' : 'light']);
  }
  background?.update();
  if (event.type === "ready" && (app.isPackaged || testHome || event.state?.settings.notifications)) {
    try {
      ensureShortcut({ app, shell, testHome, dataDir, language: backend.state?.settings.language || "tr" });
    } catch {
      event.notificationWarning =
        t("Uygulama kısayolu hazırlanamadı; uygulamayı kendi klasöründen açabilirsin.");
    }
  }
  rendererUpdates.send(event);
}
function open() {
  window = new BrowserWindow({
    width: 1440,
    height: 960,
    minWidth: 960,
    minHeight: 680,
    backgroundColor: themeBackgrounds[nativeTheme.shouldUseDarkColors ? 'dark' : 'light'],
    title: "Followtrail",
    icon: path.join(__dirname, '..', ...(app.isPackaged ? ['desktop'] : ['.cache']), 'app-icon.png'),
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      webSecurity: true,
      spellcheck: false,
    },
  });
  if(process.platform==='win32')window.setAppDetails({
    appId:APP_ID,
    appIconPath:appIconPath(app),
    appIconIndex:0,
    relaunchDisplayName:'Followtrail',
    relaunchCommand:`"${process.execPath}"${testHome ? ` --tracker-test-home="${testHome}"` : app.isPackaged ? '' : ` "${app.getAppPath()}"`}`,
  });
  window.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
  window.webContents.on('before-input-event', (_event, input) => {
    // Suppress only the native Reload accelerator. The renderer owns the
    // profile shortcut and its editing/busy/cooldown rules.
    window.webContents.setIgnoreMenuShortcuts(!!((input.control || input.meta) && !input.alt && !input.shift && input.key.toLowerCase() === 'r'));
  });
  window.webContents.on("will-navigate", (event, url) => {
    if (url.split("#")[0] !== entryUrl) event.preventDefault();
  });
  window.webContents.on("will-attach-webview", (event) =>
    event.preventDefault(),
  );
  window.loadFile(entry);
  background?.attach(window);
  rendererUpdates.attach(window);
}

function showWindow() {
  if (!app.isReady()) {
    app.whenReady().then(showWindow);
    return;
  }
  if (!window || window.isDestroyed()) open();
  if (window.isMinimized()) window.restore();
  window.show();
  window.focus();
}

if (!testHome && !app.requestSingleInstanceLock()) app.quit();
else
  app.whenReady().then(() => {
    session.defaultSession.setPermissionRequestHandler(
      (_contents, _permission, callback) => callback(false),
    );
    session.defaultSession.setPermissionCheckHandler(() => false);
    session.defaultSession.webRequest.onBeforeRequest((details, callback) => {
      callback({
        cancel:
          !details.url.startsWith("file:") &&
          !details.url.startsWith("data:image/jpeg;base64,") &&
          !(details.url.startsWith("blob:") && ["image","media"].includes(details.resourceType)) &&
          !details.url.startsWith("devtools:"),
      });
    });
    const packagedWorker = path.join(
      __dirname,
      "..",
      "worker",
      "tracker-worker.exe",
    );
    const worker = existsSync(packagedWorker)
      ? packagedWorker
      : path.join(
          __dirname,
          "..",
          ".cache",
          "worker-dist",
          "tracker-worker",
          "tracker-worker.exe",
        );
    backend = new Backend({
      executable: worker,
      dataDir,
      onEvent: send,
      appVersion: app.getVersion(),
      offline: !!testHome,
    });
    ipcMain.handle("tracker:command", async (event, operation, args = {}) => {
      if (!senderValid(event)) throw new Error("Untrusted sender");
      validate(operation, args);
      if (backend.busy && !["state", "code", "cancel"].includes(operation))
        return backend.command(operation, args);
      if (operation === "settings" && args.notifications === true) {
        try {
          ensureShortcut({ app, shell, testHome, dataDir, language: backend.state?.settings.language || "tr" });
        } catch {
          return {
            ok: false,
            error: {
              message:
                t("Windows bildirim kısayolu hazırlanamadı. Kayıt izinlerini kontrol et."),
            },
          };
        }
      }
      return backend.command(operation, args);
    });
    ipcMain.handle('tracker:read-report', async (event, reader, action) => {
      if (!senderValid(event)) throw new Error('Untrusted sender');
      // Built from the worker state, never from renderer text.
      const report = readReport(backend.state, reader, app.getVersion());
      if (!report || !['preview', 'copy', 'open'].includes(action)) return {ok: false};
      if (action === 'copy') clipboard.writeText(report.text);
      if (action === 'open') {
        if (testHome) return {ok: true, url: report.url, opened: false};
        await shell.openExternal(report.url);
      }
      return {ok: true, text: report.text};
    });
    ipcMain.handle('tracker:open-link',async(event,value)=>{
      if(!senderValid(event))throw new Error('Untrusted sender');
      const url=profileLinks.webUrl(value);
      if(!url)throw new Error('Invalid web link');
      if(testHome)return {ok:true,url,opened:false};
      await shell.openExternal(url);return {ok:true};
    });
    ipcMain.handle("tracker:open-dropped-archive", async (event, filename) => {
      if (!senderValid(event) || typeof filename !== "string" || !path.isAbsolute(filename) ||
          path.extname(filename).toLowerCase() !== ".zip")
        throw new Error("Invalid dropped archive");
      return backend.command("export_browser_open", {path:filename});
    });
    ipcMain.handle("tracker:prepare-dropped-comparison", async (event, token, filename) => {
      if (!senderValid(event) || typeof token !== "string" || !/^[0-9a-f]{32}$/.test(token) ||
          typeof filename !== "string" || !path.isAbsolute(filename) || path.extname(filename).toLowerCase() !== ".zip")
        throw new Error("Invalid dropped archive");
      return backend.command("export_browser_prepare_comparison", {token, path:filename});
    });
    ipcMain.handle("tracker:file", async (event, action, args = {}) => {
      const fileFields =
        action === "export_list" ? ["id", "direction", "snapshotId"] :
        action === "export_browser_save" ? ["token", "index", "name"] :
        action === "export_browser_prepare_comparison" || action === "export_browser_comparison_csv" ? ["token"] :
        action === "save_insight_image" ? ["png", "name"] :
        ["open_portable_backup","export_portable_backup"].includes(action) ? ["password"] : [];
      if (
        !args ||
        typeof args !== "object" ||
        Array.isArray(args) ||
        Object.keys(args).some((key) => !fileFields.includes(key))
      )
        throw new Error("Invalid file fields");
      if (
        !senderValid(event) ||
        ![
          "export_backup",
          "import_backup",
          "open_portable_backup", "export_portable_backup",
          "import_instagram_zip",
          "export_browser_open", "export_browser_save", "export_browser_prepare_comparison", "export_browser_comparison_csv",
          "save_insight_image",
          "export_list",
          "open_storage",
        ].includes(action)
      )
        throw new Error("Invalid file action");
      if (backend.busy && !action.startsWith("export_browser_"))
        return {
          ok: false,
          error: { message: t("Önce devam eden işlemi bitir veya iptal et.") },
        };
      const fileAccountId = backend.state?.activeAccountId;
      const accountChanged = () => backend.state?.activeAccountId !== fileAccountId;
      const accountChangedResult = () => ({ok:false,error:{message:t("Dosya seçimi sırasında hesap değişti. İlgili hesabı seçip yeniden dene.")}});
      if (action === "open_portable_backup" || action === "export_portable_backup") {
        const saving = action === "export_portable_backup";
        if (typeof args.password !== "string" || !args.password || Buffer.byteLength(args.password) > 512 ||
            (saving && Array.from(args.password).length < 12))
          throw new Error("Invalid backup password");
        const filters = [{ name: "Followtrail", extensions: ["trackerhistory"] }];
        const selection = saving
          ? await dialog.showSaveDialog(window, {filters, defaultPath:"Followtrail.trackerhistory"})
          : await dialog.showOpenDialog(window, {filters, properties:["openFile"]});
        if (selection.canceled) return {ok:true,cancelled:true};
        if (saving && accountChanged()) return accountChangedResult();
        return saving
          ? backend.command(action, {path:selection.filePath,password:args.password,account_id:fileAccountId})
          : backend.command("export_browser_portable_open", {path:selection.filePaths[0],password:args.password});
      }
      if (action === "open_storage") {
        await fs.mkdir(dataDir, { recursive: true });
        await shell.openPath(dataDir);
        return { ok: true };
      }
      if (action === "import_instagram_zip" || action === "export_browser_open" || action === "export_browser_prepare_comparison") {
        const selection = await dialog.showOpenDialog(window, {
          title: t("Instagram ZIP dosyasını seç"),
          properties: ["openFile"],
          filters: [{ name: "Instagram ZIP", extensions: ["zip"] }],
        });
        if (selection.canceled) return { ok: true, cancelled: true };
        return backend.command(action, { ...args, path: selection.filePaths[0] });
      }
      if (action === "export_browser_comparison_csv") {
        const selection = await dialog.showSaveDialog(window, {
          title: t("Karşılaştırmayı CSV olarak kaydet"),
          defaultPath: "Followtrail-zip-karsilastirma.csv",
          filters: [{ name: "CSV", extensions: ["csv"] }],
        });
        if (selection.canceled) return { ok: true, cancelled: true };
        return backend.command(action, { token: args.token, path: selection.filePath });
      }
      if (action === "save_insight_image") {
        // A numbers-only PNG drawn by the renderer; written here, never sent to the worker.
        if (typeof args.png !== "string" || args.png.length > 8_000_000 || !/^[A-Za-z0-9+/]+={0,2}$/.test(args.png) ||
            typeof args.name !== "string" || !/^Followtrail-\d{4}\.png$/.test(args.name))
          throw new Error("Invalid image");
        const image = Buffer.from(args.png, "base64");
        if (image.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a") throw new Error("Invalid image");
        const selection = await dialog.showSaveDialog(window, {
          title: t("İçgörü görselini kaydet"),
          defaultPath: args.name,
          filters: [{ name: "PNG", extensions: ["png"] }],
        });
        if (selection.canceled) return { ok: true, cancelled: true };
        await fs.writeFile(selection.filePath, image);
        return { ok: true };
      }
      if (action === "export_browser_save") {
        if (!Number.isSafeInteger(args.index) || args.index < 0 || typeof args.name !== 'string' || args.name.length > 512)
          throw new Error('Invalid archive entry');
        const name = path.win32.basename(args.name).replace(/[<>:"|?*\x00-\x1f]/g, '_') || 'instagram-export';
        const selection = await dialog.showSaveDialog(window, {defaultPath:name});
        if (selection.canceled) return {ok:true,cancelled:true};
        return backend.command(action, {token:args.token,index:args.index,path:selection.filePath});
      }
      if (action === "import_backup") {
        const selection = await dialog.showOpenDialog(window, {
          title: t("Şifreli gözlem yedeğini seç"),
          properties: ["openFile"],
          filters: [{ name: t("Followtrail yedeği"), extensions: ["trackerbackup"] }],
        });
        if (selection.canceled) return { ok: true, cancelled: true };
        if (accountChanged()) return accountChangedResult();
        const confirm = await dialog.showMessageBox(window, {
          type: "question",
          buttons: [t("Vazgeç"), t("Yedeği yükle")],
          defaultId: 0,
          cancelId: 0,
          message: t("Yerel gözlemler bu yedekle değiştirilsin mi?"),
          detail:
            t("Önceki depo şifreli önceki kopyada korunur. Oturum aktarılmaz; tekrar hesap bağlantısı gerekir. Mola bilgisi kısaltılmaz.") + " " + t("Günlük özetler birleştirilir; daha yeni günler korunur."),
        });
        if (confirm.response !== 1) return { ok: true, cancelled: true };
        if (accountChanged()) return accountChangedResult();
        return backend.command(action, { path: selection.filePaths[0] });
      }
      const backup = action === "export_backup";
      const selection = await dialog.showSaveDialog(window, {
        title: backup
          ? t("Şifreli gözlem yedeğini kaydet")
          : t("Listeyi CSV olarak dışa aktar"),
        defaultPath: backup
          ? "Followtrail.trackerbackup"
          : "Followtrail-liste.csv",
        filters: [
          {
            name: backup ? t("Followtrail yedeği") : "CSV",
            extensions: [backup ? "trackerbackup" : "csv"],
          },
        ],
      });
      if (selection.canceled) return { ok: true, cancelled: true };
      if (accountChanged()) return accountChangedResult();
      if (backup) return backend.command(action, { path: selection.filePath });
      const record =
        backend.state?.lists[`${String(args.id || "")}:${args.direction}`];
      const latest =
        record?.snapshots.find((s) => s.id === args.snapshotId) ||
        record?.snapshots.at(-1);
      if (!latest)
        return {
          ok: false,
          error: { message: t("Önce tamamlanmış bir liste kaydı oluştur.") },
        };
      return backend.command('export_list', {...args, snapshotId:latest.id, accountId:fileAccountId, path:selection.filePath});
    });
    backend.onNotifications = (entries) => {
      for (const entry of entries) {
        const content = changeNotification(entry, backend.state?.settings.language || 'tr');
        showNotification({
          Notification,
          title: entry.ownerUsername ? `${content.title} · @${entry.ownerUsername}` : content.title,
          body: content.body,
          onClick: () => openAccountNotification({entry, backend, showWindow, send,
            onBusy: () => send({type:'notification_warning', message:t("Bildirimi açmak için devam eden işlemi bitirip ilgili hesabı seç.")}),
          }),
          onFailure: () =>
            send({
              type: "notification_warning",
              message:
                t("Windows bildirimi gösterilemedi. Gözlem zaman çizelgesine kaydedildi."),
            }),
        });
      }
    };
    backend.onReadAlerts = (alerts) => {
      for (const alert of alerts) {
        const content = readAlertNotification(alert, backend.state?.settings.language || 'tr');
        showNotification({
          Notification,
          title: content.title,
          body: content.body,
          onClick: () => openReadAlert({alert, backend, showWindow, send,
            onBusy: () => send({type:'notification_warning', message:t("Bildirimi açmak için devam eden işlemi bitirip ilgili hesabı seç.")}),
          }),
          // The pause is also shown on the overview; a lost toast loses nothing.
          onFailure: () => {},
        });
      }
    };
    open();
    const packaged = existsSync(path.join(__dirname, "tray.png"));
    const trayIcon = (suffix) =>
      nativeImage.createFromPath(
        packaged
          ? path.join(__dirname, `tray${suffix}.png`)
          : path.join(__dirname, "..", ".cache", `tray-icon${suffix}.png`),
      );
    const image = trayIcon("");
    if (image.isEmpty())
      throw new Error(
        "Followtrail tray icon is missing. Rebuild the desktop package.",
      );
    const badgeImages = new Map();
    // "1".."9" or "9+"; a missing variant keeps the current icon.
    const cachedBadge = (kind, label, load) => {
      const key = `${kind}:${label}`;
      if (!badgeImages.has(key)) {
        const badged = load(label.replace("+", "plus"));
        badgeImages.set(key, badged.isEmpty() ? null : badged);
      }
      return badgeImages.get(key);
    };
    const badgeImage = (label) => cachedBadge("tray", label, (name) => trayIcon(`-badge-${name}`));
    const overlayImage = (label) =>
      cachedBadge("taskbar", label, (name) =>
        nativeImage.createFromPath(path.join(__dirname, ...(packaged ? [] : ["..", ".cache"]), `taskbar-badge-${name}.png`)),
      );
    background = new Background({
      Tray,
      Menu,
      image,
      badgeImage,
      overlayImage,
      showWindow,
      openNotifications: () => {
        showWindow();
        send({ type: "open_page", page: "notifications" });
      },
      quit: () => app.quit(),
      backend,
    });
    background.attach(window);
    backend.start();
    app.on("activate", showWindow);
  });
app.on("second-instance", showWindow);
app.on("window-all-closed", () => {
  if (!background || quitting) app.quit();
});
app.on("before-quit", (event) => {
  if (backend && !quitting) {
    event.preventDefault();
    quitting = true;
    background?.beginQuit();
    backend.stop().finally(() => app.quit());
  }
});
app.on("will-quit", () => background?.destroy());
