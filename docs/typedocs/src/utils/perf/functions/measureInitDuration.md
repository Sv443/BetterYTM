[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/perf](../README.md) / measureInitDuration

# Function: measureInitDuration()

> **measureInitDuration**(`name`): () => `void`

Defined in: [src/utils/perf.ts:48](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/perf.ts#L48)

Starts a timer for measuring the duration of a specific phase of the initialization process.  
Returns a function that, when called, will stop the timer and save the duration in the `initTimings` object under the specified name.

## Parameters

### name

`LooseUnion`\<`"locale"` \| `"localeFallback"` \| `"configMenuFocusContentButtonEnabled"` \| `"versionCheck"` \| `"checkVersionNow"` \| `"logLevel"` \| `"logEvents"` \| `"logHttp"` \| `"toastDuration"` \| `"showToastOnGenericError"` \| `"initTimeout"` \| `"defaultObserverDebounce"` \| `"verboseObservers"` \| `"globalAlertMode"` \| `"useGMaddElement"` \| `"openWelcomeMenu"` \| `"resetConfig"` \| `"resetEverything"` \| `"advancedMode"` \| `"watermarkEnabled"` \| `"removeShareTrackingParam"` \| `"removeShareTrackingParamSites"` \| `"fixSpacing"` \| `"truncatePlayerBarSubtitles"` \| `"thumbnailOverlayEnabled"` \| `"thumbnailOverlayBehavior"` \| `"thumbnailOverlayToggleBtnShown"` \| `"thumbnailOverlayITunesImgRes"` \| `"thumbnailOverlayAlbumArtCacheTTL"` \| `"thumbnailOverlayAlbumArtCacheMaxSize"` \| `"thumbnailOverlayShowIndicator"` \| `"thumbnailOverlayIndicatorOpacity"` \| `"thumbnailOverlayPreferredSource"` \| `"hideCursorOnIdle"` \| `"hideCursorOnIdleDelay"` \| `"hidePlayerBarOnIdleInFullscreen"` \| `"fixHdrIssues"` \| `"showVotes"` \| `"swapLikeDislikeButtons"` \| `"numbersFormat"` \| `"watchPageFullSize"` \| `"searchablePlaylistPopupsEnabled"` \| `"searchableSongListsEnabled"` \| `"lyricsQueueButton"` \| `"deleteFromQueueButton"` \| `"listButtonsPlacement"` \| `"listButtonsStyle"` \| `"scrollToActiveSongBtn"` \| `"clearQueueBtn"` \| `"aboveQueueBtnsSticky"` \| `"aboveQueueHeaderStyle"` \| `"songListTrackNumbersEnabled"` \| `"songListTrackNumbersDomains"` \| `"songListTrackNumbers"` \| `"geniusLyrics"` \| `"errorOnLyricsNotFound"` \| `"geniUrlBase"` \| `"geniUrlToken"` \| `"lyricsCacheMaxSize"` \| `"lyricsCacheTTL"` \| `"clearLyricsCache"` \| `"volumeSliderExponential"` \| `"volumeSliderExponentialLabelType"` \| `"volumeSliderLabel"` \| `"volumeSliderLabelStyle"` \| `"volumeSliderSize"` \| `"volumeSliderStep"` \| `"volumeSliderScrollStep"` \| `"volumeSharedBetweenTabs"` \| `"setInitialTabVolume"` \| `"initialTabVolumeLevel"` \| `"disableBeforeUnloadPopup"` \| `"autoCloseToasts"` \| `"closeToastsTimeout"` \| `"rememberSongTime"` \| `"rememberSongTimeSites"` \| `"rememberSongTimeDuration"` \| `"rememberSongTimeReduction"` \| `"rememberSongTimeMinPlayTime"` \| `"autoScrollToActiveSongEnabled"` \| `"autoScrollToActiveSongMode"` \| `"yesImStillThere"` \| `"autoLikeChannels"` \| `"autoLikeChannelToggleBtn"` \| `"autoLikeTimeout"` \| `"autoLikeShowToast"` \| `"autoLikeOpenMgmtDialog"` \| `"arrowKeySupport"` \| `"arrowKeySkipBy"` \| `"arrowKeyVolumeStep"` \| `"frameSkip"` \| `"frameSkipWhilePlaying"` \| `"frameSkipAmount"` \| `"anchorImprovements"` \| `"numKeysSkipToTime"` \| `"numKeysSkipToTimeDoublePress"` \| `"numKeysSkipToTimeDoublePressBuffer"` \| `"switchBetweenSites"` \| `"switchSitesHotkey"` \| `"switchSitesNewTabHotkey"` \| `"likeDislikeHotkeys"` \| `"likeDislikeHotkeysToggle"` \| `"likeHotkey"` \| `"dislikeHotkey"` \| `"currentLyricsHotkeyEnabled"` \| `"currentLyricsHotkey"` \| `"lyricsSearchPromptHotkeyEnabled"` \| `"lyricsSearchPromptHotkey"` \| `"skipToRemTimeHotkeyEnabled"` \| `"skipToRemTimeHotkey"` \| `"focusSearchBarHotkeyEnabled"` \| `"focusSearchBarHotkey"` \| `"clearSearchBarHotkeyEnabled"` \| `"clearSearchBarHotkey"` \| `"rebindNextAndPrevious"` \| `"nextHotkey"` \| `"previousHotkey"` \| `"rebindPlayPause"` \| `"playPauseHotkey"` \| `"disableDarkReaderSites"` \| `"sponsorBlockIntegration"` \| `"themeSongIntegration"` \| `"themeSongLightness"` \| `"themeSongVisualizerOpacity"` \| `"themeSongVisualizerHotkeyEnabled"` \| `"themeSongVisualizerHotkey"` \| `"removeThumbnailRatingBar"` \| `"openPluginList"` \| `"openPluginDiscoverySite"`\>

## Returns

> (): `void`

### Returns

`void`
