// SPDX-License-Identifier: GPL-3.0-only
// Only mounted inside the Cards Due widget. Switching scenarios reuses the
// same aggregates and never changes Migaku's deck or scheduling settings.
function useDueForecast(stats, refresh) {
  const key = "migaku-due-pace";
  const mode = vue.ref("started");
  const custom = vue.ref(null);
  try {
    const saved = localStorage.getItem(key);
    if (["started28", "none"].includes(saved)) mode.value = saved;
    const target = Number(localStorage.getItem(key + "-custom"));
    if (Number.isSafeInteger(target) && target > 0) {
      custom.value = target;
      if (saved === "custom") mode.value = saved;
    }
  } catch {}
  const daily = vue.computed(() => {
    if (mode.value === "none") return 0;
    if (mode.value === "custom") return custom.value;
    return stats.value?.forecast?.[mode.value] ?? 0;
  });
  const estimate = vue.computed(() => projectDue(stats.value?.forecast, daily.value));
  const pace = value => value > 0 && value < 0.1 ? "<0.1"
    : value.toLocaleString(undefined, { maximumFractionDigits: 1 });
  let dialog;
  const close = () => dialog?.close();
  vue.onBeforeUnmount(close);
  vue.watch(stats, close);
  function makeDialog(title, fields) {
    const box = dialog = document.createElement("dialog");
    box.className = "MCS__decks MCS__retention";
    box.dataset.theme = document.documentElement.dataset.mgkTheme || "dark";
    box.setAttribute("aria-label", title);
    box.innerHTML = `<form>
      <header><strong>${title}</strong></header>
      ${fields}
      <p role="alert" hidden>Couldn’t save on this device. Check site storage.</p>
      <footer><button type="button">Cancel</button><button>Apply</button></footer>
    </form>`;
    box.querySelector("button").onclick = close;
    box.onkeydown = e => e.stopPropagation();
    box.onclose = () => { box.remove(); dialog = null; };
    document.body.append(box);
    return box;
  }

  function openPace() {
    const model = stats.value?.forecast;
    if (!model || dialog) return;
    const box = makeDialog("New cards per day", `
      <p>Each card counts on its first review. Averages include days off and exclude today.</p>
      <label><input type="radio" name="pace" value="started">Last 14 days <b></b></label>
      <label><input type="radio" name="pace" value="started28">Last 28 days <b></b></label>
      <label><input type="radio" name="pace" value="none">No new cards</label>
      <div class="MCS__custom">
        <label><input type="radio" name="pace" value="custom">Custom</label>
        <input aria-label="Custom new cards per day" name="daily" type="number" inputmode="numeric" min="0" step="1" placeholder="Cards/day">
      </div>
      <p>Only affects this forecast.</p>`);
    const form = box.querySelector("form");
    const {pace: choice, daily: input} = form.elements;
    for (const radio of choice) {
      const rate = radio.parentElement.querySelector("b");
      if (rate) rate.textContent = model[radio.value] == null ? "Unavailable" : pace(model[radio.value]) + "/day";
      radio.disabled = !!rate && model[radio.value] == null;
    }
    choice.value = mode.value;
    input.value = custom.value ?? "";
    input.onfocus = input.oninput = () => { choice.value = "custom"; };
    form.onchange = event => {
      if (event.target.name === "pace" && choice.value !== "custom") input.value = custom.value ?? "";
    };
    form.onsubmit = event => {
      event.preventDefault();
      if (model !== stats.value?.forecast || !choice.value) return close();
      let next = choice.value;
      const value = input.valueAsNumber;
      if (next === "custom") {
        if (!Number.isSafeInteger(value)) return input.focus();
        if (!value) next = "none";
      }
      try {
        if (next === "custom") localStorage.setItem(key + "-custom", value);
        localStorage.setItem(key, next);
      } catch {
        box.querySelector("[role=alert]").hidden = false;
        return;
      }
      if (next === "custom") custom.value = value;
      mode.value = next;
      close();
    };
    box.showModal();
  }

  // Use rounded differences so the parts always add up to the chart point.
  function breakdown(day) {
    const total = estimate.value?.cards[day];
    if (total == null) return [];
    const existing = Math.round(stats.value.forecast.cards[day]);
    const parts = [`~${existing - stats.value.counts[day]} returns`];
    if (total > existing) parts.push(`~${total - existing} from new cards`);
    return parts;
  }
  function openSettings() {
    const model = stats.value?.forecast;
    const saved = model?.settings;
    if (!saved || dialog) return;
    const box = makeDialog("FSRS forecast", `
      <p class="MCS__recall"></p>
      <p class="MCS__projection"></p>
      <p class="MCS__detected"></p>
      <label>Target (%)<input name="targetPct" type="number" inputmode="decimal" min="50" max="99.9" step="0.1"></label>
      <label>Previous target (%)<input name="previous" type="number" inputmode="decimal" min="50" max="99.9" step="0.1" placeholder="Optional"></label>
      <label hidden>Days since switch<input name="days" type="number" inputmode="numeric" min="0" max="42" value="0"></label>
      <p>After a switch, enter the previous target to adjust older intervals. This only changes the forecast.</p>`);
    const form = box.querySelector("form");
    const {targetPct, previous, days} = form.elements;
    box.querySelector(".MCS__recall").textContent = model.graded
      ? `Last 14 complete days · ${model.correct}/${model.graded} correct (${(100 * model.correct / model.graded).toFixed(1)}%). Giving recent days more weight yields ${(model.pass * 100).toFixed(1)}%.`
      : "";
    box.querySelector(".MCS__projection").textContent =
      `In 7 days · ${stats.value.counts[7]} scheduled + ${breakdown(7).join(" + ")}.`;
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
    const warning = daily.value > 0 && (model.sparseStarts
      ? "Limited history · some new-card repeats may be missing"
      : model.usedOlder ? "New-card repeats estimated from earlier starts" : "");
    const period = mode.value === "started" ? " · 14d" : mode.value === "started28" ? " · 28d" : "";
    const label = mode.value === "none" ? "No new cards" : `${pace(daily.value)} new/day${period}`;
    const average = model.graded ? model.correct / model.graded : model.pass;
    return h("div", { class: "MCS__forecast" }, [
      h("div", { class: "MCS__outlook", title: data.labels[day] }, [
        "In 7 days ",
        h("strong", `~${estimate.value.cards[day]} cards`),
        h("span", scheduled)
      ]),
      h("div", { class: "MCS__pace" }, [
        h("span", { title: "Active cards over 14 complete days. Open FSRS for the forecast breakdown." },
          `${Math.round(average * 100)}% pass · 14d`),
        model.settings && h("button", {
          class: "MCS__target", type: "button", "aria-haspopup": "dialog",
          title: "FSRS target for the forecast", onClick: openSettings
        }, model.settings.target ? `FSRS ${model.settings.target}%` : "Set FSRS"),
        h("button", {
          class: "MCS__target", type: "button", "aria-haspopup": "dialog",
          title: "First reviews per day for the forecast", onClick: openPace
        }, label)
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
      ? scheduled : [scheduled, ...breakdown(day), `~${attempts} reviews incl. retries`];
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
