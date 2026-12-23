// SPDX-License-Identifier: GPL-3.0-only
// Only mounted inside the Cards Due widget. Switching scenarios reuses the
// same aggregates and never changes Migaku's deck or scheduling settings.
function useDueForecast(stats) {
  const key = "migaku-due-pace";
  const mode = vue.ref("started");
  try {
    const saved = localStorage.getItem(key);
    if (["added", "none"].includes(saved)) mode.value = saved;
  } catch {}
  const estimate = vue.computed(() => projectDue(stats.value?.forecast, mode.value));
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
        h("span", `${Math.round(model.pass * 100)}% pass · ${paceDays}d`),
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
