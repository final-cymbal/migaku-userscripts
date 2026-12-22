# Migaku userscripts

Tampermonkey scripts for Migaku Study, dictionary shortcuts and an optional Chrome player snippet. This project is unaffiliated with Migaku.

| Install | What it adds |
| --- | --- |
| [Migaku Card Badge](https://raw.githubusercontent.com/final-cymbal/migaku-userscripts/main/Migaku-Card-Badge.user.js) | Answer-side review counts, a sortable leech finder and a word picker in Collection |
| [MigakuPopupExtended](https://raw.githubusercontent.com/final-cymbal/migaku-userscripts/main/MigakuPopupExtended.user.js) | Academy notes and links, dictionary shortcuts, kanji counts and word tracking during reviews |
| [Migaku Mobile](https://raw.githubusercontent.com/final-cymbal/migaku-userscripts/main/Migaku-Mobile.user.js) | A fixed dark palette on touch devices, independent of the iOS appearance setting |
| [Custom Stats for desktop](https://greasyfork.org/scripts/532595) | Original charts and statistics by sguadalupe |
| [iPhone ZIP with all four scripts](https://github.com/final-cymbal/migaku-userscripts/raw/refs/heads/main/Migaku-iPhone-Update.zip) | Portable builds with local dependencies and dedicated update links |
| [Local player snippet](Migaku-Player-Shortcuts.txt) | Kanji lookup and top shortcuts inside the Migaku player |

## Screenshots

| [Migaku Card Badge](#card-badge) | [MigakuPopupExtended](#japanese-study-shortcuts-on-desktop-and-iphone) |
| --- | --- |
| [![Review history and the Collection leech finder with a Track button beside each card](screenshots/Migaku-Card-Badge.png)](screenshots/Migaku-Card-Badge.png) | [![Kanji and Track counts, a breakdown of 閉店 with editable notes and a word picker with green checkmarks](screenshots/MigakuPopupExtended.png)](screenshots/MigakuPopupExtended.png) |

Select either screenshot to enlarge it. These demos use sample cards, notes and mnemonics.

## Installation and updates

1. Enable Tampermonkey in your browser and open the install links above.
2. Install or update only the scripts you want. Keep only one active copy of each. Replace the old MigakuPopupExtended if it is already installed.
3. Reload [Migaku Study](https://study.migaku.com/) and select Japanese. Reload other tabs where you use Migaku popups.

Leave update checks enabled. Desktop Badge, Mobile and PopupExtended use this repository. Desktop Custom Stats follows the original author’s releases. The scripts do not run inside the native Migaku app.

### iPhone Safari

1. Download [Migaku-iPhone-Update.zip](https://github.com/final-cymbal/migaku-userscripts/raw/refs/heads/main/Migaku-iPhone-Update.zip) and keep it zipped in Files.
2. Open Tampermonkey’s dashboard, choose **Utilities**, import the ZIP and allow it to replace existing copies. Select all four to move every script to its iPhone update channel. Each keeps its existing name and namespace.
3. Allow Tampermonkey on **study.migaku.com** and reload your Study tab.
4. Open a Japanese review card and look for **漢 Kanji** and **Track** near the top.

**Migaku Mobile 2.0** applies Migaku's dark palette on the Study website. It isolates the app's automatic colour preference from phone changes and leaves saved theme and swipe settings alone. Use Migaku's own swipe option. If iOS Dark Mode still blanks the page, exclude study.migaku.com from any separate Safari darkening extension or temporarily switch iOS to Light and reload. The mobile palette stays dark even with iOS in Light.

**Custom Stats 0.3.0.3** stacks charts in a single column on narrow screens. The **Decks** and **Layout** buttons sit above the charts. Tap **Layout** to edit the original grid. The compact view follows the saved order without changing your layout.

**Updating older ZIP installs** requires this import once. Older Mobile builds disabled updates, and the previous badge and stats used desktop downloads. The new [iPhone scripts](ios/) each check a small metadata file and download the portable build from this repository. Custom Stats follows the packaged version here. New upstream changes require another portable build. Keep automatic update checks enabled and allow automatic installation if desired. If raw.githubusercontent.com is blocked, import the latest ZIP again. A successful ZIP import alone does not test access to the update host.

### Japanese Study shortcuts on desktop and iPhone

Update **MigakuPopupExtended** to 0.7.1 or later and reload Study. Both shortcuts work directly on review cards, including when the dictionary popup or the separate Mobile appearance script is off.

The numbers follow the visible side of the card and refresh when you reveal the answer or move to the next card.

- **漢 Kanji 4 (2)** means four distinct kanji, two of which appear in your local Kanji Academy index. Repeated characters count once.
- **Track 2** means two entries in the picker are already tracked. This includes individual kanji and distinguishes words with different readings. An ellipsis means the check is running. If you see a question mark, open **Track** to retry.

Open **漢 Kanji** and select a word for a separate breakdown of every distinct kanji, including any personal Academy note or mnemonic. **Refresh Academy** reloads your enrolled cards. If the word you want is missing, reveal the answer. Unparsed kanji can still be broken down.

**Kanji** and **Track** reuse the words parsed for the current side of the card. **Track** checks Migaku's word list each time you open it. Green checkmarks show which words and readings are already tracked. **Individual kanji** lists characters Migaku also recognizes on their own. Tracking a compound leaves the individual kanji alone.

If Migaku shows a single recognizable target in the word field and you haven’t tracked it yet, the picker selects it for you. You can still choose any other word or kanji. Check the reading and press **Track** with its name to save. **Done** just closes the picker. The script asks Migaku to sync and reads the tracking flag back before adding a checkmark. If sync is pending, the checkmark confirms the local save only. Reopen **Track** after syncing to recheck the list. Tracking leaves grades, known status and the card itself unchanged.

### Chrome local player

Chrome does not allow Tampermonkey on another extension’s page. For AI alone, open a dictionary popup and try **Alt + the tab number** in the local player. Count visible Migaku tabs from the left starting at 1. Sentence breakdown is normally fifth when audio, images, word explanation and example sentences are available. The added Kanji shortcut is outside Migaku’s numbering.

For both shortcuts, open the player’s DevTools and go to **Sources → Snippets**. Create a snippet named **m**, copy [Migaku-Player-Shortcuts.txt](Migaku-Player-Shortcuts.txt) into it and save. Use **Ctrl+Enter** to run. For subsequent sessions use **F12**, focus DevTools, press **Ctrl+O**, type **!m** and press **Enter**. Keep the player tab open between videos. Run once per page load. Update the saved snippet manually when the file changes.

The snippet uses the existing AI tab. When you select Kanji it requests individual characters from KanjiAPI. Each kanji has its own Academy link. The snippet has no access to the private userscript cache. PopupExtended resolves the character in Study. Replace the saved snippet manually after updates. The snippet never calls video controls. A console timeout for `mgk--ShowVideoUi` comes from Migaku’s video interface. If the controls work, no action is needed. If playback is affected, reload and test before starting the snippet.

## Card Badge

Reveal the answer. The top-right badge shows lifetime passes and failures, counting retries and excluding the initial learning step. Hover or tap for the pass rate, interval, last miss and up to ten recent results, oldest first. The dot stays gray until five attempts. It then uses the most recent ten attempts, or all attempts if fewer.

| Color | Recent pass rate |
| --- | --- |
| Green | 85% or more |
| Amber | 70% to less than 85% |
| Red | Below 70% |

The badge reads the active card ID and opens the local Migaku snapshot in a read-only IndexedDB transaction. A temporary worker uses a pinned copy of sql.js. The script does not grade or reschedule cards. A question mark means the card could not be matched. Tap to retry after syncing.

### Finding hard cards and leeches

Open [Collection](https://study.migaku.com/collection/) or an individual deck, then select **Card stats** above the bottom-right controls. The launcher hides while the native card overlay is open. The panel loads a read-only snapshot on demand. Search available words, readings, deck names or card IDs. Select a numeric column heading to sort, then select it again to reverse the order. The first sort on **Pass rate** shows the lowest percentages first. **Fails** starts with the highest count.

- **All reviewed** includes cards with at least one graded attempt. For a useful shortlist, try **Min reviews** of 10 and **Max pass %** of 70.
- **Hard** matches the badge's red dot. It uses up to ten recent attempts and requires at least five.
- **Leeches** starts at eight lifetime failures. Edit **Min fails** to change the threshold. This filter is local to the panel and never tags or suspends cards.

**Track a word from a difficult card** with Migaku Card Badge 1.5.3 on desktop or 1.5.3.1 on iPhone. In **Leeches**, **Hard** or **All reviewed**, select **Track** beside a Japanese custom or unlocked course card. This opens the same picker as in Study and works even without PopupExtended installed.

On phones, tap **Filters** for the failure threshold, minimum reviews, maximum pass rate and suspended cards. **Search** opens the keyboard only when tapped.

For custom cards, Track checks the card ID and deck directly even when Collection search misses a word or sentence. For Academy decks, Card Stats reads titles from Migaku’s course summaries. If a row still shows a card ID, tap **Track** to check the card directly. Locked cards stay unavailable. A kanji needs a recognized dictionary entry to be tracked.

The picker preselects a single identified target if it is untracked. Keep that selection or choose another word or individual kanji, check the reading and press **Track** with its name to confirm. Green checkmarks show existing tracking. **Done** returns you to the same results and scroll position. Opening the picker leaves tracking unchanged.

The panel normally shows the selected language and hides suspended cards. **Last 10** shows passes out of the available recent attempts. The other rates and counts cover all saved graded attempts, including retries. A daily first-try statistic can differ.

Select a custom or unlocked course card title to open Migaku’s own viewer in the existing tab. If the search results lack lesson information, the script checks the exact course item and can open the course list in the same tab. Use the card’s Back control to return to the same search, filters, sort order, page and scroll position. This state lasts while the page is running. To delete a card, use Migaku’s own delete control and confirmation in the viewer. No failure threshold changes a word or deletes a card. After a confirmed deletion Migaku may show a neighbouring card before you press Back. If Migaku's search module is unavailable, the panel uses local words or card IDs. Use **Refresh** after syncing.

## Kanji popup

Open [Migaku Study](https://study.migaku.com/) in Japanese and let your enrolled Kanji Academy course finish syncing. On the first visit, the script tries to index unlocked kanji in the background. It refreshes after a day when Study is open. In Tampermonkey on the Study page, use **Kanji Academy status** to check the saved count or **Refresh Kanji Academy** to retry.

Open a Migaku dictionary popup and choose **漢**. Two shortcuts below the entry heading open the same kanji and AI sentence breakdown as the original row. The original buttons stay in their usual order. The AI shortcut is disabled when Migaku has no sentence breakdown for that entry. This works on supported web pages, including streaming sites where Migaku’s dictionary and Tampermonkey both run. Chrome’s built-in extension pages are outside Tampermonkey’s reach. Each distinct character gets its own source label. Available Academy stories take priority over cached dictionary results. Missing stories, unavailable courses and unknown kanji fall back to [KanjiAPI](https://kanjiapi.dev/). Click a character to open Jisho.

The popup script runs on HTTP and HTTPS pages because Migaku dictionaries can appear on other websites. Course access runs only on study.migaku.com. A local Tampermonkey cache holds the Academy card IDs, plain-text stories, components, personal mnemonics and Academy notes for use across tabs. Word-card notes stay on Study. Clear this cache from the Study tab's Tampermonkey menu before switching accounts on a shared browser. A website may be able to read text displayed in its own popup. Only missing characters are sent to KanjiAPI. The public repository contains no course materials or user data.

### Personal notes

On Study, the **漢** tab looks up notes as you open it. Matching word-card notes appear below the kanji, with a separate label per card. Each unlocked Academy kanji can show its own note even without a story. Use **Add Academy note** or **Edit Academy note** to open the editor. **Save note** writes plain text to that card’s Notes field through Migaku. It preserves the separate story, checks for concurrent edits and will not save a blank note. Use Migaku’s own editor to keep rich text formatting or remove a note.

On other websites, opening **漢** shows cached Academy notes and personal stories in a closed shadow root, separate from the page’s regular text. Use this on trusted sites. The link under each matched kanji opens that exact Academy card. For example, 閉店 has separate links for 閉 and 店 if both exist. The script never places note text in a link. With a Study tab already running, a single-card preview asks that tab for live notes and lets you open the note editor there without leaving your SRS session. When starting Study from a link, the script opens the card in Collection or its note dialog. A missing Academy entry still gets a dictionary breakdown.

After updating, open Study in Japanese and use **Refresh Kanji Academy** in Tampermonkey or **Refresh Academy** in the Study picker. Refresh again after editing notes in Migaku itself or enrolling in a new level. Reopen any old popup after the refresh.

### Word-card links

Keep one loaded Japanese Study tab open. When a new tab opens a Japanese /collection/word-cards link, the popup script can request up to 50 matching card summaries and their notes from the existing tab over a same-origin BroadcastChannel. The preview has a **漢** button and **Refresh**. Grading and editing remain in the main tab. Other Migaku routes retain their usual single-tab behavior.

The preview requires the script to run at document start. If the normal warning appears, update Tampermonkey, reload the original tab and check site permissions. A private window or a different browser profile will not share the session. A recently closed tab may take up to 95 seconds to expire if its browser process terminated abruptly.

## Maintenance

Edit the shared word picker in [tools/tracking.js](tools/tracking.js) and the portable dashboard layout in [tools/stats-mobile.css](tools/stats-mobile.css). Bump the version of each affected desktop script before publishing. From the repository root, run `python3 tools/build.py` to embed the picker in both standalone scripts and regenerate the iPhone scripts, metadata and ZIP. Then run `python3 tools/player.py` to regenerate the player snippet from PopupExtended. The build checks that each desktop script ends with the full GPL text from [LICENSE](LICENSE). Keep that comment intact when editing. The player snippet and iPhone scripts receive the same notice automatically. The build downloads inputs pinned by SHA-256 in [tools/inputs.json](tools/inputs.json). The cache is ignored by Git. Review source changes and the pinned hashes before updating dependencies. Verify each script with `node --check` and check the archive with `python3 -m zipfile -t Migaku-iPhone-Update.zip`. Commit the generated files together with their sources.

Migaku's interface and internal data structures can change. Test both a new card and a repeated card, a mixed-source word, the normal dictionary tabs and a second-tab lookup after updates. The Academy and word preview features depend on the web app's loaded course and search modules. If a browser blocks these integrations, the normal KanjiAPI fallback can still work.

## Credits and license

Thank you to [SebastianGuadalupe (sguadalupe)](https://github.com/SebastianGuadalupe) for both original scripts.

- [MigakuPopupExtended](https://github.com/SebastianGuadalupe/MigakuPopupExtended) started from the author's GPLv3 userscript version 0.1.0. This fork adds the Academy reader and note editor, review shortcuts, tracking and word previews. The optional [local player snippet](Migaku-Player-Shortcuts.txt) adapts the popup code for the Chrome player.
- [Migaku Custom Stats](https://github.com/SebastianGuadalupe/MigakuStats) is the original author's work. The desktop link installs [the original from Greasy Fork](https://greasyfork.org/scripts/532595). The [iPhone edition](ios/Migaku-Custom-Stats.user.js) adapts release 0.3.0 to bundle dependencies, use local rank filters and check for updates here.
- The portable stats filters use only characters and numeric ranks from the [Migaku Kanji Addon](https://github.com/migaku-official/Migaku-Kanji-Addon). No private study records, personal notes or course stories are distributed.

The userscripts and player snippet are distributed under the [GNU General Public License, version 3](LICENSE), without warranty. Each standalone script includes the full license. The iPhone ZIP also contains a separate `LICENSE` file and `THIRD-PARTY-NOTICES.txt`. Bundled libraries retain their own [copyright and license notices](THIRD-PARTY-NOTICES.txt). The [build scripts](tools/) and [pinned sources](tools/inputs.json) are available here. Migaku and its artwork belong to their respective owners.
