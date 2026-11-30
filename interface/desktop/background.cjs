// Main-process lifetime and scheduler; renderer visibility cannot pause them.
const i18n = require('../web/i18n.js');
class Background {
  constructor({
    Tray,
    Menu,
    image,
    badgeImage = () => null,
    overlayImage = () => null,
    showWindow,
    openNotifications = showWindow,
    quit,
    backend,
    clock = () => Date.now() / 1000,
    schedule = setInterval,
    unschedule = clearInterval,
  }) {
    this.backend = backend;
    this.Menu = Menu;
    this.clock = clock;
    this.unschedule = unschedule;
    this.stopping = false;
    this.image = image;
    this.badgeImage = badgeImage;
    this.overlayImage = overlayImage;
    this.badge = "";
    this.window = null;
    this.overlay = "";
    this.overlayLabel = "";
    this.tray = new Tray(image);
    this.tray.on("click", showWindow);
    this.tray.on("double-click", showWindow);
    this.showWindow = showWindow;
    this.openNotifications = openNotifications;
    this.quit = quit;
    this.update();
    this.timer = schedule(() => this.tick(), 5000);
    this.timer.unref?.();
  }
  attach(window) {
    window.on("close", (event) => {
      if (!this.stopping && !this.tray.isDestroyed()) {
        event.preventDefault();
        window.hide();
      }
    });
    this.window = window;
    this.setOverlay(this.overlay, this.overlayLabel, true);
    // hide() removes the taskbar button and show() creates a new one without
    // the overlay, so set it again each time the window comes back.
    window.on("show", () => this.setOverlay(this.overlay, this.overlayLabel, true));
  }
  // The same count on the taskbar button while the window has one; Windows
  // clears the overlay with a null image.
  setOverlay(badge, label, force = false) {
    this.overlay = badge;
    this.overlayLabel = label;
    const shown = JSON.stringify([badge, label]);
    // setOverlayIcon exists only on Windows.
    if (!this.window?.setOverlayIcon || this.window.isDestroyed?.() || (!force && shown === this.shownOverlay)) return;
    const image = badge ? this.overlayImage(badge) : null;
    if (badge && !image) return;
    this.window.setOverlayIcon(image, badge ? label : "");
    this.shownOverlay = shown;
  }
  tick() {
    const monitor = this.backend.state?.backgroundMonitor || this.backend.state?.monitor;
    if (
      !this.stopping &&
      !this.backend.busy &&
      this.backend.ready &&
      monitor?.enabled &&
      !monitor.held &&
      monitor.nextAt != null &&
      monitor.nextAt <= this.clock()
    ) {
      return this.backend.command("automatic", {}).catch(() => {});
    }
  }
  update() {
    if (this.stopping || this.tray.isDestroyed()) return;
    const selectedEnabled = !!this.backend.state?.settings.automatic;
    const enabled = this.backend.state?.backgroundMonitor?.enabled ?? selectedEnabled;
    const held = (this.backend.state?.backgroundMonitor || this.backend.state?.monitor)?.held;
    const language = this.backend.state?.settings.language || 'tr';
    const t = (message, ...values) => i18n.translate(message, values, language);
    // Unread count of the selected account; Windows has no tray badge API, so
    // the icon itself is swapped for a pre-rendered numbered variant.
    const unread = Math.max(0, Number(this.backend.state?.historyMeta?.notificationCounts?.unread?.all) || 0);
    const badge = unread === 0 ? "" : unread > 9 ? "9+" : String(unread);
    if (badge !== this.badge) {
      const image = badge ? this.badgeImage(badge) : this.image;
      if (image) {
        this.tray.setImage(image);
        this.badge = badge;
      }
    }
    this.setOverlay(badge, unread ? t("{0} okunmamış bildirim", unread) : "");
    // Selected-account timing, as on the overview's check status card.
    const state = this.backend.state;
    const accountId = state?.account?.id;
    const lastAt = state?.account?.observedAt;
    const monitor = state?.monitor || {};
    const nextAt = state?.gate?.manualOnly || monitor.held || !monitor.enabled || !Number.isFinite(monitor.nextAt) ? null : monitor.nextAt;
    const menuState = JSON.stringify([enabled, selectedEnabled, state?.activeAccountId, !!held, !!this.backend.ready, !!this.backend.busy, language, unread, accountId, lastAt, nextAt]);
    if (menuState === this.menuState) return;
    const time = (value) => {
      if (!value) return null;
      const at = new Date(value * 1000);
      const today = at.toDateString() === new Date(this.clock() * 1000).toDateString();
      return today
        ? new Intl.DateTimeFormat(i18n.locale(language), { timeStyle: "short" }).format(at)
        : i18n.formats(language).date.format(at);
    };
    const idle = !this.backend.ready || this.backend.busy;
    const status = !this.backend.ready
      ? t("Yerel hizmet hazır değil")
      : !enabled
        ? t("Otomatik kontrol kapalı")
        : held
          ? t("Otomatik kontrol bekliyor")
          : t("Otomatik kontrol açık");
    this.tray.setToolTip(`Followtrail — ${status}` + (unread ? `\n${t("{0} okunmamış bildirim", unread)}` : ""));
    this.tray.setContextMenu(
      this.Menu.buildFromTemplate([
        { label: t("Followtrail'i aç"), click: this.showWindow },
        { label: unread ? `${t("Bildirimler")} (${unread})` : t("Bildirimler"), click: this.openNotifications },
        {
          label: t("Tümünü okundu olarak işaretle"),
          enabled: !!unread && !!accountId && !idle,
          click: async () => {
            try {
              await this.backend.command("read_all_notifications", { accountId });
            } finally {
              this.update();
            }
          },
        },
        { type: "separator" },
        { label: status, enabled: false },
        ...(accountId ? [
          { label: `${t("Son kontrol")}: ${time(lastAt) || t("Henüz yok")}`, enabled: false },
          { label: `${t("Sonraki kontrol")}: ${time(nextAt) || t("Planlanmadı")}`, enabled: false },
        ] : []),
        {
          label: this.backend.state?.accounts ? t("Seçili hesabın otomatik kontrolü") : t("Otomatik profil kontrolü"),
          type: "checkbox",
          checked: selectedEnabled,
          enabled: !idle,
          click: async () => {
            try {
              await this.backend.command("settings", { automatic: !selectedEnabled });
            } finally {
              this.update();
            }
          },
        },
        { type: "separator" },
        { label: t("Tamamen çık"), click: this.quit },
      ]),
    );
    this.menuState = menuState;
  }
  beginQuit() {
    this.stopping = true;
    this.unschedule(this.timer);
  }
  destroy() {
    this.beginQuit();
    if (!this.tray.isDestroyed()) this.tray.destroy();
  }
}
module.exports = { Background };
