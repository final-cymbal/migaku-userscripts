// SPDX-License-Identifier: GPL-3.0-only
// Keep Stats preferences separate from Card Stats. An explicit single-deck
// choice stays single. For a checklist, new decks are included by default.
function useStatsDecks(language, available) {
  const all = APP_SETTINGS.DEFAULT_DECK_ID;
  const choice = vue.ref(all);
  const decks = vue.computed(() => available.value.filter(d => d.lang === language.value && d.id !== all));
  const included = vue.computed(() => {
    const wanted = choice.value;
    const skipped = new Set(Array.isArray(wanted) ? wanted : []);
    const ids = decks.value.map(d => d.id);
    const keep = ids.filter(id => Array.isArray(wanted) ? !skipped.has(id) : wanted === all || id === wanted);
    return keep.length ? keep : ids; // A previously selected deck may have been deleted.
  });
  // Each existing prepared query still binds one value. A single set of IDs
  // lets SQL aggregate across decks and deduplicate words shared by cards.
  const selectedDeckId = vue.computed(() =>
    included.value.length === decks.value.length ? all : JSON.stringify(included.value));
  const key = () => "migaku-stats-decks:v1:" + language.value;
  function restoreDecks(previous = all) {
    let saved;
    try { saved = JSON.parse(localStorage.getItem(key())); } catch {}
    const valid = Array.isArray(saved) ? saved.every(id => typeof id === "string") : typeof saved === "string";
    choice.value = valid ? saved : String(previous || all);
    if (!valid && language.value && choice.value !== all) saveSetting(key(), JSON.stringify(choice.value));
  }
  function applyDecks(ids, only) {
    if (!ids.size) return;
    const skipped = decks.value.map(d => d.id).filter(id => !ids.has(id));
    choice.value = only && ids.size === 1 ? [...ids][0] : skipped.length ? skipped : all;
    saveSetting(key(), JSON.stringify(choice.value));
  }
  return { decks, included, selectedDeckId, restoreDecks, applyDecks };
}

// The native dialog sits above the grid and traps focus. Only its list
// scrolls, even with the iOS keyboard open. Changes stay local until Apply.
function useStatsDeckPicker(store) {
  const label = vue.computed(() => {
    const count = store.included.length;
    return count === store.decks.length ? "Decks" : `Decks · ${count}/${store.decks.length}`;
  });
  let active;
  const close = () => active?.close();
  vue.onBeforeUnmount(close);
  vue.watch(() => store.language, close);
  function open() {
    if (active || !store.decks.length) return;
    const dialog = active = document.createElement("dialog");
    dialog.className = "MCS__decks";
    dialog.setAttribute("aria-labelledby", "mcs-decks-title");
    dialog.dataset.theme = store.theme;
    dialog.innerHTML = `<header><strong id="mcs-decks-title">Choose decks</strong>
        <button type="button" autofocus>Select all</button></header>
      <input type="search" aria-label="Find a deck" placeholder="Find a deck" autocomplete="off">
      <div class="MCS__deckList" role="group" aria-label="Decks to include"></div>
      <footer><output></output><button type="button">Cancel</button><button type="button">Apply</button></footer>`;
    const [all, cancel, apply] = dialog.querySelectorAll("button");
    const list = dialog.querySelector(".MCS__deckList");
    const search = dialog.querySelector("input");
    const count = dialog.querySelector("output");
    const ids = new Set(store.included);
    const decks = store.decks;
    const rows = [];
    let only = false, changed = false;
    function update() {
      count.textContent = `${ids.size} / ${decks.length} selected`;
      apply.disabled = !ids.size;
    }
    function select(id) {
      changed = true;
      only = id !== undefined;
      ids.clear();
      for (const {box} of rows) {
        box.checked = !only || id === box.value;
        if (box.checked) ids.add(box.value);
      }
      update();
    }
    for (const {id, name} of decks) {
      const row = document.createElement("div");
      const label = document.createElement("label");
      const box = document.createElement("input");
      box.type = "checkbox";
      box.value = id;
      box.checked = ids.has(id);
      box.onchange = () => {
        changed = true;
        only = false;
        if (box.checked) ids.add(id);
        else ids.delete(id);
        update();
      };
      label.append(box, name);
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = "Only";
      button.setAttribute("aria-label", "Only " + name);
      button.onclick = () => select(id);
      row.append(label, button);
      list.append(row);
      rows.push({row, box, text: name.toLowerCase()});
    }
    const empty = document.createElement("p");
    empty.textContent = "No matching decks";
    empty.hidden = true;
    list.append(empty);
    search.hidden = decks.length < 8;
    search.oninput = () => {
      const term = search.value.trim().toLowerCase();
      for (const {row, text} of rows) row.hidden = !text.includes(term);
      empty.hidden = rows.some(({row}) => !row.hidden);
      list.scrollTop = 0;
    };
    all.onclick = () => select();
    cancel.onclick = close;
    apply.onclick = () => {
      if (changed && decks === store.decks) store.applyDecks(ids, only);
      close();
    };
    dialog.onkeydown = e => e.stopPropagation();
    const viewport = window.visualViewport;
    function resize() {
      if (!viewport) return;
      dialog.style.setProperty("--deck-height", viewport.height + "px");
      dialog.style.setProperty("--deck-top", viewport.offsetTop + "px");
    }
    dialog.onclose = () => {
      viewport?.removeEventListener("resize", resize);
      viewport?.removeEventListener("scroll", resize);
      dialog.remove();
      active = null;
    };
    viewport?.addEventListener("resize", resize);
    viewport?.addEventListener("scroll", resize);
    update();
    resize();
    document.body.append(dialog);
    dialog.showModal();
  }
  return { label, open };
}
