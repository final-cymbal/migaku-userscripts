"""Adapt the pinned Stats picker and deck-aware queries together."""
import textwrap


def with_decks(body, source):
    def edit(old, new, n=1):
        nonlocal body
        if body.count(old) != n:
            raise ValueError(f'Check upstream Custom Stats deck filter: {old[:70]}')
        body = body.replace(old, new)

    def replace_section(start, end, new=''):
        i = body.index(start)
        j = body.index(end, i)
        edit(body[i:j], new)

    # Reuse the Word Status join for the character chart. Keep language-wide
    # queries intact when all decks are selected. SQL.js includes JSON1.
    start = body.index('SELECT DISTINCT w.dictForm')
    words = body[start:body.index('\n  ) as w', start)]
    edit('  const WORDS_BY_STATUS_QUERY =', '  const DECK_WORDS_BY_STATUS = `' +
         words + ' AND w.knownStatus = ?`;\n  const WORDS_BY_STATUS_QUERY =')
    edit('async function fetchCharacterStats(language) {', '''async function fetchCharacterStats(language) {
    const deck = useAppStore().selectedDeckId;
    const wordsByStatus = (db, status) => deck === APP_SETTINGS.DEFAULT_DECK_ID
      ? db.exec(WORDS_BY_STATUS_QUERY, [language, status])
      : db.exec(DECK_WORDS_BY_STATUS, [language, deck, status]);''')
    for status in ('KNOWN', 'LEARNING'):
        key = 'CHARACTER_STATS.CHARACTER_STATUS.' + status
        edit('db.exec(WORDS_BY_STATUS_QUERY, [language, ' + key + '])', 'wordsByStatus(db, ' + key + ')')
    edit('vue.watch(language, async (lang, _prev, onCleanup) => {',
         'vue.watch([language, () => appStore.selectedDeckId], async ([lang], _prev, onCleanup) => {')
    # One bound JSON array per query, including the forecast. Never interpolate IDs.
    edit('SELECT id, name, lang ', 'SELECT CAST(id AS TEXT), name, lang ')
    edit('c.deckId = ?', 'c.deckId IN (SELECT value FROM json_each(?))', 16)
    edit('d.id = ?', 'd.id IN (SELECT value FROM json_each(?))', 3)
    edit('  const useAppStore =', textwrap.indent(source, '  ') + '\n  const useAppStore =')
    edit('const selectedDeckId = vue.ref(APP_SETTINGS.DEFAULT_DECK_ID);',
         'const { selectedDeckId, decks, included, applyDecks, restoreDecks } = useStatsDecks(language, availableDecks);')
    edit('if (data.selectedDeckId) selectedDeckId.value = data.selectedDeckId;',
         'restoreDecks(data.selectedDeckId);')
    edit('          selectedDeckId: selectedDeckId.value,\n', '')
    edit('if (language.value !== newLanguage) resetDeckSelection();\n      language.value = newLanguage;',
         'if (language.value === newLanguage) return;\n      language.value = newLanguage;\n      restoreDecks();')
    replace_section('    function setSelectedDeckId(', '    function setComponentHash(', '''    function setAvailableDecks(newAvailableDecks) {
      availableDecks.value = newAvailableDecks;
    }
''')
    replace_section('    function resetDeckSelection()', '    return {')
    edit('      setSelectedDeckId,', '      decks, included, applyDecks,')
    edit('      resetDeckSelection,\n', '')
    replace_section('          appStore.resetDeckSelection();', '        });')
    replace_section('      const deckSelectorDropdown =', '      const hiddenCardOptions =',
                    '      const deckPicker = useStatsDeckPicker(appStore);\n')
    replace_section('      function toggleDeckSelectorDropdown()', '      vue.onMounted(')
    edit('label: "Deck selector",', '''label: "Choose decks",
              title: deckPicker.label.value,
              "data-decks": deckPicker.label.value,
              "aria-haspopup": "dialog",
              disabled: !appStore.decks.length,''')
    edit('onClick: toggleDeckSelectorDropdown', 'onClick: deckPicker.open')
    replace_section('            deckSelectorDropdown.value ?', '            vue.createVNode(FloatingButton,')
    return body
