# Migaku userscripts

Four independent Tampermonkey scripts for desktop and mobile browsers, plus an optional Chrome player snippet. Each script uses the same release on both platforms. This project is unaffiliated with Migaku.

| Install | What it adds |
| --- | --- |
| [Migaku Card Badge](https://raw.githubusercontent.com/final-cymbal/migaku-userscripts/main/Migaku-Card-Badge.user.js) | Review counts, a leech finder, word tracking and a [mining list](#tracked-words) in Collection |
| [MigakuPopupExtended](https://raw.githubusercontent.com/final-cymbal/migaku-userscripts/main/MigakuPopupExtended.user.js) | Academy notes and links, dictionary shortcuts, verb breakdowns, kanji counts and word tracking during reviews |
| [Migaku Mobile](https://raw.githubusercontent.com/final-cymbal/migaku-userscripts/main/Migaku-Mobile.user.js) | A fixed dark palette on touch devices, independent of the iOS appearance setting |
| [Migaku Custom Stats](https://raw.githubusercontent.com/final-cymbal/migaku-userscripts/main/Migaku-Custom-Stats.user.js) | Charts by sguadalupe, [review accuracy](#review-accuracy) on the study summary and dashboard, and a two-week forecast |
| [iPhone ZIP with all four scripts](https://github.com/final-cymbal/migaku-userscripts/raw/refs/heads/main/Migaku-iPhone-Update.zip) | The same scripts as above in a single Tampermonkey import |
| [Local player snippet](Migaku-Player-Shortcuts.txt) | Kanji lookup and top shortcuts inside the Migaku player |

## Screenshots

| [Migaku Card Badge](#card-badge) | [MigakuPopupExtended](#japanese-study-shortcuts-on-desktop-and-iphone) |
| --- | --- |
| [![Review history and the Collection leech finder with a Track button beside each card](screenshots/Migaku-Card-Badge.png)](screenshots/Migaku-Card-Badge.png) | [![Kanji and Track counts, a breakdown of 閉店 with editable notes and a word picker with green checkmarks](screenshots/MigakuPopupExtended.png)](screenshots/MigakuPopupExtended.png) |

Select a screenshot to enlarge it. All demos use sample data.

## Installation and updates

1. Enable Tampermonkey in your browser and open the install links above.
2. Install or update only the scripts you want. Keep only one active copy of each. Replace the old MigakuPopupExtended if it is already installed.
3. Reload [Migaku Study](https://study.migaku.com/) and select Japanese. Reload other tabs where you use Migaku popups.

**Already installed from this GitHub project?** Leave automatic updates enabled. Both the original desktop links and the `ios/` links still work, including installs from the recent ZIP. Use **Check for userscript updates** in Tampermonkey, accept any prompt and reload the page. The old iPhone paths provide identical copies for existing installations. Each script now checks a small `.meta.js` file and downloads the corresponding `.user.js` when needed.

**Installed Custom Stats from [Greasy Fork](https://greasyfork.org/scripts/532595)?** That copy follows the original author’s updates. To switch, install [this version](https://raw.githubusercontent.com/final-cymbal/migaku-userscripts/main/Migaku-Custom-Stats.user.js) once, allowing replacement. Keep one active copy. The mining list only needs Card Badge.

These scripts run on the Migaku website. The native iOS app does not load browser userscripts.

### iPhone Safari

1. Download [Migaku-iPhone-Update.zip](https://github.com/final-cymbal/migaku-userscripts/raw/refs/heads/main/Migaku-iPhone-Update.zip) and keep it zipped in Files.
2. Open Tampermonkey’s dashboard, choose **Utilities**, import the ZIP and allow it to replace existing copies. This is an alternative to installing the scripts individually.
3. Allow Tampermonkey on **study.migaku.com** and reload your Study tab.
4. Open a Japanese review card and look for **漢 Kanji** and **Track** near the top.

**Migaku Mobile 2.0** applies Migaku's dark palette on the Study website. It isolates the app's automatic colour preference from phone changes and leaves saved theme and swipe settings alone. Use Migaku's own swipe option. If iOS Dark Mode still blanks the page, exclude study.migaku.com from any separate Safari darkening extension or temporarily switch iOS to Light and reload. The mobile palette stays dark even with iOS in Light.

**Custom Stats** stacks charts in a single column on narrow screens. The **Decks** and **Layout** buttons sit above the charts. Tap **Layout** to edit the original grid. The compact view follows the saved order without changing your layout.

If an early ZIP install has updates disabled or no update URL, use the ZIP above once. If `raw.githubusercontent.com` is blocked on your network, the ZIP also works for manual updates.

### Studying with a weak connection

**Before going offline**, open Study in one tab, finish syncing on this device and load your review session. For Japanese, run **Refresh Academy** once and check **Kanji Academy status** in Tampermonkey. Keep the tab open. A reload or a tab discarded by Safari can require a connection.

- **Card Badge** and **Custom Stats** read Migaku’s saved database on this device. The badge, Card stats, daily accuracy and forecasts can work while offline. The summary uses **Saved today** when live counts are unavailable and retries on reconnect.
- **PopupExtended** can check verbs on visible cards and includes readings and English meanings for 3,094 kanji. Saved Academy stories and dictionary results take priority. A **Saved** Academy note is read-only until Migaku can verify the card. A manual Academy refresh can add locally available cards to the index.
- **Mobile** keeps the dark palette active across connection changes.

The scripts depend on Migaku loading the relevant screen. Signing in, sync, AI, external links and uncached content can still require internet. Tracking requires a working Migaku word list. **Sync pending** confirms a local change only. After reconnecting, let Migaku finish syncing before switching devices. The scripts never queue or replay edits.

### Choose decks in Statistics

Open **Decks** and uncheck decks you want to leave out, or tap **Only** beside one deck and tick any others to include. **Apply** updates the charts together. The list scrolls between the fixed controls. Use search on long lists, **Select all** to reset, or **Cancel** to discard changes.

Custom Stats remembers the selection per language on this device, independently of Card Stats. New decks are included automatically unless you used **Only** to stick to a single deck. The native Migaku streak and activity panels keep their original scope.

### Review accuracy

The [study summary](https://study.migaku.com/study-summary) shows today's correct and incorrect percentages and counts across all decks in the current language. It includes earlier sessions from the same study day. **Saved today** means the live count was unavailable and the last local snapshot may be behind.

Open **Statistics → Review accuracy** for the selected decks. **Daily** shows the last 7 or 28 days, including today. Use the arrows to browse earlier periods. Each graded card counts once per study day. A miss still counts after a successful retry. New-card introductions are excluded. **Overall** uses the card counts, so a busy day weighs more than a short one.

**By time** groups the same results by the local time of the first graded attempt. A review before 04:00 belongs to the previous study day. If any attempt is missing a timestamp, the chart checks other saved time fields and time-based IDs. Cards without a reliable time count toward daily accuracy only.

### How many cards will I see next week?

In **Statistics → Cards Due**, **In 7 days** estimates distinct cards on that specific day. The bars and cumulative total show the current schedule. The purple line estimates daily cards for up to 14 days. Tap or hover over a forecast point to see scheduled cards, estimated returns, any extra load from new cards and the estimated number of reviews including same-day retries.

Tap the **new/day** or **No new cards** button beside FSRS. Your choice is saved on this device and only affects the forecast.

- **Last 14 days** (default) and **Last 28 days** show average daily first reviews for the selected decks, including Academy. Days off count as zero. Creating a card or retrying it does not count.
- **Custom** sets a daily target for first reviews. Entering zero selects **No new cards**.
- **No new cards** models a break from starting cards. Previously started cards can still return.

The difference between two forecasts is the extra load **on that day**. Seven starts a day means 49 introductions in a week, plus any returns. When recent starts are scarce, the chart can use up to 200 earlier starts from the past 180 days in your selected decks. A note flags older or limited history. With very little history, the estimate may miss repeats.

Tap **Set FSRS** or the **FSRS %** button to check the retention target. A blank Target follows Migaku when the page exposes one clear setting. Otherwise the forecast uses history alone. A manual target overrides detection for this language on this device. These controls never change Migaku’s settings.

If you recently changed retention, enter **Previous target** and **Days since switch** once. For example, after switching from 85% to 80% two days ago, use 80, 85 and 2. When the script detects a change on its own, it starts counting from the first day it observes the change. You can correct the date by changing the number of days.

**Pass · 14d** shows the percentage correct over the last 14 complete study days for active cards in the selected decks and language. Each graded card counts once per day. A miss still counts after a successful retry. An introduction by itself has no grade. Study Statistics may use a different date range or include inactive cards.

Open the **FSRS** button to see the counts, the weighted pass rate and the breakdown for day seven. The forecast estimates pass rates separately for short and long review gaps. Small groups borrow evidence from the overall rate. Recent grades count more, with yesterday at four times the baseline weight. The FSRS target affects spacing after a change and never contributes to the measured pass rate.

The model uses next dates assigned today and over the previous week, including those beyond the chart. After a known switch it uses only decisions since the change for this step. Each possible next visit uses its new interval to estimate later visits. Where few dates are available, the model relies more on up to 28 days of observed return patterns. Today's unfinished grades stay out of both pass rates.

When the previous target is known, the forecast approximates the change in repeat spacing after older successful reviews using the [FSRS-5 interval formula](https://github.com/open-spaced-repetition/awesome-fsrs/wiki/The-Algorithm). It limits the multiplier to 0.65–1.75 and preserves one-day steps. The adjustment fades as older examples leave the sample. All currently scheduled cards keep their assigned dates. The purple line is an estimate, especially after a switch.

The estimate assumes you clear today's remaining cards and overdue work, then study daily. Changes to your schedule or a small history can make it less reliable. With fewer than 14 recent graded card-days or less than a week of follow-up, only the schedule appears. The calculation runs locally and leaves Migaku's scheduling alone.

### Japanese Study shortcuts on desktop and iPhone

Update **MigakuPopupExtended** to 0.13.0 or later and reload Study. The shortcuts work directly on review cards, including when the dictionary popup or the separate Mobile appearance script is off.

From **MigakuPopupExtended 0.8.5**, the **Try Again** label stays hidden until you reveal the answer on custom and Academy review cards. **New** stays visible. Grading and scheduling are unchanged.

Tap **Verbs** to underline every recognized verb in the tappable text at the top, including repeated uses. Each result below shows the dictionary form, labels and an underlined example. Short forms also show their longer equivalent, such as **読んじゃった → 読んでしまった**. The original card stays untouched.

**Missed a verb?** In **Verbs**, tap its first and last characters in the Japanese text at the top. For **立ってる**, tap **立** then **る**. The script checks the whole selection immediately. Include the endings and leave out punctuation. Tap **All verbs** to return to the list. You can also highlight a verb on the card before opening **Verbs** if your browser allows text selection.

- **Potential (can)** shows how a godan verb changes to express ability. **稼ぐ → 稼げる** means “to earn → can earn”. **読めなかった** shows **読む → 読める** with negative and past labels. The picker leaves **ように** outside the underline. Some spellings, such as **開ける**, are also verbs in their own right, so the script avoids assuming they mean “can”.
- **たり-form** can give one example among others. In **落ちる → 落ちている → 落ちていたり**, the た belongs to the listing form. You can also select **落ちていたりして** to see how **する** becomes **して**. The ending in **読んだりした** adds past tense.
- Compare **落ちていたら** (“if it has fallen”) with **落ちていたり**. The picker also recognizes **聞いても** (“even if I ask”) and keeps the permission ending together in **読んでもいい** (“you may read it”).
- **教えてくれた**, **教えてもらった** and **教えてあげた** show the helper verb that tells you who did something for whom. The breakdown also works on visible text offline.
- Complete expressions get a meaning label. **帰らなくてはいけない** means “must go home”, **帰ってはいけない** means “must not go home”, **帰らなくてもいい** means “don’t have to go home” and **帰ってもいい** means “OK to go home”.
- The picker also recognizes common spoken forms such as **しなきゃいけない** and **飲んじゃダメ**. Short endings like **なきゃ** or **ないと** can express a condition or imply an obligation. The popup explains both possibilities. When selecting **しなければいけないと**, the final **と** stays outside the underlined verb.
- The script checks visible lines even when Migaku tags only one word. It uses a local list of kanji verbs and kanji or katakana する compounds and can use Migaku’s dictionary tags to resolve ambiguous forms. If nothing matches, it can also ask Migaku’s Japanese parser for untagged lines.
- It recognizes plain verbs in sentences, negative forms, verb chains, and contractions such as 〜てる, 〜てて, 〜ちゃう and 〜じまう. The automatic scan skips standalone dictionary headwords and requires an exclamation mark for commands like **出せ！**. You can check **出せ** by selecting it directly. Kana-only verbs, rare spellings and unclear boundaries can be missed.
- The labels describe the form. For example, られる gets a short note because its meaning depends on context. The script skips uncertain matches. Accuracy on live cards has not been measured.
- The dictionary is built into the userscript. The lookup runs on demand and uses no external AI service. It never writes to the card, tracking list or schedule.

The numbers follow the visible side of the card and refresh when you reveal the answer or move to the next card.

- **漢 Kanji 4 (2)** means four distinct kanji, two of which appear in your local Kanji Academy index. Repeated characters count once.
- **Track 2** means two entries in the picker are already tracked. This includes individual kanji and distinguishes words with different readings. An ellipsis means the check is running. If you see a question mark, open **Track** to retry.

Open **漢 Kanji** and select a word for a separate breakdown of every distinct kanji, including any personal Academy note or mnemonic. **Refresh Academy** reloads your enrolled cards. If the word you want is missing, reveal the answer. Unparsed kanji can still be broken down.

**Kanji** and **Track** reuse the words parsed for the current side of the card. **Track** checks Migaku's word list each time you open it. Green checkmarks show which words and readings are already tracked. **Individual kanji** lists characters Migaku also recognizes on their own. Tracking a compound leaves the individual kanji alone.

The picker can highlight a single untracked target when it is the only word. With several words, you choose which one gave you trouble. You can still choose any other word or kanji. Check the reading and press **Track** with its name to save. The script asks Migaku to sync when online and always reads the tracking flag back before adding a checkmark. If sync is pending, the checkmark confirms the local save only. Reopen **Track** after syncing to recheck the list. Tracking leaves grades, known status and the card itself unchanged.

**To untrack**, tap one or more **✓ Tracked** entries in Study, card details or Card stats. Tap a marked entry again to keep it. **Done (2)** stops tracking two entries across Migaku, including other cards with the same word and reading. Dismissing the picker without pressing **Done** discards pending removals.

### Chrome local player

Chrome does not allow Tampermonkey on another extension’s page. For AI alone, open a dictionary popup and try **Alt + the tab number** in the local player. Count visible Migaku tabs from the left starting at 1. Sentence breakdown is normally fifth when audio, images, word explanation and example sentences are available. The added Kanji shortcut is outside Migaku’s numbering.

For both shortcuts, open the player’s DevTools and go to **Sources → Snippets**. Create a snippet named **m**, copy [Migaku-Player-Shortcuts.txt](Migaku-Player-Shortcuts.txt) into it and save. Use **Ctrl+Enter** to run. For subsequent sessions use **F12**, focus DevTools, press **Ctrl+O**, type **!m** and press **Enter**. Keep the player tab open between videos. Run once per page load. Update the saved snippet manually when the file changes.

The snippet uses the existing AI tab. The snippet includes the same offline kanji dictionary. Only missing characters need KanjiAPI. Each kanji has its own Academy link. The snippet has no access to the private userscript cache. PopupExtended resolves the character in Study. Replace the saved snippet manually after updates. The snippet never calls video controls. A console timeout for `mgk--ShowVideoUi` comes from Migaku’s video interface. If the controls work, no action is needed. If playback is affected, reload and test before starting the snippet.

## Card Badge

Open a card title in **Card stats** to see its badge on either side. With **MigakuPopupExtended** installed, Japanese custom and Academy cards also show **Kanji**, **Track** and **Verbs** above the card text. You can check the target and sentence, confirm a word, then close the card to return to your filtered results.

During Study, reveal the answer. The top-right badge shows lifetime passes and failures, counting retries and excluding the initial learning step. Hover or tap for the pass rate, interval, last miss and up to ten recent results, oldest first. The dot stays gray until five attempts. It then uses the most recent ten attempts, or all attempts if fewer.

| Color | Recent pass rate |
| --- | --- |
| Green | 85% or more |
| Amber | 70% to less than 85% |
| Red | Below 70% |

The badge reads the active card ID and opens the local Migaku snapshot in a read-only IndexedDB transaction. A temporary worker uses a pinned copy of sql.js. The Card Badge build lets its in-memory database share the worker’s private snapshot buffer to reduce peak memory use. The script does not grade or reschedule cards. A question mark means the card could not be matched. Tap to retry after syncing.

### Finding hard cards and leeches

Open [Collection](https://study.migaku.com/collection/) or an individual deck, then select **Card stats** above the bottom-right controls. The launcher hides while the native card overlay is open. The panel loads one read-only snapshot at a time. Refresh becomes available when loading finishes. It uses saved custom card titles, course summaries and small batches of unresolved card IDs. Search available words, readings, deck names or card IDs. Select a numeric column heading to sort, then select it again to reverse the order. The first sort on **Pass rate** shows the lowest percentages first. **Fails** starts with the highest count.

- **All reviewed** includes cards with at least one graded attempt. For a useful shortlist, try **Min reviews** of 10 and **Max pass %** of 70.
- **Hard** matches the badge's red dot. It uses up to ten recent attempts and requires at least five.
- **Leeches** starts at eight lifetime failures. Edit **Min fails** to change the threshold. This filter is local to the panel and never tags or suspends cards.
- **[Recovered](screenshots/Recovered-Phone.png)** uses the same lifetime failure threshold as Leeches. A card qualifies after at least nine passes in its last ten graded attempts, including the last three. A green check in either view shows the recent score beside the lifetime stats.

**Exclude decks** under **All decks → Choose decks…**. Leave the decks you want checked, untick Kanji Academy and press **Apply**. New decks are included automatically. You can also pick one deck directly or return to **All decks**. This changes the card list only. The Tracked view checks every Japanese deck so hidden examples still count.

The dropdown beside the deck selector filters Japanese cards by word tracking. The **Tracked** button in the header opens the separate [Tracked words view](#tracked-words).

| Filter | What it shows |
| --- | --- |
| All | Every card that matches your other filters, including cards without saved word links. |
| To track | Hard cards plus up to 10 cards with exactly 7 passes in the last 10 attempts, at least 20 lifetime misses and a miss in the last 5 attempts. Only active cards with recognized words and no tracked match qualify. |
| Tracked | Cards with at least one tracked target or sentence word. |

Choose **All → To track** to see the extra **7/10** suggestions. The ten with the most lifetime misses qualify after your other filters apply. **Hard** still means below 70%. For a sentence, choose the word yourself.

A green check shows matching words. **Track** counts distinct word and reading pairs from saved links and dictionary tokens, including those on mined cards. **Track 0** means none matched. A plain **Track** means the count is unavailable. Opening the picker checks the live word list and updates the row for this session, including any separately tracked kanji. If it confirms a target previously listed only in a sentence, that card counts once as a target for the same reading.

**Track a word from a difficult card** by selecting **Track** beside a Japanese custom or unlocked course card. This opens the same picker as in Study and works even without PopupExtended installed.

On smaller screens, tap **Filters** for the failure threshold, minimum reviews, maximum pass rate, suspended cards and **Reset**. The search keyboard stays closed until you tap the field.

Card stats remembers the view, deck exclusions, tracking filter, thresholds, sort order and tracked group in this browser for each language. Opening a deck directly takes precedence over the saved Collection filter. **Reset** restores the defaults for the current page. Saved preferences exclude searches, card text and review history.

For custom cards, Track checks the card ID and deck directly even when Collection search misses a word or sentence. For Academy decks, Card Stats reads titles from Migaku’s course summaries. If a row still shows a card ID, tap **Track** to check the card directly. Locked cards stay unavailable. A kanji needs a recognized dictionary entry to be tracked.

A failed sentence gives no evidence about which word you missed. Choose the word or kanji, check the reading and press **Track** with its name to confirm. Green checkmarks show existing tracking. **Done** returns you to the same results and scroll position. Opening the picker leaves tracking unchanged.

The panel normally shows the selected language and hides suspended cards. **Last 10** shows passes out of the available recent attempts. The other rates and counts cover all saved graded attempts, including retries. A daily first-try statistic can differ.

Select a custom or unlocked course card title to open Migaku’s own viewer in the existing tab. If the search results lack lesson information, the script checks the exact course item and can open the course list in the same tab. Use the card’s Back control to return to the same search, filters, sort order, page and scroll position. The search text, page and scroll position last while the page is running. To delete a card, use Migaku’s own delete control and confirmation in the viewer. No failure threshold changes a word or deletes a card. After a confirmed deletion Migaku may show a neighbouring card before you press Back. If Migaku's search module is unavailable, the panel uses local words or card IDs. Use **Refresh** after syncing.

| [Tracked words on cards](screenshots/Card-Tracking.png) | [Choosing decks](screenshots/Choose-Decks.png) | [Untrack suggestions](screenshots/Untrack.png) |
| --- | --- | --- |
| ![Tracked target and sentence matches](screenshots/Card-Tracking.png) | ![Only two decks checked](screenshots/Choose-Decks.png) | ![Recent passes on a suggested word](screenshots/Untrack.png) |

### Tracked words

Select Japanese and open [Collection](https://study.migaku.com/collection/) → **Card stats → Tracked**. **To mine** lists words to look for during immersion. **All** shows the full tracked count. Search by form or reading, choose a group, or copy the filtered list with readings using **Copy list** (the two squares on a phone). The copy includes every matching page.

| Group | Why the word appears |
| --- | --- |
| No card | No saved target or sentence link. Look for a first example. |
| Hard target | At least one active target card is red. Look for another example of that word. |
| Hard sentence | An active sentence card is red, even if all the word’s own targets are green. Check the context before mining. |
| Watch | Mixed results, too few reviews, only easy or unrated sentence links, suspended targets, or incomplete sync. |
| Stable | At least one active target, all active targets green and no red sentence. Lowest priority. |

**To mine** shows missing cards first, followed by hard targets and then hard sentences. Within each group, recent misses on the hardest relevant card raise priority, while existing examples lower it. The ranking divides misses by the square root of the number of active cards, counting targets and sentence appearances once per card. No card count removes a word from the list. Each word and reading appears once.

**Untrack?** checks a word across all Japanese decks, including decks hidden from Card stats. **Recovered** checks one former leech. A recovered target can still have a hard sentence elsewhere. Every active target must have at least nine passes in its last ten attempts, including the latest three. A hard sentence or recent reinforcement keeps the word off this list. Selecting the filter only shows suggestions.

In **Card stats → Tracked**, tap any word, select **Untrack**, then confirm the word and reading. This works even for words without a card. Card Badge checks the live Migaku word list before and after the change. The row disappears and counts update once the change is verified. If sync is pending, the change is saved on this device.

**✓ Reinforced** shows words that gained an extra custom target card in the last 14 days, newest first. The word must already have appeared on an older active card as a target or in a sentence. Both cards need creation dates. A new sentence mention alone doesn’t count. The word stays in its group but leaves **To mine** for 14 days unless the new target itself turns red.

Tap a word to see recent results and open its cards. For example, two green targets and one red sentence put a word in **Hard sentence**. Check what made that sentence hard before mining another example. A hard target wins if both roles are hard. Untracking leaves cards and review history intact.

The same red and green thresholds as the badge apply to the latest 5–10 graded attempts. **Target** and **Sentence** count distinct linked cards across all Japanese decks, including new and suspended cards. Suspended cards do not affect difficulty. A repeated word counts once per card, with target taking precedence. Sentence counts include Migaku’s saved non-target dictionary tokens and words verified by the picker. Unlinked text or a kanji inside a compound does not count as a separate match. If Migaku marks a word as having a card but its links are missing, **Check sync** keeps it in Watch.

The checker builds its index locally when first opened, reusing the Card Stats snapshot. The regular card filters stay separate. Use **Refresh** after syncing or editing cards elsewhere.

| Desktop | Phone |
| --- | --- |
| [![Tracked words on desktop with linked cards expanded](screenshots/Tracked-Desktop.png)](screenshots/Tracked-Desktop.png) | [![Phone mining list with target and sentence counts](screenshots/Tracked-Phone.png)](screenshots/Tracked-Phone.png) |

## Kanji popup

Open [Migaku Study](https://study.migaku.com/) in Japanese and let your enrolled Kanji Academy course finish syncing. On the first visit, the script tries to index unlocked kanji in the background. It refreshes after a day when Study is open. In Tampermonkey on the Study page, use **Kanji Academy status** to check the saved count or **Refresh Kanji Academy** to retry.

Open a Migaku dictionary popup and choose **漢**. Two shortcuts below the entry heading open the same kanji and AI sentence breakdown as the original row. The original buttons stay in their usual order. The AI shortcut is disabled when Migaku has no sentence breakdown for that entry. This works on supported web pages, including streaming sites where Migaku’s dictionary and Tampermonkey both run. Chrome’s built-in extension pages are outside Tampermonkey’s reach. Each distinct character gets its own source label. Available Academy stories take priority over cached dictionary results. After the saved results, the script checks its built-in dictionary. It requests missing characters from [KanjiAPI](https://kanjiapi.dev/) when online. Slow requests leave the other rows visible. Click a character to open Jisho.

The popup script runs on HTTP and HTTPS pages because Migaku dictionaries can appear on other websites. Course access runs only on study.migaku.com. A local Tampermonkey cache holds the Academy card IDs, plain-text stories, components, personal mnemonics and Academy notes for use across tabs. Word-card notes stay on Study. Clear this cache from the Study tab's Tampermonkey menu before switching accounts on a shared browser. A website may be able to read text displayed in its own popup. Only missing characters are sent to KanjiAPI. The public repository contains no course materials or user data.

### Personal notes

On Study, the **漢** tab looks up notes as you open it. Matching word-card notes appear below the kanji, with a separate label per card. Each unlocked Academy kanji can show its own note even without a story. Use **Add Academy note** or **Edit Academy note** to open the editor. **Save note** writes plain text to that card’s Notes field through Migaku. It preserves the separate story, checks for concurrent edits and will not save a blank note. Use Migaku’s own editor to keep rich text formatting or remove a note.

On other websites, opening **漢** shows cached Academy notes and personal stories in a closed shadow root, separate from the page’s regular text. Use this on trusted sites. The link under each matched kanji opens that exact Academy card. For example, 閉店 has separate links for 閉 and 店 if both exist. The script never places note text in a link. With a Study tab already running, a single-card preview asks that tab for live notes and lets you open the note editor there without leaving your SRS session. When starting Study from a link, the script opens the card in Collection or its note dialog. A missing Academy entry still gets a dictionary breakdown.

After updating, open Study in Japanese and use **Refresh Kanji Academy** in Tampermonkey or **Refresh Academy** in the Study picker. Refresh again after editing notes in Migaku itself or enrolling in a new level. Reopen any old popup after the refresh.

### Word-card links

Keep one loaded Japanese Study tab open. When a new tab opens a Japanese /collection/word-cards link, the popup script can request up to 50 matching card summaries and their notes from the existing tab over a same-origin BroadcastChannel. The preview has a **漢** button and **Refresh**. Grading and editing remain in the main tab. Other Migaku routes retain their usual single-tab behavior.

The preview requires the script to run at document start. If the normal warning appears, update Tampermonkey, reload the original tab and check site permissions. A private window or a different browser profile will not share the session. A recently closed tab may take up to 95 seconds to expire if its browser process terminated abruptly.

## Maintenance

Edit the standalone sources in [src](src/), the shared picker in [tools/tracking.js](tools/tracking.js) and the responsive dashboard in [tools/stats-mobile.css](tools/stats-mobile.css). The Custom Stats fork is built from the pinned upstream script by [tools/build.py](tools/build.py). Bump the relevant source version there or in the affected script. Changes to the shared picker require a bump for both Card Badge and PopupExtended.

PopupExtended bundles a compact verb list derived from UniDic 2.1.2 via [unidic-lite 1.0.8](https://pypi.org/project/unidic-lite/1.0.8/), copyright the UniDic Consortium ([BSD notice](src/UniDic-BSD.txt)). Normal builds use the checked-in [verb list](src/verb-lexicon.txt). To regenerate it, download the source archive from PyPI and run `python3 tools/verb_lexicon.py unidic-lite-1.0.8.tar.gz`. The generator checks the archive hash.

Run these commands from the repository root with Python 3 and a current Node.js installation.

```sh
python3 tools/build.py
python3 tools/player.py
python3 tests/release.py
python3 tests/snapshot.py
node tests/forecast.mjs
node tests/accuracy.mjs
node tests/mining.mjs
node tests/offline.mjs
node tests/tracking.mjs
node tests/verbs.mjs
for script in *.user.js; do node --check "$script" || exit 1; done
```

For the optional browser tests, run `node tests/offline-browser.cjs` with Playwright, Chromium and WebKit installed. They use simulated custom and Academy decks and switch the browser offline after loading a mock Study page.

The build verifies [pinned inputs](tools/inputs.json) by SHA-256, bundles dependencies and licenses, and writes the root files, legacy `ios/` copies and ZIP together. Commit them in the same change. The optional player snippet is generated separately. Review upstream changes before updating dependency pins. No accounts or study data are needed to build or run the tests.

Migaku's interface and internal data structures can change. Test both a new card and a repeated card, a mixed-source word, the normal dictionary tabs and a second-tab lookup after updates. The Academy and word preview features depend on the web app's loaded course and search modules. If a browser blocks these integrations, the built-in kanji dictionary remains available on visible text.

## Credits and license

Thank you to [SebastianGuadalupe (sguadalupe)](https://github.com/SebastianGuadalupe) for both original scripts.

- [MigakuPopupExtended](https://github.com/SebastianGuadalupe/MigakuPopupExtended) started from the author's GPLv3 userscript version 0.1.0. This fork adds the Academy reader and note editor, review shortcuts, tracking and word previews. The optional [local player snippet](Migaku-Player-Shortcuts.txt) adapts the popup code for the Chrome player.
- [Migaku Custom Stats](https://github.com/SebastianGuadalupe/MigakuStats) is the original author's work. This fork adapts [the original release 0.3.0](https://greasyfork.org/scripts/532595) to bundle dependencies, use local rank filters, forecast review loads and check for updates here.
- PopupExtended and the local player include selected, reformatted [KANJIDIC2](https://www.edrdg.org/wiki/KANJIDIC_Project.html) data via the Migaku Kanji Addon. Dictionary data © [Electronic Dictionary Research and Development Group](https://www.edrdg.org/edrdg/licence.html), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- The stats filters use only characters and numeric ranks from the [Migaku Kanji Addon](https://github.com/migaku-official/Migaku-Kanji-Addon). No private study records, personal notes or course stories are distributed.

The userscripts and player snippet are distributed under the [GNU General Public License, version 3](LICENSE), without warranty. Each standalone script includes the full license. The iPhone ZIP also contains a separate `LICENSE` file and `THIRD-PARTY-NOTICES.txt`. Bundled libraries retain their own [copyright and license notices](THIRD-PARTY-NOTICES.txt). The [build scripts](tools/) and [pinned sources](tools/inputs.json) are available here. Migaku and its artwork belong to their respective owners.
