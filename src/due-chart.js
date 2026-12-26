// SPDX-License-Identifier: GPL-3.0-only
// Only mounted inside the Cards Due widget. Switching scenarios reuses the
// same aggregates and never changes Migaku's deck or scheduling settings.
function useDueForecast(stats, refresh) {
  const key = "migaku-due-pace";
  const mode = vue.ref("started");
  try {
    const saved = localStorage.getItem(key);
    if (["added", "none"].includes(saved)) mode.value = saved;
  } catch {}
  const estimate = vue.computed(() => projectDue(stats.value?.forecast, mode.value));
  let dialog;
  const close = () => dialog?.close();
  vue.onBeforeUnmount(close);
  vue.watch(stats, close);
  function openSettings() {
    const saved = stats.value?.forecast?.settings;
    if (!saved || dialog) return;
    const box = dialog = document.createElement("dialog");
    box.className = "MCS__decks MCS__retention";
    box.dataset.theme = document.documentElement.dataset.mgkTheme || "dark";
    box.setAttribute("aria-label", "FSRS forecast");
    box.innerHTML = `<form>
      <header><strong>FSRS forecast</strong></header>
      <p class="MCS__detected"></p>
      <label>Target (%)<input name="targetPct" type="number" inputmode="decimal" min="50" max="99.9" step="0.1"></label>
      <label>Previous target (%)<input name="previous" type="number" inputmode="decimal" min="50" max="99.9" step="0.1" placeholder="Optional"></label>
      <label hidden>Days since switch<input name="days" type="number" inputmode="numeric" min="0" max="42" value="0"></label>
      <p>Recent reviews count more. Changes here only affect this forecast. Your study settings stay the same.</p>
      <p role="alert" hidden>Couldn’t save on this device. Check site storage.</p>
      <footer><button type="button">Cancel</button><button>Apply</button></footer>
    </form>`;
    const form = box.querySelector("form");
    const {targetPct, previous, days} = form.elements;
    box.querySelector(".MCS__detected").textContent = saved.detected
      ? `Migaku reports ${saved.detected}%. Leave Target blank to follow it automatically.`
      : "Enter your Migaku target or leave it blank to use review history alone.";
    targetPct.placeholder = saved.detected ? `Auto ${saved.detected}` : "History";
    targetPct.value = saved.manual || "";
    previous.value = saved.previous || "";
    if (saved.previous) days.value = saved.today - saved.since;
    function update() {
      const current = targetPercent(targetPct.value) || saved.detected;
      previous.disabled = !current;
      days.required = !!current && !!previous.value && Number(previous.value) !== current;
      days.parentElement.hidden = !days.required;
      days.disabled = !days.required;
    }
    targetPct.onchange = () => {
      const value = targetPercent(targetPct.value) || saved.detected;
      if (value && saved.target && value !== saved.target && (!previous.value || Number(previous.value) === saved.previous)) {
        previous.value = saved.target;
        days.value = 0;
      }
      update();
    };
    targetPct.oninput = previous.oninput = update;
    update();
    box.querySelector("button").onclick = close;
    form.onsubmit = event => {
      event.preventDefault();
      if (saved !== stats.value?.forecast?.settings) return close();
      const manual = targetPercent(targetPct.value);
      const target = manual || saved.detected;
      const config = {manual, target, previous: days.required ? targetPercent(previous.value) : null,
        since: saved.today - Number(days.value)};
      try {
        localStorage.setItem(retentionKey(saved.language), JSON.stringify(config));
      } catch {
        box.querySelector("[role=alert]").hidden = false;
        return;
      }
      close();
      refresh();
    };
    box.onkeydown = e => e.stopPropagation();
    box.onclose = () => { box.remove(); dialog = null; };
    document.body.append(box);
    box.showModal();
  }

  function summary() {
    const { h } = vue;
    const data = stats.value;
    if (!data) return null;
    const model = data.forecast;
    const day = 7;
    const scheduled = `${data.counts[day] || 0} scheduled`;
    if (!model) return h("div", { class: "MCS__forecast" },
      `In 7 days · ${scheduled} · Forecast needs more history`);
    const warning = model[mode.value] > 0 && (model.sparseStarts
      ? "Limited history · some new-card repeats may be missing"
      : model.usedOlder ? "New-card repeats estimated from earlier starts" : "");
    const pace = value => value.toLocaleString(undefined, { maximumFractionDigits: 1 });
    return h("div", { class: "MCS__forecast" }, [
      h("div", { class: "MCS__outlook", title: data.labels[day] }, [
        "In 7 days ",
        h("strong", `~${estimate.value.cards[day]} cards`),
        h("span", scheduled)
      ]),
      h("div", { class: "MCS__pace" }, [
        h("span", { title: "14 complete days, weighted toward recent reviews" },
          `${Math.round(model.pass * 100)}% pass`),
        model.settings && h("button", {
          class: "MCS__target", type: "button", "aria-haspopup": "dialog",
          title: "FSRS target for the forecast", onClick: openSettings
        }, model.settings.target ? `FSRS ${model.settings.target}%` : "Set FSRS"),
        h("select", {
          "aria-label": "New cards per day for the forecast",
          title: "Use daily averages from the last 14 complete days or pause new cards",
          value: mode.value,
          onChange(event) {
            mode.value = event.target.value;
            saveSetting(key, mode.value);
          }
        }, [
          h("option", { value: "started" }, `${pace(model.started)} started/day`),
          h("option", { value: "added" }, `${pace(model.added)} added/day`),
          h("option", { value: "none" }, "No new cards")
        ])
      ]),
      warning ? h("small", { style: { width: "100%" } }, warning) : null
    ]);
  }
  function line(color) {
    return {
      label: "Forecast", type: "line", data: estimate.value.cards,
      stack: "forecast", yAxisID: "y", order: 0, borderColor: color,
      backgroundColor: color, borderWidth: 2, pointRadius: 1.5,
      pointHoverRadius: 4, fill: false
    };
  }
  function footer(items) {
    const day = items[0]?.dataIndex;
    const count = stats.value?.counts[day];
    if (count == null) return "";
    const scheduled = `Scheduled: ${count}`;
    const attempts = estimate.value?.reviews[day];
    return attempts == null || !items.some(i => i.dataset.stack === "forecast")
      ? scheduled : [scheduled, `~${attempts} reviews incl. retries`];
  }
  function options(config, compact) {
    const { x, y, y1 } = config.scales;
    if (compact) {
      y.title.display = y1.title.display = x.title.display = false;
      Object.assign(config.plugins.legend.labels, {
        boxWidth: 8, boxHeight: 8, padding: 8, font: { size: 11 },
        generateLabels(chart) {
          return chart_js.Chart.defaults.plugins.legend.labels.generateLabels(chart)
            .map(label => label.text === "Cumulative Cards" ? { ...label, text: "Cumulative" } : label);
        }
      });
    }
    // Keep +7 aligned with the summary. Tooltips retain the full date.
    if (stats.value?.labels.length <= 31) {
      x.title.display = false;
      Object.assign(x.ticks, {
        minRotation: 0, maxRotation: 0, autoSkip: false,
        callback: value => value % 7 ? null : value ? `+${value}d` : "Today"
      });
    }
    return config;
  }
  return { estimate, summary, line, footer, options };
}
