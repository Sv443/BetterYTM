[**@sv443/betterytm**](../../../README.md)

***

[@sv443/betterytm](../../../modules.md) / [src/types](../README.md) / FeatureConfig

# Interface: FeatureConfig

Defined in: [src/types.ts:1067](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1067)

Feature configuration object, as saved in memory and persistent storage

## Properties

### aboveQueueBtnsSticky

> **aboveQueueBtnsSticky**: `boolean`

Defined in: [src/types.ts:1172](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1172)

Whether the above queue button container should use sticky positioning

***

### aboveQueueHeaderStyle

> **aboveQueueHeaderStyle**: [`BinaryOpacity`](../type-aliases/BinaryOpacity.md)

Defined in: [src/types.ts:1174](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1174)

How the header above the currently playing queue should be styled.

***

### advancedMode

> **advancedMode**: `boolean`

Defined in: [src/types.ts:1106](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1106)

Whether to show advanced settings in the config menu

***

### anchorImprovements

> **anchorImprovements**: `boolean`

Defined in: [src/types.ts:1273](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1273)

Make it so middle clicking a song to open it in a new tab (through thumbnail and song title) is easier

***

### arrowKeySkipBy

> **arrowKeySkipBy**: `number`

Defined in: [src/types.ts:1263](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1263)

By how many seconds to skip when pressing the left/right arrow keys

***

### arrowKeySupport

> **arrowKeySupport**: `boolean`

Defined in: [src/types.ts:1261](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1261)

Arrow keys to skip forwards and backwards and change volume

***

### arrowKeyVolumeStep

> **arrowKeyVolumeStep**: `number`

Defined in: [src/types.ts:1265](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1265)

By how much to change the volume when pressing the up/down arrow keys

***

### autoCloseToasts

> **autoCloseToasts**: `boolean`

Defined in: [src/types.ts:1224](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1224)

Whether to automatically close permanent toasts

***

### autoLikeChannels

> **autoLikeChannels**: `boolean`

Defined in: [src/types.ts:1246](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1246)

Whether to auto-like all played videos of configured channels

***

### autoLikeChannelToggleBtn

> **autoLikeChannelToggleBtn**: `boolean`

Defined in: [src/types.ts:1248](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1248)

Whether to show toggle buttons on the channel page to enable/disable auto-liking for that channel

***

### autoLikeOpenMgmtDialog

> **autoLikeOpenMgmtDialog**: `undefined`

Defined in: [src/types.ts:1257](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1257)

Opens the auto-like channels management dialog

***

### autoLikeShowToast

> **autoLikeShowToast**: `boolean`

Defined in: [src/types.ts:1255](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1255)

Whether to show a toast when a video is auto-liked

***

### autoLikeTimeout

> **autoLikeTimeout**: `number`

Defined in: [src/types.ts:1253](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1253)

How long to wait after a video has started playing to auto-like it

***

### autoScrollToActiveSongEnabled

> **autoScrollToActiveSongEnabled**: `boolean`

Defined in: [src/types.ts:1238](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1238)

Whether to automatically scroll to the active song in the queue

***

### autoScrollToActiveSongMode

> **autoScrollToActiveSongMode**: `"videoChangeManual"` \| `"initialPageLoad"` \| `"videoChangeAll"` \| `"videoChangeAuto"`

Defined in: [src/types.ts:1240](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1240)

When to automatically scroll to the active song in the queue

***

### checkVersionNow

> **checkVersionNow**: `undefined`

Defined in: [src/types.ts:1078](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1078)

Button to check for updates

***

### clearLyricsCache

> **clearLyricsCache**: `undefined`

Defined in: [src/types.ts:1196](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1196)

Button to clear lyrics cache

***

### clearQueueBtn

> **clearQueueBtn**: `boolean`

Defined in: [src/types.ts:1170](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1170)

Add a button above the queue to clear it

***

### clearSearchBarHotkey

> **clearSearchBarHotkey**: [`HotkeyObj`](../type-aliases/HotkeyObj.md)

Defined in: [src/types.ts:1315](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1315)

The hotkey that needs to be pressed to clear the search bar

***

### clearSearchBarHotkeyEnabled

> **clearSearchBarHotkeyEnabled**: `boolean`

Defined in: [src/types.ts:1313](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1313)

Add a hotkey to clear the search bar on both pages

***

### closeToastsTimeout

> **closeToastsTimeout**: `number`

Defined in: [src/types.ts:1226](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1226)

After how many seconds to close permanent toasts

***

### configMenuFocusContentButtonEnabled

> **configMenuFocusContentButtonEnabled**: `boolean`

Defined in: [src/types.ts:1074](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1074)

Whether to show a "focus content" button in the config menu to skip the navigation

***

### currentLyricsHotkey

> **currentLyricsHotkey**: [`HotkeyObj`](../type-aliases/HotkeyObj.md)

Defined in: [src/types.ts:1299](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1299)

The hotkey that needs to be pressed to open the current song's lyrics in a new tab

***

### currentLyricsHotkeyEnabled

> **currentLyricsHotkeyEnabled**: `boolean`

Defined in: [src/types.ts:1297](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1297)

Add a hotkey to open the current song's lyrics in a new tab

***

### defaultObserverDebounce

> **defaultObserverDebounce**: `number`

Defined in: [src/types.ts:1092](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1092)

Time in milliseconds between SelectorObserver checks - lower number = faster reaction to DOM changes but also more CPU usage

***

### deleteFromQueueButton

> **deleteFromQueueButton**: `boolean`

Defined in: [src/types.ts:1162](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1162)

Add a button to each song in the queue to quickly remove it

***

### disableBeforeUnloadPopup

> **disableBeforeUnloadPopup**: `boolean`

Defined in: [src/types.ts:1222](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1222)

Whether to completely disable the popup that sometimes appears before leaving the site

***

### disableDarkReaderSites

> **disableDarkReaderSites**: [`SiteSelectionOrNone`](../type-aliases/SiteSelectionOrNone.md)

Defined in: [src/types.ts:1329](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1329)

On which sites to disable Dark Reader - does nothing if the extension is not installed

***

### dislikeHotkey

> **dislikeHotkey**: [`HotkeyObj`](../type-aliases/HotkeyObj.md)

Defined in: [src/types.ts:1295](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1295)

The hotkey that needs to be pressed to dislike the current video/song

***

### errorOnLyricsNotFound

> **errorOnLyricsNotFound**: `boolean`

Defined in: [src/types.ts:1186](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1186)

Whether to show an error when no lyrics were found

***

### fixHdrIssues

> **fixHdrIssues**: `boolean`

Defined in: [src/types.ts:1144](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1144)

Whether to fix various issues in the layout when HDR is supported and active

***

### fixSpacing

> **fixSpacing**: `boolean`

Defined in: [src/types.ts:1116](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1116)

Fix spacing issues in the layout

***

### focusSearchBarHotkey

> **focusSearchBarHotkey**: [`HotkeyObj`](../type-aliases/HotkeyObj.md)

Defined in: [src/types.ts:1311](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1311)

The hotkey that needs to be pressed to focus the search bar

***

### focusSearchBarHotkeyEnabled

> **focusSearchBarHotkeyEnabled**: `boolean`

Defined in: [src/types.ts:1309](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1309)

Add a hotkey to focus the search bar on both pages

***

### frameSkip

> **frameSkip**: `boolean`

Defined in: [src/types.ts:1267](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1267)

Use . and , keys to skip by a frame while the video is paused

***

### frameSkipAmount

> **frameSkipAmount**: `number`

Defined in: [src/types.ts:1271](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1271)

Amount of seconds to skip when pressing the . and , keys

***

### frameSkipWhilePlaying

> **frameSkipWhilePlaying**: `boolean`

Defined in: [src/types.ts:1269](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1269)

Allow frame skipping while the song is playing

***

### geniUrlBase

> **geniUrlBase**: `string`

Defined in: [src/types.ts:1188](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1188)

Base URL to use for GeniURL

***

### geniUrlToken

> **geniUrlToken**: `string`

Defined in: [src/types.ts:1190](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1190)

Token to use for GeniURL

***

### geniusLyrics

> **geniusLyrics**: `boolean`

Defined in: [src/types.ts:1184](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1184)

Add a button to the media controls to open the current song's lyrics on genius.com in a new tab

***

### globalAlertMode

> **globalAlertMode**: `"all"` \| `"never"` \| `"importantOnly"`

Defined in: [src/types.ts:1096](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1096)

Whether to show global alert messages and which ones to show

***

### hideCursorOnIdle

> **hideCursorOnIdle**: `boolean`

Defined in: [src/types.ts:1138](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1138)

Hide the cursor when it's idling on the video element for a while

***

### hideCursorOnIdleDelay

> **hideCursorOnIdleDelay**: `number`

Defined in: [src/types.ts:1140](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1140)

Delay in seconds after which the cursor should be hidden

***

### hidePlayerBarOnIdleInFullscreen

> **hidePlayerBarOnIdleInFullscreen**: `boolean`

Defined in: [src/types.ts:1142](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1142)

When in fullscreen and the cursor is idling according to the `hideCursorOnIdle` feature, also hide the player bar

***

### initialTabVolumeLevel

> **initialTabVolumeLevel**: `number`

Defined in: [src/types.ts:1218](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1218)

The initial volume level to set for each new session

***

### initTimeout

> **initTimeout**: `number`

Defined in: [src/types.ts:1090](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1090)

Amount of seconds until the feature initialization times out

***

### likeDislikeHotkeys

> **likeDislikeHotkeys**: `boolean`

Defined in: [src/types.ts:1289](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1289)

Add hotkeys for liking and disliking the current video/song

***

### likeDislikeHotkeysToggle

> **likeDislikeHotkeysToggle**: `boolean`

Defined in: [src/types.ts:1291](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1291)

Whether the hotkeys should toggle the like/dislike buttons instead of only setting them

***

### likeHotkey

> **likeHotkey**: [`HotkeyObj`](../type-aliases/HotkeyObj.md)

Defined in: [src/types.ts:1293](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1293)

The hotkey that needs to be pressed to like the current video/song

***

### listButtonsPlacement

> **listButtonsPlacement**: `"everywhere"` \| `"genericLists"` \| `"currentQueue"`

Defined in: [src/types.ts:1164](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1164)

Where to place the buttons in the queue

***

### listButtonsStyle

> **listButtonsStyle**: [`GradientOpacity`](../type-aliases/GradientOpacity.md)

Defined in: [src/types.ts:1166](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1166)

How the buttons in the currently playing queue should be styled.

***

### locale

> **locale**: `"de-DE"` \| `"en-US"` \| `"en-GB"` \| `"es-ES"` \| `"fr-FR"` \| `"hi-IN"` \| `"ja-JP"` \| `"pt-BR"` \| `"tr-TR"` \| `"zh-CN"`

Defined in: [src/types.ts:1070](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1070)

The locale to use for translations

***

### localeFallback

> **localeFallback**: `boolean`

Defined in: [src/types.ts:1072](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1072)

Whether to default to US-English if the translation for the set locale is missing

***

### logEvents

> **logEvents**: `boolean`

Defined in: [src/types.ts:1082](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1082)

Whether to log interface and site events to the console

***

### logHttp

> **logHttp**: `boolean`

Defined in: [src/types.ts:1084](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1084)

Whether to log HTTP requests sent via `GM.xmlHttpRequest` to the console

***

### logLevel

> **logLevel**: [`LogLevel`](../enumerations/LogLevel.md)

Defined in: [src/types.ts:1080](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1080)

The console log level - 0 = Debug, 1 = Info

***

### lyricsCacheMaxSize

> **lyricsCacheMaxSize**: `number`

Defined in: [src/types.ts:1192](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1192)

Max size of lyrics cache

***

### lyricsCacheTTL

> **lyricsCacheTTL**: `number`

Defined in: [src/types.ts:1194](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1194)

Max TTL of lyrics cache entries, in ms

***

### lyricsQueueButton

> **lyricsQueueButton**: `boolean`

Defined in: [src/types.ts:1160](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1160)

Add a button to each song in the queue to quickly open its lyrics page

***

### lyricsSearchPromptHotkey

> **lyricsSearchPromptHotkey**: [`HotkeyObj`](../type-aliases/HotkeyObj.md)

Defined in: [src/types.ts:1303](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1303)

The hotkey to open the lyrics search prompt dialog

***

### lyricsSearchPromptHotkeyEnabled

> **lyricsSearchPromptHotkeyEnabled**: `boolean`

Defined in: [src/types.ts:1301](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1301)

Add a hotkey to open the lyrics search prompt dialog

***

### nextHotkey

> **nextHotkey**: [`HotkeyObj`](../type-aliases/HotkeyObj.md)

Defined in: [src/types.ts:1319](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1319)

The hotkey that needs to be pressed to skip to the next video/song

***

### numbersFormat

> **numbersFormat**: [`NumberLengthFormat`](../type-aliases/NumberLengthFormat.md)

Defined in: [src/types.ts:1150](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1150)

Which format to use for the like/dislike ratio on the currently playing song

***

### numKeysSkipToTime

> **numKeysSkipToTime**: `boolean`

Defined in: [src/types.ts:1275](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1275)

Enable skipping to a specific time in the video by pressing a number key (0-9)

***

### numKeysSkipToTimeDoublePress

> **numKeysSkipToTimeDoublePress**: `number`

Defined in: [src/types.ts:1277](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1277)

Whether skipping to a specific time requires two key presses and in which time frame

***

### numKeysSkipToTimeDoublePressBuffer

> **numKeysSkipToTimeDoublePressBuffer**: `number`

Defined in: [src/types.ts:1279](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1279)

Whether there's a buffer for double pressing the number keys to skip to a specific time, and how long it is in seconds

***

### openPluginDiscoverySite

> **openPluginDiscoverySite**: `undefined`

Defined in: [src/types.ts:1349](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1349)

Button that opens the plugin discovery site

***

### openPluginList

> **openPluginList**: `undefined`

Defined in: [src/types.ts:1347](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1347)

Button that opens the plugin list dialog

***

### openWelcomeMenu

> **openWelcomeMenu**: `undefined`

Defined in: [src/types.ts:1100](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1100)

Button that shows the welcome menu again.

***

### playPauseHotkey

> **playPauseHotkey**: [`HotkeyObj`](../type-aliases/HotkeyObj.md)

Defined in: [src/types.ts:1325](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1325)

The hotkey that needs to be pressed to play/pause the current video/song

***

### previousHotkey

> **previousHotkey**: [`HotkeyObj`](../type-aliases/HotkeyObj.md)

Defined in: [src/types.ts:1321](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1321)

The hotkey that needs to be pressed to skip to the previous video/song

***

### rebindNextAndPrevious

> **rebindNextAndPrevious**: `boolean`

Defined in: [src/types.ts:1317](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1317)

Whether to rebind the next [J] and previous [K] keys

***

### rebindPlayPause

> **rebindPlayPause**: `boolean`

Defined in: [src/types.ts:1323](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1323)

Whether to rebind the play/pause hotkey

***

### rememberSongTime

> **rememberSongTime**: `boolean`

Defined in: [src/types.ts:1228](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1228)

Remember the last song's time when reloading or restoring the tab

***

### rememberSongTimeDuration

> **rememberSongTimeDuration**: `number`

Defined in: [src/types.ts:1232](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1232)

Time in seconds to remember the song time for

***

### rememberSongTimeMinPlayTime

> **rememberSongTimeMinPlayTime**: `number`

Defined in: [src/types.ts:1236](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1236)

Minimum time in seconds the song needs to be played before it is remembered

***

### rememberSongTimeReduction

> **rememberSongTimeReduction**: `number`

Defined in: [src/types.ts:1234](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1234)

Time in seconds to subtract from the remembered song time

***

### rememberSongTimeSites

> **rememberSongTimeSites**: [`SiteSelection`](../type-aliases/SiteSelection.md)

Defined in: [src/types.ts:1230](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1230)

Where to remember the song time

***

### removeShareTrackingParam

> **removeShareTrackingParam**: `boolean`

Defined in: [src/types.ts:1112](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1112)

Remove the "si" tracking parameter from links in the share menu?

***

### removeShareTrackingParamSites

> **removeShareTrackingParamSites**: [`SiteSelection`](../type-aliases/SiteSelection.md)

Defined in: [src/types.ts:1114](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1114)

On which sites to remove the "si" tracking parameter from links in the share menu

***

### removeThumbnailRatingBar

> **removeThumbnailRatingBar**: `boolean`

Defined in: [src/types.ts:1343](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1343)

Removes all thumbnail rating bars if the extension is installed

***

### resetConfig

> **resetConfig**: `undefined`

Defined in: [src/types.ts:1102](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1102)

Button that resets the config to the default state

***

### resetEverything

> **resetEverything**: `undefined`

Defined in: [src/types.ts:1104](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1104)

Button to reset every DataStore instance to their default values

***

### scrollToActiveSongBtn

> **scrollToActiveSongBtn**: `boolean`

Defined in: [src/types.ts:1168](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1168)

Add a button above the queue to scroll to the currently playing song

***

### searchablePlaylistPopupsEnabled

> **searchablePlaylistPopupsEnabled**: `boolean`

Defined in: [src/types.ts:1154](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1154)

Whether to add search bars to "add to playlist" popups on YTM and YT

***

### searchableSongListsEnabled

> **searchableSongListsEnabled**: `boolean`

Defined in: [src/types.ts:1156](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1156)

Whether to add search bars to generic song lists on YTM and YT

***

### setInitialTabVolume

> **setInitialTabVolume**: `boolean`

Defined in: [src/types.ts:1216](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1216)

Whether to set an initial volume level for each new session

***

### showToastOnGenericError

> **showToastOnGenericError**: `boolean`

Defined in: [src/types.ts:1088](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1088)

Whether to show a toast on generic errors

***

### showVotes

> **showVotes**: `boolean`

Defined in: [src/types.ts:1146](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1146)

Whether to show the like/dislike ratio on the currently playing song

***

### skipToRemTimeHotkey

> **skipToRemTimeHotkey**: [`HotkeyObj`](../type-aliases/HotkeyObj.md)

Defined in: [src/types.ts:1307](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1307)

The hotkey that needs to be pressed to skip to the last remembered time of the current video/song

***

### skipToRemTimeHotkeyEnabled

> **skipToRemTimeHotkeyEnabled**: `boolean`

Defined in: [src/types.ts:1305](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1305)

Add a hotkey to skip to the last remembered time of the current video/song

***

### songListTrackNumbers

> **songListTrackNumbers**: `"everywhere"` \| `"genericLists"` \| `"currentQueue"`

Defined in: [src/types.ts:1180](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1180)

Where to add track numbers

***

### songListTrackNumbersDomains

> **songListTrackNumbersDomains**: [`SiteSelection`](../type-aliases/SiteSelection.md)

Defined in: [src/types.ts:1178](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1178)

On which domains to add track numbers to song list items

***

### songListTrackNumbersEnabled

> **songListTrackNumbersEnabled**: `boolean`

Defined in: [src/types.ts:1176](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1176)

Add track numbers to each song list item

***

### sponsorBlockIntegration

> **sponsorBlockIntegration**: `boolean`

Defined in: [src/types.ts:1331](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1331)

Whether to fix the styling of some elements from the SponsorBlock extension - does nothing if the extension is not installed

***

### swapLikeDislikeButtons

> **swapLikeDislikeButtons**: `boolean`

Defined in: [src/types.ts:1148](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1148)

Whether to swap the like and dislike buttons in the media controls

***

### switchBetweenSites

> **switchBetweenSites**: `boolean`

Defined in: [src/types.ts:1283](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1283)

Add a hotkey to switch between the YT and YTM sites on a video/song

***

### switchSitesHotkey

> **switchSitesHotkey**: [`HotkeyObj`](../type-aliases/HotkeyObj.md)

Defined in: [src/types.ts:1285](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1285)

The hotkey that needs to be pressed to initiate the site switch

***

### switchSitesNewTabHotkey

> **switchSitesNewTabHotkey**: [`HotkeyObj`](../type-aliases/HotkeyObj.md)

Defined in: [src/types.ts:1287](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1287)

The hotkey that initiates a site switch but opens it in a new tab instead of the current one

***

### themeSongIntegration

> **themeSongIntegration**: `boolean`

Defined in: [src/types.ts:1333](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1333)

Whether to adjust styles so they look better when using the ThemeSong extension

***

### themeSongLightness

> **themeSongLightness**: [`ColorLightnessPref`](../type-aliases/ColorLightnessPref.md)

Defined in: [src/types.ts:1335](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1335)

Lightness of the color used when ThemeSong is enabled

***

### themeSongVisualizerHotkey

> **themeSongVisualizerHotkey**: [`HotkeyObj`](../type-aliases/HotkeyObj.md)

Defined in: [src/types.ts:1341](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1341)

The hotkey that needs to be pressed to toggle the ThemeSong visualizer on and off

***

### themeSongVisualizerHotkeyEnabled

> **themeSongVisualizerHotkeyEnabled**: `boolean`

Defined in: [src/types.ts:1339](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1339)

Whether to add a hotkey to toggle the ThemeSong visualizer on and off

***

### themeSongVisualizerOpacity

> **themeSongVisualizerOpacity**: `number`

Defined in: [src/types.ts:1337](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1337)

0-100 value for how opaque the ThemeSong visualizer should be when it's enabled

***

### thumbnailOverlayAlbumArtCacheMaxSize

> **thumbnailOverlayAlbumArtCacheMaxSize**: `number`

Defined in: [src/types.ts:1130](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1130)

Maximum number of entries in the album art cache

***

### thumbnailOverlayAlbumArtCacheTTL

> **thumbnailOverlayAlbumArtCacheTTL**: `number`

Defined in: [src/types.ts:1128](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1128)

For how long to cache the album art images fetched from the iTunes API

***

### thumbnailOverlayBehavior

> **thumbnailOverlayBehavior**: `"songsOnly"` \| `"never"` \| `"videosOnly"` \| `"always"`

Defined in: [src/types.ts:1122](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1122)

When to automatically show the thumbnail overlay

***

### thumbnailOverlayEnabled

> **thumbnailOverlayEnabled**: `boolean`

Defined in: [src/types.ts:1120](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1120)

Whether the thumbnail overlay is enabled

***

### thumbnailOverlayIndicatorOpacity

> **thumbnailOverlayIndicatorOpacity**: `number`

Defined in: [src/types.ts:1134](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1134)

The opacity of the thumbnail overlay indicator element

***

### thumbnailOverlayITunesImgRes

> **thumbnailOverlayITunesImgRes**: `number`

Defined in: [src/types.ts:1126](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1126)

The width and height of the image fetched from the iTunes API

***

### thumbnailOverlayPreferredSource

> **thumbnailOverlayPreferredSource**: `"am"` \| `"yt"`

Defined in: [src/types.ts:1136](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1136)

Whether to prefer fetching iTunes album covers over YT thumbnails

***

### thumbnailOverlayShowIndicator

> **thumbnailOverlayShowIndicator**: `boolean`

Defined in: [src/types.ts:1132](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1132)

Whether to show an indicator on the thumbnail overlay when it is active

***

### thumbnailOverlayToggleBtnShown

> **thumbnailOverlayToggleBtnShown**: `boolean`

Defined in: [src/types.ts:1124](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1124)

Whether to show a button to toggle the thumbnail overlay in the media controls

***

### toastDuration

> **toastDuration**: `number`

Defined in: [src/types.ts:1086](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1086)

Amount of seconds to show BYTM's toasts for

***

### truncatePlayerBarSubtitles

> **truncatePlayerBarSubtitles**: `boolean`

Defined in: [src/types.ts:1118](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1118)

Whether to truncate the song title, artist name, album name, release year, and like/dislike ratio in the player bar using an ellipsis

***

### useGMaddElement

> **useGMaddElement**: `boolean`

Defined in: [src/types.ts:1098](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1098)

Whether to use `GM_addElement()` instead of `document.createElement()` - slower, but bypasses CSP

***

### verboseObservers

> **verboseObservers**: `boolean`

Defined in: [src/types.ts:1094](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1094)

Whether to log whenever a SelectorObserver checks for elements and finds a selector

***

### versionCheck

> **versionCheck**: `boolean`

Defined in: [src/types.ts:1076](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1076)

Whether to check for updates to the script

***

### volumeSharedBetweenTabs

> **volumeSharedBetweenTabs**: `boolean`

Defined in: [src/types.ts:1214](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1214)

Whether the volume should be locked to the same level across all tabs (changing in one changes in all others too)

***

### volumeSliderExponential

> **volumeSliderExponential**: `"linear"` \| `"x^2"` \| `"x^3"` \| `"x^4"` \| `"x^5"`

Defined in: [src/types.ts:1200](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1200)

Use exponential scaling for the volume slider

***

### volumeSliderExponentialLabelType

> **volumeSliderExponentialLabelType**: `"valueBased"` \| `"positionBased"` \| `"both"`

Defined in: [src/types.ts:1202](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1202)

Type of label to show on the volume slider when using exponential scaling

***

### volumeSliderLabel

> **volumeSliderLabel**: `boolean`

Defined in: [src/types.ts:1204](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1204)

Add a percentage label to the volume slider

***

### volumeSliderLabelStyle

> **volumeSliderLabelStyle**: [`GradientOpacity`](../type-aliases/GradientOpacity.md)

Defined in: [src/types.ts:1206](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1206)

How the volume slider label background should be styled

***

### volumeSliderScrollStep

> **volumeSliderScrollStep**: `number`

Defined in: [src/types.ts:1212](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1212)

Volume slider scroll wheel sensitivity

***

### volumeSliderSize

> **volumeSliderSize**: `number`

Defined in: [src/types.ts:1208](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1208)

The width of the volume slider in pixels

***

### volumeSliderStep

> **volumeSliderStep**: `number`

Defined in: [src/types.ts:1210](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1210)

Volume slider sensitivity - the smaller this number, the finer the volume control

***

### watchPageFullSize

> **watchPageFullSize**: `boolean`

Defined in: [src/types.ts:1152](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1152)

Whether to remove all padding around the main content on the /watch page on YTM

***

### watermarkEnabled

> **watermarkEnabled**: `boolean`

Defined in: [src/types.ts:1110](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1110)

Show a BetterYTM watermark under the YTM logo

***

### yesImStillThere

> **yesImStillThere**: `boolean`

Defined in: [src/types.ts:1242](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1242)

Whether to automatically click the "Yes" button on the "Are you still there?" popup
