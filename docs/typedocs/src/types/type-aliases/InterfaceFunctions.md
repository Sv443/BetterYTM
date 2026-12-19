[**@sv443/betterytm**](../../../README.md)

***

[@sv443/betterytm](../../../modules.md) / [src/types](../README.md) / InterfaceFunctions

# Type Alias: InterfaceFunctions

> **InterfaceFunctions** = `object`

Defined in: [src/types.ts:704](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L704)

Most of the functions exposed by the interface via the global `BYTM` object.

## Properties

### addSelectorListener

> **addSelectorListener**: *typeof* [`addSelectorListener`](../../observers/functions/addSelectorListener.md)

Defined in: [src/types.ts:744](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L744)

Adds a listener to one of the already present SelectorObserver instances.

***

### createCircularBtn

> **createCircularBtn**: *typeof* [`createCircularBtn`](../../components/circularButton/functions/createCircularBtn.md)

Defined in: [src/types.ts:836](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L836)

Creates a new circular button component.

***

### createElement

> **createElement**: *typeof* [`createElement`](../../utils/element/functions/createElement.md)

Defined in: [src/types.ts:738](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L738)

Creates an element using [`GM_addElement()`](https://www.tampermonkey.net/documentation.php?q=GM_addElement#api:GM_addElement) to bypass [CSP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP). If not available, falls back to `document.createElement()`.

***

### createHotkeyInput

> **createHotkeyInput**: *typeof* [`createHotkeyInput`](../../components/hotkeyInput/functions/createHotkeyInput.md)

Defined in: [src/types.ts:832](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L832)

Creates a new hotkey input component.

***

### createRipple

> **createRipple**: *typeof* [`createRipple`](../../components/ripple/functions/createRipple.md)

Defined in: [src/types.ts:838](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L838)

Creates a new ripple effect on the provided element or creates an empty element that has the effect.

***

### createToggleInput

> **createToggleInput**: *typeof* [`createToggleInput`](../../components/toggleInput/functions/createToggleInput.md)

Defined in: [src/types.ts:834](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L834)

Creates a new toggle input component.

***

### fetchITunesAlbumInfo

> **fetchITunesAlbumInfo**: *typeof* [`fetchITunesAlbumInfo`](../../utils/xhr/functions/fetchITunesAlbumInfo.md)

Defined in: [src/types.ts:758](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L758)

Fetches the Apple Music / iTunes album info objects for the given artist and album names.

***

### fetchLyricsUrlTop

> **fetchLyricsUrlTop**: *typeof* [`fetchLyricsUrlTop`](../../features/lyrics/functions/fetchLyricsUrlTop.md)

Defined in: [src/types.ts:816](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L816)

Fetches the lyrics URL of the top search result for the provided song and artist. Before a request is sent, the cache is checked for a match.

***

### fetchVideoVotes

> **fetchVideoVotes**: *typeof* [`fetchVideoVotes`](../../utils/xhr/functions/fetchVideoVotes.md)

Defined in: [src/types.ts:828](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L828)

Returns the votes for the provided video ID from the ReturnYoutubeDislike API.

***

### formatNumber

> **formatNumber**: *typeof* [`formatNumber`](../../utils/misc/functions/formatNumber.md)

Defined in: [src/types.ts:848](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L848)

Formats a number to a string using the configured locale and configured or passed number notation.

***

### fuzzyFetchLyricsInfo

> **fuzzyFetchLyricsInfo**: *typeof* [`fuzzyFetchLyricsInfo`](../../features/lyrics/functions/fuzzyFetchLyricsInfo.md)

Defined in: [src/types.ts:818](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L818)

Tries to rearrange the passed song and artist items until a fitting lyrics URL is fetched. Can send quite a lot of requests, so use this sparingly!

***

### getAutoLikeData

> **getAutoLikeData**: *typeof* [`getAutoLikeDataInterface`](../../interface/functions/getAutoLikeDataInterface.md)

Defined in: [src/types.ts:824](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L824)

🔒 Returns the current auto-like data.

***

### getBestThumbnailUrl

> **getBestThumbnailUrl**: *typeof* [`getBestThumbnailUrl`](../../utils/misc/functions/getBestThumbnailUrl.md)

Defined in: [src/types.ts:756](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L756)

Returns the thumbnail URL with the best quality for the provided video ID.

***

### getCurrentMediaType

> **getCurrentMediaType**: *typeof* [`getCurrentMediaType`](../../utils/dom/functions/getCurrentMediaType.md)

Defined in: [src/types.ts:766](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L766)

(On YTM only) returns the current media type (video or song).

***

### getDefaultFeatures()

> **getDefaultFeatures**: () => [`FeatureConfig`](../interfaces/FeatureConfig.md)

Defined in: [src/types.ts:808](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L808)

Returns the default feature configuration.

#### Returns

[`FeatureConfig`](../interfaces/FeatureConfig.md)

***

### getDomain

> **getDomain**: *typeof* [`getDomain`](../../utils/domain/functions/getDomain.md)

Defined in: [src/types.ts:715](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L715)

Returns the current domain as a constant string representation.

***

### getFeatures

> **getFeatures**: *typeof* [`getFeaturesInterface`](../../interface/functions/getFeaturesInterface.md)

Defined in: [src/types.ts:804](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L804)

🔒 Returns the current feature configuration.

***

### getInternals

> **getInternals**: *typeof* [`getInternals`](../../interface/functions/getInternals.md)

Defined in: [src/types.ts:709](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L709)

🔒 Returns a selection of internal functions and objects that can be used by core libraries and deeper reaching plugins.

***

### getLikeDislikeBtns

> **getLikeDislikeBtns**: *typeof* [`getLikeDislikeBtns`](../../utils/dom/functions/getLikeDislikeBtns.md)

Defined in: [src/types.ts:768](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L768)

Returns the like and dislike elements, as well as the current state of them as a string constant.

***

### getLocale

> **getLocale**: *typeof* [`getLocale`](../../utils/translations/functions/getLocale.md)

Defined in: [src/types.ts:788](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L788)

Returns the current locale.

***

### getLyricsCacheEntry

> **getLyricsCacheEntry**: *typeof* [`getLyricsCacheEntry`](../../features/lyricsCache/functions/getLyricsCacheEntry.md)

Defined in: [src/types.ts:820](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L820)

Returns the lyrics cache entry for the provided song and artist, if there is one. Never sends a request on its own.

***

### getPluginInfo

> **getPluginInfo**: *typeof* [`getPluginInfo`](../../interface/functions/getPluginInfo.md)

Defined in: [src/types.ts:707](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L707)

🔒 Checks if the plugin with the given name and namespace is registered and returns an info object about it.

***

### getResourceUrl

> **getResourceUrl**: *typeof* [`getResourceUrl`](../../utils/resourceUrl/functions/getResourceUrl.md)

Defined in: [src/types.ts:723](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L723)

Returns the URL of a resource as defined in `assets/resources.json`  
There are also some resources like translation files that get added by `tools/post-build.ts`  
  
The returned URL is a `blob:` URL served up by the userscript extension.  
This makes the resource fast to fetch and also prevents CORS issues.

***

### getSelector

> **getSelector**: *typeof* [`getSelector`](../../utils/staticData/functions/getSelector.md)

Defined in: [src/types.ts:734](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L734)

Returns a remotely-fetched CSS selector of the given category and name. See `assets/data.json` for all possible values.

***

### getSessionId

> **getSessionId**: *typeof* [`getSessionId`](../../utils/misc/functions/getSessionId.md)

Defined in: [src/types.ts:730](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L730)

Returns the unique session ID for the current tab.

***

### getThumbnailUrl

> **getThumbnailUrl**: *typeof* [`getThumbnailUrl`](../../utils/pure/functions/getThumbnailUrl.md)

Defined in: [src/types.ts:754](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L754)

Returns the thumbnail URL for the provided video ID and thumbnail quality.

***

### getVideoElement

> **getVideoElement**: *typeof* [`getVideoElement`](../../utils/dom/functions/getVideoElement.md)

Defined in: [src/types.ts:762](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L762)

Returns the video element on the current page for both YTM and YT - returns null if it couldn't be found.

***

### getVideoSelector

> **getVideoSelector**: *typeof* [`getVideoSelector`](../../utils/dom/functions/getVideoSelector.md)

Defined in: [src/types.ts:764](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L764)

Returns the CSS selector to the video element for both YTM and YT.

***

### getVideoTime

> **getVideoTime**: *typeof* [`getVideoTime`](../../utils/dom/functions/getVideoTime.md)

Defined in: [src/types.ts:752](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L752)

Returns the current video time (on both YT and YTM).  
In case it can't be determined on YT, mouse movement is simulated to bring up the video time.  
In order for that edge case not to error out, the function would need to be called in response to a user interaction event (e.g. click) due to the strict autoplay policy in browsers.

***

### hasKey

> **hasKey**: *typeof* [`hasKey`](../../utils/translations/functions/hasKey.md)

Defined in: [src/types.ts:790](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L790)

Returns whether a translation key exists for the set locale.

***

### hasKeyFor

> **hasKeyFor**: *typeof* [`hasKeyFor`](../../utils/translations/functions/hasKeyFor.md)

Defined in: [src/types.ts:792](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L792)

Returns whether a translation key exists for the provided locale.

***

### isIgnoredInputElement

> **isIgnoredInputElement**: *typeof* [`isIgnoredInputElement`](../../features/input/functions/isIgnoredInputElement.md)

Defined in: [src/types.ts:770](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L770)

Checks whether the given element (or document.activeElement by default) is input element, so all other global keypresses should be ignored.

***

### onceSiteEvent

> **onceSiteEvent**: *typeof* `siteEvents.once`

Defined in: [src/types.ts:780](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L780)

Adds a site event listener that is only called once and also returns a Promise for use with the async/await pattern.

***

### onInteraction

> **onInteraction**: *typeof* [`onInteraction`](../../utils/input/functions/onInteraction.md)

Defined in: [src/types.ts:746](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L746)

Registers accessible interaction listeners (click, enter, space) on the provided element.

***

### onMultiSiteEvents

> **onMultiSiteEvents**: *typeof* `siteEvents.onMulti`

Defined in: [src/types.ts:782](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L782)

Adds a listener for multiple site events at once, with configurable behavior.

***

### onSiteEvent

> **onSiteEvent**: *typeof* `siteEvents.on`

Defined in: [src/types.ts:778](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L778)

Adds a site event listener.

***

### parseMarkdown

> **parseMarkdown**: *typeof* [`parseMarkdown`](../../utils/misc/functions/parseMarkdown.md)

Defined in: [src/types.ts:772](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L772)

Converts a markdown string into an HTML string. Optionally and if supported, sanitizes using DOMPurify to create a TrustedHTML object.

***

### preventEvents

> **preventEvents**: *typeof* [`preventEvents`](../../utils/dom/functions/preventEvents.md)

Defined in: [src/types.ts:774](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L774)

Prevents the given events' listeners from being called and bubbling, for the given container element. Use the optional predicate function to control whenever this happens.

***

### reloadTab

> **reloadTab**: *typeof* [`reloadTab`](../../utils/misc/functions/reloadTab.md)

Defined in: [src/types.ts:732](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L732)

Smarter version of `location.reload()` that remembers video time and volume and makes other features like initial tab volume stand down if used.

***

### resourceAsString

> **resourceAsString**: *typeof* [`resourceAsString`](../../utils/misc/functions/resourceAsString.md)

Defined in: [src/types.ts:728](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L728)

Returns the string content of a resource as defined in `assets/resources.json` as a Promise.  
Uses a builtin cache to speed up subsequent calls, even across sessions.

***

### sanitizeArtists

> **sanitizeArtists**: *typeof* [`sanitizeArtists`](../../features/lyricsSanitize/functions/sanitizeArtists.md)

Defined in: [src/types.ts:812](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L812)

Sanitizes the provided artist string - this needs to be done before calling other lyrics related functions!

***

### sanitizeHtml

> **sanitizeHtml**: *typeof* [`sanitizeHtml`](../../utils/dom/functions/sanitizeHtml.md)

Defined in: [src/types.ts:742](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L742)

Sanitizes the given HTML string using DOMPurify in a TrustedTypes-compatible way (only if supported by the browser).

***

### sanitizeSong

> **sanitizeSong**: *typeof* [`sanitizeSong`](../../features/lyricsSanitize/functions/sanitizeSong.md)

Defined in: [src/types.ts:814](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L814)

Sanitizes the provided song title string - this needs to be done before calling other lyrics related functions!

***

### sanitizeUnicode

> **sanitizeUnicode**: *typeof* [`sanitizeUnicode`](../../utils/pure/functions/sanitizeUnicode.md)

Defined in: [src/types.ts:850](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L850)

Replaces all sorts of wacky Unicode variants with the regular ASCII variant if possible.

***

### saveAutoLikeData

> **saveAutoLikeData**: *typeof* [`saveAutoLikeDataInterface`](../../interface/functions/saveAutoLikeDataInterface.md)

Defined in: [src/types.ts:826](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L826)

🔒 Overwrites the auto-like data.

***

### saveFeatures

> **saveFeatures**: *typeof* [`saveFeaturesInterface`](../../interface/functions/saveFeaturesInterface.md)

Defined in: [src/types.ts:806](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L806)

🔒 Overwrites the feature configuration with the provided one.

***

### setInnerHtml

> **setInnerHtml**: *typeof* [`setInnerHtml`](../../utils/dom/functions/setInnerHtml.md)

Defined in: [src/types.ts:740](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L740)

Sets the innerHTML property of the provided element to a sanitized version of the provided HTML string.

***

### setLocale

> **setLocale**: *typeof* [`setLocaleInterface`](../../interface/functions/setLocaleInterface.md)

Defined in: [src/types.ts:786](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L786)

🔒 Sets the locale for all new translations.

***

### setPerformance

> **setPerformance**: *typeof* [`setPerformanceInterface`](../../interface/functions/setPerformanceInterface.md)

Defined in: [src/types.ts:711](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L711)

🔒 Sets or overwrites the performance info object. It's included in the performance report that can be downloaded by the user, so the plugin can be debugged and benchmarked better.

***

### showIconToast

> **showIconToast**: *typeof* [`showIconToast`](../../components/toast/functions/showIconToast.md)

Defined in: [src/types.ts:842](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L842)

Shows a toast with the provided text and an icon.

***

### showPrompt

> **showPrompt**: *typeof* [`showPromptInterface`](../../interface/functions/showPromptInterface.md)

Defined in: [src/types.ts:844](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L844)

Shows a styled confirm() or alert() dialog with the provided message.

***

### showToast

> **showToast**: *typeof* [`showToast`](../../components/toast/functions/showToast.md)

Defined in: [src/types.ts:840](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L840)

Shows a toast with the provided text.

***

### t

> **t**: *typeof* [`t`](../../utils/translations/functions/t.md)

Defined in: [src/types.ts:794](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L794)

Returns the translation for the provided translation key and currently set locale (check the files in the folder `assets/translations`).

***

### tl

> **tl**: *typeof* [`tl`](../../utils/translations/functions/tl.md)

Defined in: [src/types.ts:798](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L798)

Returns the translation for the provided translation key and provided locale (check the files in the folder `assets/translations`).

***

### tlp

> **tlp**: *typeof* [`tlp`](../../utils/translations/functions/tlp.md)

Defined in: [src/types.ts:800](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L800)

Returns the translation for the provided translation key, including pluralization identifier and provided locale (check the files in the folder `assets/translations`).

***

### tp

> **tp**: *typeof* [`tp`](../../utils/translations/functions/tp.md)

Defined in: [src/types.ts:796](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L796)

Returns the translation for the provided translation key, including pluralization identifier and set locale (check the files in the folder `assets/translations`).

***

### waitVideoElementReady

> **waitVideoElementReady**: *typeof* [`waitVideoElementReady`](../../utils/dom/functions/waitVideoElementReady.md)

Defined in: [src/types.ts:760](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L760)

Resolves the returned promise when the video element is queryable in the DOM.
