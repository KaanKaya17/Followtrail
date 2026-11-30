const test = require("node:test");
const assert = require("node:assert/strict");
const { EventEmitter } = require("node:events");
const { Background } = require("./background.cjs");

function setup() {
  class Tray extends EventEmitter {
    isDestroyed() {
      return !!this.destroyed;
    }
    setToolTip(value) {
      this.tooltip = value;
    }
    setContextMenu(value) {
      this.menu = value;
    }
    setImage(value) {
      this.image = value;
    }
    destroy() {
      this.destroyed = true;
    }
  }
  const calls = [],
    actions = [];
  const backend = {
    ready: true,
    busy: false,
    state: {
      settings: { automatic: true },
      monitor: { enabled: true, held: false, nextAt: 100 },
    },
    command: async (operation, args) => {
      calls.push({ operation, args });
    },
  };
  let scheduled, interval, cleared;
  const owner = new Background({
    Tray,
    Menu: { buildFromTemplate: (x) => x },
    image: { badge: "" },
    badgeImage: (label) => ({ badge: label }),
    overlayImage: (label) => ({ overlay: label }),
    backend,
    clock: () => 100,
    showWindow: () => actions.push("show"),
    quit: () => actions.push("quit"),
    schedule: (callback, ms) => {
      scheduled = callback;
      interval = ms;
      return "timer";
    },
    unschedule: (timer) => {
      cleared = timer;
    },
  });
  return {
    owner,
    backend,
    calls,
    actions,
    tick: () => scheduled(),
    interval: () => interval,
    cleared: () => cleared,
  };
}

test("five-second coordinator runs a due check even when the window is hidden", async () => {
  const s = setup(),
    window = new EventEmitter();
  window.hide = () => {
    window.hidden = true;
  };
  s.owner.attach(window);
  let prevented = false;
  window.emit("close", {
    preventDefault() {
      prevented = true;
    },
  });
  assert.equal(prevented, true);
  assert.equal(window.hidden, true);
  assert.equal(s.interval(), 5000);
  await s.tick();
  assert.deepEqual(s.calls, [{ operation: "automatic", args: {} }]);
});

test('aggregate monitor services a due unselected account while tray toggle remains selected-account scoped',async()=>{
  const s=setup();
  s.backend.state.settings.automatic=false;
  s.backend.state.monitor={enabled:false,held:true,nextAt:null};
  s.backend.state.accounts=[{id:'100'},{id:'400'}];
  s.backend.state.activeAccountId='100';
  s.backend.state.backgroundMonitor={enabled:true,held:false,nextAt:100};
  s.owner.update();
  await s.tick();
  assert.deepEqual(s.calls,[{operation:'automatic',args:{}}]);
  assert.match(s.owner.tray.tooltip,/açık/);
  const toggle=s.owner.tray.menu.find(row=>row.type==='checkbox');
  assert.equal(toggle.checked,false);
  assert.match(toggle.label,/Seçili/);
  await toggle.click();
  assert.deepEqual(s.calls.at(-1),{operation:'settings',args:{automatic:true}});
});
test("busy, disabled, held, startup, and future states send no automatic command", async () => {
  for (const change of [
    (s) => (s.backend.busy = true),
    (s) => (s.backend.ready = false),
    (s) => (s.backend.state.monitor.enabled = false),
    (s) => (s.backend.state.monitor.held = true),
    (s) => (s.backend.state.monitor.nextAt = 101),
    (s) => (s.backend.state.monitor.nextAt = null),
  ]) {
    const s = setup();
    change(s);
    await s.tick();
    assert.equal(s.calls.length, 0);
  }
});
test("tray open, toggle and explicit quit use the same application callbacks", async () => {
  const s = setup();
  s.owner.tray.emit("click");
  s.owner.tray.emit("double-click");
  s.owner.tray.menu.find((item) => item.label === "Followtrail'i aç").click();
  await s.owner.tray.menu.find((item) => item.type === "checkbox").click();
  s.owner.tray.menu.find((item) => item.label === "Tamamen çık").click();
  assert.deepEqual(s.actions, ["show", "show", "show", "quit"]);
  assert.deepEqual(s.calls, [
    { operation: "settings", args: { automatic: false } },
  ]);
});
test("quitting cancels the coordinator, permits window destruction and removes tray", async () => {
  const s = setup(),
    window = new EventEmitter();
  window.hide = () => assert.fail("must not hide during quit");
  s.owner.attach(window);
  s.owner.beginQuit();
  window.emit("close", {
    preventDefault() {
      assert.fail("quit must close");
    },
  });
  await s.tick();
  assert.equal(s.calls.length, 0);
  assert.equal(s.cleared(), "timer");
  s.owner.destroy();
  assert.equal(s.owner.tray.isDestroyed(), true);
});

test("progress events reuse the tray menu until an actionable state changes", () => {
  const s = setup();
  const initial = s.owner.tray.menu;
  for (let n = 0; n < 100; n++) s.owner.update();
  assert.equal(s.owner.tray.menu, initial);
  s.backend.busy = true; s.owner.update();
  const busyMenu = s.owner.tray.menu;
  assert.notEqual(busyMenu, initial);
  assert.equal(busyMenu.find(item => item.type === 'checkbox').enabled, false);
  s.backend.busy = false; s.owner.update();
  assert.equal(s.owner.tray.menu.find(item => item.type === 'checkbox').enabled, true);
});

test("changing display language refreshes the tray without touching automatic preferences", () => {
  const s = setup();
  s.backend.state.settings.language = 'en'; s.owner.update();
  assert.equal(s.owner.tray.menu[0].label, 'Open Followtrail');
  assert.match(s.owner.tray.tooltip, /Automatic checks enabled/);
  assert.equal(s.backend.state.settings.automatic, true);
  s.backend.state.settings.language = 'tr'; s.owner.update();
  assert.equal(s.owner.tray.menu[0].label, "Followtrail'i aç");
});

test("tray icon shows the selected account's unread count as 1-9 or 9+", () => {
  const s = setup();
  const unread = (count) => {
    s.backend.state.historyMeta = { notificationCounts: { unread: { all: count } } };
    s.owner.update();
  };
  assert.equal(s.owner.tray.image, undefined);
  assert.doesNotMatch(s.owner.tray.tooltip, /okunmamış/);
  unread(1);
  assert.deepEqual(s.owner.tray.image, { badge: "1" });
  assert.match(s.owner.tray.tooltip, /\n1 okunmamış bildirim$/);
  unread(9);
  assert.deepEqual(s.owner.tray.image, { badge: "9" });
  unread(10);
  assert.deepEqual(s.owner.tray.image, { badge: "9+" });
  assert.match(s.owner.tray.tooltip, /10 okunmamış bildirim/);
  s.backend.state.settings.language = "en";
  unread(2);
  assert.match(s.owner.tray.tooltip, /\n2 unread notifications$/);
  unread(0);
  assert.deepEqual(s.owner.tray.image, { badge: "" });
  assert.doesNotMatch(s.owner.tray.tooltip, /unread/);
});

test("tray icon is replaced only when the badge changes and keeps the icon if a variant is missing", () => {
  const s = setup();
  let swaps = 0;
  const setImage = s.owner.tray.setImage.bind(s.owner.tray);
  s.owner.tray.setImage = (value) => { swaps++; setImage(value); };
  s.backend.state.historyMeta = { notificationCounts: { unread: { all: 12 } } };
  s.owner.update();
  s.backend.state.historyMeta.notificationCounts.unread.all = 40;
  s.owner.update();
  assert.equal(swaps, 1);
  s.owner.badgeImage = () => null;
  s.backend.state.historyMeta.notificationCounts.unread.all = 3;
  s.owner.update();
  assert.equal(swaps, 1);
  assert.deepEqual(s.owner.tray.image, { badge: "9+" });
});

test("tray menu opens notifications, marks the selected account read and shows check times", async () => {
  const s = setup();
  const at = (h, m) => new Date(2026, 10, 28, h, m).getTime() / 1000;
  Object.assign(s.backend.state, {
    account: { id: "100", observedAt: at(14, 20) },
    monitor: { enabled: true, held: false, nextAt: at(14, 50) },
    historyMeta: { notificationCounts: { unread: { all: 3 } } },
  });
  s.owner.clock = () => at(14, 30);
  let opened = 0;
  s.owner.openNotifications = () => opened++;
  s.owner.update();
  const menu = s.owner.tray.menu;
  const item = (pattern) => menu.find((row) => pattern.test(row.label || ""));
  item(/^Bildirimler \(3\)$/).click();
  assert.equal(opened, 1);
  const time = (h, m) => new Intl.DateTimeFormat("tr-TR", { timeStyle: "short" }).format(new Date(2026, 10, 28, h, m));
  assert.equal(item(/^Son kontrol:/).label, `Son kontrol: ${time(14, 20)}`);
  assert.equal(item(/^Sonraki kontrol:/).label, `Sonraki kontrol: ${time(14, 50)}`);
  assert.equal(item(/^Son kontrol:/).enabled, false);
  await item(/okundu/).click();
  assert.deepEqual(s.calls.at(-1), { operation: "read_all_notifications", args: { accountId: "100" } });

  s.backend.state.historyMeta.notificationCounts.unread.all = 0;
  s.backend.state.monitor.held = true;
  s.backend.state.account.observedAt = at(9, 5) - 86400;
  s.owner.update();
  assert.equal(s.owner.tray.menu.find((row) => /okundu/.test(row.label || "")).enabled, false);
  assert.ok(s.owner.tray.menu.some((row) => row.label === "Bildirimler"));
  assert.ok(s.owner.tray.menu.some((row) => row.label === "Sonraki kontrol: Planlanmadı"));
  assert.doesNotMatch(s.owner.tray.menu.find((row) => /^Son kontrol:/.test(row.label || "")).label, new RegExp(`^Son kontrol: ${time(9, 5)}$`));

  s.backend.busy = true; s.owner.update();
  s.backend.state.historyMeta.notificationCounts.unread.all = 5; s.owner.update();
  assert.equal(s.owner.tray.menu.find((row) => /okundu/.test(row.label || "")).enabled, false);
});

test("tray menu leaves out check times before an account is connected", () => {
  const s = setup();
  assert.equal(s.owner.tray.menu.some((row) => /kontrol:/.test(row.label || "")), false);
  s.backend.state.settings.language = "en";
  s.backend.state.account = { id: "100", observedAt: null };
  s.owner.update();
  assert.ok(s.owner.tray.menu.some((row) => row.label === "Last checked: Not yet"));
  assert.ok(s.owner.tray.menu.some((row) => row.label === "Notifications"));
});

test("taskbar button shows the same unread badge and clears it at zero", () => {
  const s = setup();
  const window = new EventEmitter();
  const overlays = [];
  window.setOverlayIcon = (image, description) => overlays.push([image, description]);
  s.backend.state.historyMeta = { notificationCounts: { unread: { all: 4 } } };
  s.owner.update();
  assert.equal(overlays.length, 0);
  s.owner.attach(window);
  assert.deepEqual(overlays, [[{ overlay: "4" }, "4 okunmamış bildirim"]]);
  s.owner.update();
  assert.equal(overlays.length, 1);
  s.backend.state.historyMeta.notificationCounts.unread.all = 25;
  s.owner.update();
  assert.deepEqual(overlays.at(-1), [{ overlay: "9+" }, "25 okunmamış bildirim"]);
  s.backend.state.settings.language = "en";
  s.owner.update();
  assert.deepEqual(overlays.at(-1), [{ overlay: "9+" }, "25 unread notifications"]);
  s.backend.state.historyMeta.notificationCounts.unread.all = 0;
  s.owner.update();
  assert.deepEqual(overlays.at(-1), [null, ""]);
  const count = overlays.length;
  s.owner.overlayImage = () => null;
  s.backend.state.historyMeta.notificationCounts.unread.all = 2;
  s.owner.update();
  assert.equal(overlays.length, count);
});

test("taskbar badge is set again when a hidden window is shown", () => {
  // Windows drops the overlay with the taskbar button on hide().
  const s = setup();
  const window = new EventEmitter();
  const overlays = [];
  window.setOverlayIcon = (image, description) => overlays.push([image, description]);
  s.owner.attach(window);
  s.backend.state.historyMeta = { notificationCounts: { unread: { all: 3 } } };
  s.owner.update();
  const count = overlays.length;
  s.owner.update();
  assert.equal(overlays.length, count);
  window.emit("show");
  assert.equal(overlays.length, count + 1);
  assert.deepEqual(overlays.at(-1), [{ overlay: "3" }, "3 okunmamış bildirim"]);
  s.backend.state.historyMeta.notificationCounts.unread.all = 0;
  s.owner.update();
  window.emit("show");
  assert.deepEqual(overlays.at(-1), [null, ""]);
});
