/* Local request quota on the overview: how much of this account's hourly and
   24-hour budget is used and when each rolling window frees up again.
   Rendering reads the state only; it sends no request. */
window.TrackerRequestQuota = Object.freeze({
  render(t, num, date, budget) {
    const counted = ['accountHourUsed', 'accountDayUsed', 'sharedHourUsed', 'sharedDayUsed', 'accountHourly', 'accountDaily']
      .every(key => Number.isInteger(budget?.[key]) && budget[key] >= 0);
    if (!counted) return "";
    const stamp = value => Number.isFinite(value) && value > 0 ? value : 0;
    const reset = (used, limit, freeAt, clearAt) => {
      if (used >= limit && stamp(freeAt)) return t("Dolu · yer açılır: {0}", date(freeAt));
      if (used > 0 && stamp(clearAt)) return t("Sıfırlanır: {0}", date(clearAt));
      return t("Sayılan istek yok");
    };
    const meter = (label, used, limit, freeAt, clearAt) => {
      const shown = Math.min(used, limit);
      return `<div class="quota-meter"><div class="quota-head"><span>${label}</span><strong>${t("{0} / {1}", num(used), num(limit))}</strong></div>
        <meter min="0" max="${limit}" low="${Math.round(limit * 0.6)}" high="${Math.round(limit * 0.85)}" optimum="0" value="${shown}" aria-label="${label}: ${t("{0} / {1}", num(used), num(limit))}"></meter>
        <span class="quota-reset">${reset(used, limit, freeAt, clearAt)}</span></div>`;
    };
    return `<div class="monitor-quota" role="group" aria-label="${t("İstek kotası")}">
      <span class="eyebrow">${t("İstek kotası")}</span>
      <div class="quota-meters">${meter(t("Son 1 saat"), budget.accountHourUsed, budget.accountHourly, budget.accountHourFreeAt, budget.accountHourClearAt)}${meter(t("Son 24 saat"), budget.accountDayUsed, budget.accountDaily, budget.accountDayFreeAt, budget.accountDayClearAt)}</div>
      <p class="quota-note">${t("Bu hesap için uygulamanın kendi sınırıdır, Instagram’ın kotası değildir. Bütün hesaplar: son 1 saatte {0} / {1}, son 24 saatte {2} / {3}.",
        num(budget.sharedHourUsed), num(budget.sharedHourly), num(budget.sharedDayUsed), num(budget.sharedDaily))} ${t("Sayaçlar kayar: her istek 1 saat ve 24 saat sonra kendiliğinden düşer.")}</p>
    </div>`;
  },
});
