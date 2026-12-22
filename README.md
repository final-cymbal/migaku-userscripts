# Migaku userscripts

Two independent Tampermonkey scripts for the Migaku web app. This project is unaffiliated with Migaku.

| Install | What it adds |
| --- | --- |
| [Migaku Card Badge](https://raw.githubusercontent.com/final-cymbal/migaku-userscripts/main/Migaku-Card-Badge.user.js) | Answer-side review counts and a sortable leech finder in Collection |
| [MigakuPopupExtended](https://raw.githubusercontent.com/final-cymbal/migaku-userscripts/main/MigakuPopupExtended.user.js) | Kanji Academy stories, personal notes, priority popup tabs and second-tab word previews |

## Installation and updates

1. Enable Tampermonkey in your browser and open the install links above.
2. Install or update each script once. Keep only one active copy of each. Replace the old MigakuPopupExtended if it is already installed.
3. Reload [Migaku Study](https://study.migaku.com/) and select Japanese. Reload other tabs where you use Migaku popups.

Both scripts point their update and download URLs to the raw files on the main branch. Leave update checks enabled. To check immediately, use Tampermonkey's update command. Changes need a higher @version to be detected. The scripts do not run inside the native mobile app.

## Card Badge

Reveal the answer. The top-right badge shows lifetime passes and failures, counting retries and excluding the initial learning step. Hover or tap for the pass rate, interval, last miss and up to ten recent results, oldest first. The dot stays gray until five attempts. It then uses the most recent ten attempts, or all attempts if fewer.

| Color | Recent pass rate |
| --- | --- |
| Green | 85% or more |
| Amber | 70% to less than 85% |
| Red | Below 70% |

The badge reads the active card ID and opens the local Migaku snapshot in a read-only IndexedDB transaction. A temporary worker uses a pinned copy of sql.js. The script does not grade or reschedule cards. A question mark means the card could not be matched. Tap to retry after syncing.

### Finding hard cards and leeches

Open [Collection](https://study.migaku.com/collection/) or an individual deck, then select **Card stats** at the bottom right. The panel loads a read-only snapshot on demand. Search available words, readings, deck names or card IDs. Select a numeric column heading to sort, then select it again to reverse the order. The first sort on **Pass rate** shows the lowest percentages first. **Fails** starts with the highest count.

- **All reviewed** includes cards with at least one graded attempt. For a useful shortlist, try **Min reviews** of 10 and **Max pass %** of 70.
- **Hard** matches the badge's red dot. It uses up to ten recent attempts and requires at least five.
- **Leeches** starts at eight lifetime failures. Edit **Min fails** to change the threshold. This filter is local to the panel and never tags or suspends cards.

The panel normally shows the selected language and hides suspended cards. **Last 10** shows passes out of the available recent attempts. The other rates and counts cover all saved graded attempts, including retries. A daily first-try statistic can differ. Select a custom or unlocked course card title to open Migaku’s own viewer in the existing tab. Use the card’s Back control to return to the same search, filters, sort order, page and scroll position. This state lasts while the page is running. Use Migaku’s dictionary on the word you choose for manual tracking, or its own delete control and confirmation. No failure threshold changes a word or deletes a card. After a confirmed deletion Migaku may show a neighbouring card before you press Back. If Migaku's search module is unavailable, the panel uses local words or card IDs. Use **Refresh** after syncing.

## Kanji popup

Open [Migaku Study](https://study.migaku.com/) in Japanese and let your enrolled Kanji Academy course finish syncing. On the first visit, the script tries to index unlocked kanji in the background. It refreshes after a day when Study is open. In Tampermonkey on the Study page, use **Kanji Academy status** to check the saved count or **Refresh Kanji Academy** to retry.

Open a Migaku dictionary popup and choose **漢**. The first shortcuts are **漢** and the native AI sentence breakdown in its AI group when available. This works on supported web pages, including streaming sites where Migaku’s dictionary and Tampermonkey both run. Chrome’s built-in extension pages are outside Tampermonkey’s reach. Each distinct character gets its own source label. Available Academy stories take priority over cached dictionary results. Missing stories, unavailable courses and unknown kanji fall back to [KanjiAPI](https://kanjiapi.dev/). Click a character to open Jisho.

The popup script runs on HTTP and HTTPS pages because Migaku dictionaries can appear on other websites. Course access runs only on study.migaku.com. A local Tampermonkey cache holds the plain-text stories and components for use across tabs. Clear this cache from the Study tab's Tampermonkey menu before switching accounts on a shared browser. A website may be able to read text displayed in its own popup. Only missing characters are sent to KanjiAPI. The public repository contains no course materials or user data.

### Personal notes

On Study, the **漢** tab looks up notes as you open it. Matching word-card notes appear above the kanji, with a separate label per card. Each unlocked Academy kanji can show its own note even without a story. Use **Add Academy note** or **Edit Academy note** to open the editor. **Save note** writes plain text to that card’s Notes field through Migaku. It preserves the separate story, checks for concurrent edits and will not save a blank note. Use Migaku’s own editor to keep rich text formatting or remove a note.

Personal notes are read on Study and excluded from the story cache. On other websites, choose **My notes in Migaku** with a Japanese Study tab already open. The preview can ask that tab to open the editor. Switch back to Study to save and refresh the preview afterward. Kanji outside your unlocked Academy courses still get the normal dictionary fallback. Refresh the Academy index when you enroll in new levels.

### Word-card links

Keep one loaded Japanese Study tab open. When a new tab opens a Japanese /collection/word-cards link, the popup script can request up to 50 matching card summaries and their notes from the existing tab over a same-origin BroadcastChannel. The preview has a **漢** button and **Refresh**. Grading and editing remain in the main tab. Other Migaku routes retain their usual single-tab behavior.

The preview requires the script to run at document start. If the normal warning appears, update Tampermonkey, reload the original tab and check site permissions. A private window or a different browser profile will not share the session. A recently closed tab may take up to 95 seconds to expire if its browser process terminated abruptly.

## Maintenance

Migaku's interface and internal data structures can change. Test both a new card and a repeated card, a mixed-source word, the normal dictionary tabs and a second-tab lookup after updates. The Academy and word preview features depend on the web app's loaded course and search modules. If a browser blocks these integrations, the normal KanjiAPI fallback can still work.

## Credits and license

MigakuPopupExtended is a modified version of the original 0.1.0 userscript by sguadalupe. This version adds the Academy reader, local index, source labels, fallback handling and word preview. The scripts are licensed under [GPL version 3](LICENSE). The external services and dependencies retain their respective licenses.
