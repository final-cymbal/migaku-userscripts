// SPDX-License-Identifier: GPL-3.0-only
// Only accept explicit retention targets. A pass rate or a retention statistic
// cannot tell us which target the learner chose.
function targetPercent(raw) {
  if (typeof raw !== "number" && typeof raw !== "string") return null;
  const text = String(raw).trim();
  if (!/^(?:\d+(?:[.,]\d+)?|[.,]\d+)\s*%?$/.test(text)) return null;
  const n = Number(text.replace(/%$/, "").replace(",", "."));
  const value = n > 0 && n < 1 && !text.endsWith("%") ? n * 100 : n;
  return value >= 50 && value <= 99.9 ? Math.round(value * 10) / 10 : null;
}

function detectedTarget(language) {
  try {
    const root = document.getElementById("app")?.__vue_app__;
    const stores = root?.config?.globalProperties?.$pinia?._s;
    if (!stores) return null;
    const values = new Set();
    for (const name of ["study", "user", "settings", "studySettings", "srs", "fsrs"]) {
      const store = stores.get(name);
      if (!store) continue;
      const seen = new Set();
      function read(cfg, fsrs, depth) {
        if (!cfg || typeof cfg !== "object" || depth > 4 || seen.has(cfg) ||
            (typeof cfg.lang === "string" && cfg.lang !== language) ||
            (typeof cfg.language === "string" && cfg.language !== language)) return;
        seen.add(cfg);
        if (cfg.fsrsEnabled === false || cfg.useFSRS === false || cfg.useFsrs === false ||
            (fsrs && cfg.enabled === false)) {
          values.add(null);
          return;
        }
        for (const key of ["fsrsDesiredRetention", "fsrsRetention", "desiredRetention",
            "targetRetention", "requestRetention", "desired_retention"]) {
          const value = targetPercent(cfg[key]);
          if (value) values.add(value);
        }
        if (fsrs && targetPercent(cfg.retention)) values.add(targetPercent(cfg.retention));
        // Limit traversal to specific configuration objects in the selected language.
        for (const key of ["settings", "studySettings", "srsSettings", "reviews", "fsrs", "fsrsSettings", language]) {
          read(cfg[key], fsrs || key.startsWith("fsrs"), depth + 1);
        }
      }
      read(store, name === "fsrs", 0);
    }
    return values.size === 1 ? [...values][0] : null;
  } catch { return null; }
}

const retentionKey = language => "migaku-due-retention-v1:" + language;
function forecastSettings(language, today) {
  let saved;
  try { saved = JSON.parse(localStorage.getItem(retentionKey(language))); } catch {}
  const detected = detectedTarget(language);
  const manual = targetPercent(saved?.manual);
  const target = manual || detected;
  let previous = targetPercent(saved?.previous), since = saved?.since;
  // Record the first observation of a changed target, never a guess based on grades.
  const last = targetPercent(saved?.target);
  if (target && last && last !== target) {
    previous = last;
    since = today;
  }
  if (!target || previous === target || !Number.isInteger(since) || since > today ||
      today - since >= sampleDays + forecastDaysAhead) previous = null;
  if (target && target !== last) {
    saveSetting(retentionKey(language), JSON.stringify({manual, target, previous, since}));
  }
  return {language, today, detected, manual, target, previous, since: previous ? since : null};
}

// Approximate the spacing change for past successful reviews with the FSRS-5
// interval ratio at fixed stability. This only influences estimated returns.
// https://github.com/open-spaced-repetition/awesome-fsrs/wiki/The-Algorithm
function spacingRatio(settings) {
  if (!settings?.previous || !settings.target) return 1;
  const factor = p => (100 / p) ** 2 - 1;
  return Math.min(1.75, Math.max(0.65, factor(settings.target) / factor(settings.previous)));
}
