[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/data](../README.md) / getDefaultStaticData

# Function: getDefaultStaticData()

> **getDefaultStaticData**(): `object`

Defined in: [src/utils/data.ts:102](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/data.ts#L102)

Returns the bundled static data JSON. Mainly used for synchronous access when the latest data isn't required.

## Returns

`object`

### alerts

> **alerts**: `never`[] = `[]`

### domains

> **domains**: `object`[]

### formatVersion

> **formatVersion**: `number` = `0`

### selectors

> **selectors**: `object`

#### selectors.autoLike

> **autoLike**: `object`

#### selectors.autoLike.channelName\_global

> **channelName\_global**: `object`

#### selectors.autoLike.channelName\_global.ytm

> **ytm**: `string` = `".ytmusic-immersive-header-renderer > h1 > yt-formatted-string"`

#### selectors.autoLike.channelNameFallback\_global

> **channelNameFallback\_global**: `object`

#### selectors.autoLike.channelNameFallback\_global.ytm

> **ytm**: `string` = `"ytmusic-immersive-header-renderer .content-container yt-formatted-string[role=\"heading\"]"`

#### selectors.autoLike.titleContainer

> **titleContainer**: `object`

#### selectors.autoLike.titleContainer.yt

> **yt**: `string` = `"ytd-channel-name #container, yt-dynamic-text-view-model.page-header-view-model-wiz__page-header-title, yt-page-header-view-model yt-dynamic-text-view-model, .ytPageHeaderViewModelHeadlineInfo > yt-dynamic-text-view-model"`

#### selectors.autoLike.titleContainer.ytm

> **ytm**: `string` = `"ytd-channel-name #container, yt-dynamic-text-view-model.page-header-view-model-wiz__page-header-title, ytmusic-immersive-header-renderer .ytmusic-immersive-header-renderer yt-formatted-string.title"`

#### selectors.autoLike.titleContainerButtonsContainer

> **titleContainerButtonsContainer**: `object`

#### selectors.autoLike.titleContainerButtonsContainer.yt

> **yt**: `string` = `"#inner-header-container #buttons, yt-flexible-actions-view-model"`

#### selectors.autoLike.titleContainerButtonsContainerLastButton

> **titleContainerButtonsContainerLastButton**: `object`

#### selectors.autoLike.titleContainerButtonsContainerLastButton.ytm

> **ytm**: `string` = `"ytmusic-subscribe-button-renderer"`

#### selectors.autoLike.titleContainerButtonsContainerShareButton

> **titleContainerButtonsContainerShareButton**: `object`

#### selectors.autoLike.titleContainerButtonsContainerShareButton.ytm

> **ytm**: `string` = `"ytmusic-menu-renderer #top-level-buttons yt-button-renderer:last-of-type"`

#### selectors.autoLike.titleContainerChannelName

> **titleContainerChannelName**: `object`

#### selectors.autoLike.titleContainerChannelName.yt

> **yt**: `string` = `"yt-formatted-string, h1 > .yt-core-attributed-string, h1 > .ytAttributedStringHost, h1 > span"`

#### selectors.autoLike.titleContainerChannelName.ytm

> **ytm**: `string` = `"yt-formatted-string, span.yt-core-attributed-string"`

#### selectors.autoLike.titleContainerChannelNameAlternate

> **titleContainerChannelNameAlternate**: `object`

#### selectors.autoLike.titleContainerChannelNameAlternate.ytm

> **ytm**: `string` = `"ytmusic-visual-header-renderer .content-container h2 yt-formatted-string"`

#### selectors.autoLike.titleContainerOtherButtons\_sub\_ytAppHeader

> **titleContainerOtherButtons\_sub\_ytAppHeader**: `object`

#### selectors.autoLike.titleContainerOtherButtons\_sub\_ytAppHeader.yt

> **yt**: `string` = `"#channel-header-container #other-buttons, yt-flexible-actions-view-model .yt-flexible-actions-view-model-wiz__action, yt-flexible-actions-view-model .ytFlexibleActionsViewModelAction"`

#### selectors.generic

> **generic**: `object`

#### selectors.generic.app

> **app**: `object`

#### selectors.generic.app.yt

> **yt**: `string` = `"ytd-app"`

#### selectors.generic.app.ytm

> **ytm**: `string` = `"ytmusic-app"`

#### selectors.generic.appHeader

> **appHeader**: `object`

#### selectors.generic.appHeader.ytm

> **ytm**: `string` = `"ytmusic-header-renderer"`

#### selectors.generic.browseResponseHeader\_sub\_browseResponse

> **browseResponseHeader\_sub\_browseResponse**: `object`

#### selectors.generic.browseResponseHeader\_sub\_browseResponse.ytm

> **ytm**: `string` = `"ytmusic-browse-response #header.ytmusic-browse-response"`

#### selectors.generic.navBar

> **navBar**: `object`

#### selectors.generic.navBar.yt

> **yt**: `string` = `"#masthead-container"`

#### selectors.generic.navBar.ytm

> **ytm**: `string` = `"ytmusic-nav-bar"`

#### selectors.generic.pageHeaderContainer\_sub\_ytAppHeader

> **pageHeaderContainer\_sub\_ytAppHeader**: `object`

#### selectors.generic.pageHeaderContainer\_sub\_ytAppHeader.yt

> **yt**: `string` = `"#channel-header-container, #page-header, #page-header-container"`

#### selectors.generic.player

> **player**: `object`

#### selectors.generic.player.ytm

> **ytm**: `string` = `"ytmusic-player#player"`

#### selectors.generic.playerMedia

> **playerMedia**: `object`

#### selectors.generic.playerMedia.ytm

> **ytm**: `string` = `"ytmusic-player #song-media-window"`

#### selectors.generic.playlistPopup\_sub\_popupContainer

> **playlistPopup\_sub\_popupContainer**: `object`

#### selectors.generic.playlistPopup\_sub\_popupContainer.yt

> **yt**: `string` = `"tp-yt-iron-dropdown[prevent-autonav=true]"`

#### selectors.generic.playlistPopup\_sub\_popupContainer.ytm

> **ytm**: `string` = `"tp-yt-paper-dialog"`

#### selectors.generic.playlistPopupMainContainer\_sub\_popupContainer

> **playlistPopupMainContainer\_sub\_popupContainer**: `object`

#### selectors.generic.playlistPopupMainContainer\_sub\_popupContainer.yt

> **yt**: `string` = `"yt-contextual-sheet-layout > .ytContextualSheetLayoutContentContainer"`

#### selectors.generic.playlistPopupMainContainer\_sub\_popupContainer.ytm

> **ytm**: `string` = `"#playlists, #contents"`

#### selectors.generic.video

> **video**: `object`

#### selectors.generic.video.yt

> **yt**: `string` = `"ytd-player #shorts-player video, ytd-player #movie_player video"`

#### selectors.generic.video.ytm

> **ytm**: `string` = `"ytmusic-player video"`

#### selectors.integration

> **integration**: `object`

#### selectors.integration.themeSongPlayerBarControls

> **themeSongPlayerBarControls**: `object`

#### selectors.integration.themeSongPlayerBarControls.ytm

> **ytm**: `string` = `"#ts-panel-container"`

#### selectors.layout

> **layout**: `object`

#### selectors.layout.genericSongListItemPlayButton\_sub\_listItem

> **genericSongListItemPlayButton\_sub\_listItem**: `object`

#### selectors.layout.genericSongListItemPlayButton\_sub\_listItem.ytm

> **ytm**: `string` = `"ytmusic-play-button-renderer"`

#### selectors.layout.genericSongListItems

> **genericSongListItems**: `object`

#### selectors.layout.genericSongListItems.ytm

> **ytm**: `string` = `"ytmusic-responsive-list-item-renderer, .card-content-container"`

#### selectors.layout.listItem\_genericShelves

> **listItem\_genericShelves**: `object`

#### selectors.layout.listItem\_genericShelves.ytm

> **ytm**: `string` = `"#contents.ytmusic-section-list-renderer ytmusic-shelf-renderer ytmusic-responsive-list-item-renderer"`

#### selectors.layout.listItem\_homePage

> **listItem\_homePage**: `object`

#### selectors.layout.listItem\_homePage.ytm

> **ytm**: `string` = `"#contents.ytmusic-section-list-renderer ytmusic-carousel-shelf-renderer ytmusic-responsive-list-item-renderer"`

#### selectors.layout.listItem\_playlists

> **listItem\_playlists**: `object`

#### selectors.layout.listItem\_playlists.ytm

> **ytm**: `string` = `"#contents.ytmusic-section-list-renderer ytmusic-playlist-shelf-renderer ytmusic-responsive-list-item-renderer"`

#### selectors.layout.listItem\_watchPageRelated

> **listItem\_watchPageRelated**: `object`

#### selectors.layout.listItem\_watchPageRelated.ytm

> **ytm**: `string` = `"ytmusic-tab-renderer[page-type=\"MUSIC_PAGE_TYPE_TRACK_RELATED\"] ytmusic-responsive-list-item-renderer"`

#### selectors.layout.listItemLeftItems\_sub\_listItem

> **listItemLeftItems\_sub\_listItem**: `object`

#### selectors.layout.listItemLeftItems\_sub\_listItem.ytm

> **ytm**: `string` = `".left-items"`

#### selectors.layout.listItemTitle\_sub\_listItem

> **listItemTitle\_sub\_listItem**: `object`

#### selectors.layout.listItemTitle\_sub\_listItem.ytm

> **ytm**: `string` = `".title-column .title a"`

#### selectors.layout.miniSidebarContainer

> **miniSidebarContainer**: `object`

#### selectors.layout.miniSidebarContainer.ytm

> **ytm**: `string` = `"#mini-guide ytmusic-guide-renderer ytmusic-guide-section-renderer #items ytmusic-guide-entry-renderer"`

#### selectors.layout.navBarLogoContent

> **navBarLogoContent**: `object`

#### selectors.layout.navBarLogoContent.ytm

> **ytm**: `string` = `"ytmusic-logo a"`

#### selectors.layout.navBarLogoPath

> **navBarLogoPath**: `object`

#### selectors.layout.navBarLogoPath.ytm

> **ytm**: `string` = `"svg > g > path"`

#### selectors.layout.navbarSettingsButton

> **navbarSettingsButton**: `object`

#### selectors.layout.navbarSettingsButton.ytm

> **ytm**: `string` = `"ytmusic-nav-bar ytmusic-settings-button button"`

#### selectors.layout.playerBarSubtitleAnchors\_sub\_playerBarInfo

> **playerBarSubtitleAnchors\_sub\_playerBarInfo**: `object`

#### selectors.layout.playerBarSubtitleAnchors\_sub\_playerBarInfo.ytm

> **ytm**: `string` = `".subtitle > yt-formatted-string a, .subtitle > yt-formatted-string span"`

#### selectors.layout.playerBarSubtitleContainer

> **playerBarSubtitleContainer**: `object`

#### selectors.layout.playerBarSubtitleContainer.ytm

> **ytm**: `string` = `".content-info-wrapper .subtitle yt-formatted-string"`

#### selectors.layout.popupListItemContainer\_sub\_popupContainer

> **popupListItemContainer\_sub\_popupContainer**: `object`

#### selectors.layout.popupListItemContainer\_sub\_popupContainer.yt

> **yt**: `string` = `"yt-sheet-view-model .ytContextualSheetLayoutContentContainer yt-list-view-model"`

#### selectors.layout.popupListItemContainer\_sub\_popupContainer.ytm

> **ytm**: `string` = `"ytmusic-add-to-playlist-renderer #playlists"`

#### selectors.layout.popupListItemsAll\_sub\_popupContainer

> **popupListItemsAll\_sub\_popupContainer**: `object`

#### selectors.layout.popupListItemsAll\_sub\_popupContainer.yt

> **yt**: `string` = `"yt-list-view-model > toggleable-list-item-view-model"`

#### selectors.layout.popupListItemsAll\_sub\_popupContainer.ytm

> **ytm**: `string` = `"ytmusic-responsive-list-item-renderer, ytmusic-playlist-add-to-option-renderer"`

#### selectors.layout.queueHeaderButtons\_sub\_sidePanel

> **queueHeaderButtons\_sub\_sidePanel**: `object`

#### selectors.layout.queueHeaderButtons\_sub\_sidePanel.ytm

> **ytm**: `string` = `"ytmusic-tab-renderer ytmusic-queue-header-renderer #buttons"`

#### selectors.layout.queueHeaderRenderer\_sub\_sidePanel

> **queueHeaderRenderer\_sub\_sidePanel**: `object`

#### selectors.layout.queueHeaderRenderer\_sub\_sidePanel.ytm

> **ytm**: `string` = `"ytmusic-queue-header-renderer"`

#### selectors.layout.sharePanel

> **sharePanel**: `object`

#### selectors.layout.sharePanel.yt

> **yt**: `string` = `"yt-unified-share-panel-renderer"`

#### selectors.layout.sharePanel.ytm

> **ytm**: `string` = `"tp-yt-paper-dialog ytmusic-unified-share-panel-renderer"`

#### selectors.layout.sharePanelInput\_sub\_sharePanel

> **sharePanelInput\_sub\_sharePanel**: `string` = `"input#share-url"`

#### selectors.layout.sidebarItemRenderers\_sub\_sidebar

> **sidebarItemRenderers\_sub\_sidebar**: `object`

#### selectors.layout.sidebarItemRenderers\_sub\_sidebar.ytm

> **ytm**: `string` = `"#contentContainer #guide-content #items ytmusic-guide-entry-renderer"`

#### selectors.layout.sidebarItems\_sub\_sidebar

> **sidebarItems\_sub\_sidebar**: `object`

#### selectors.layout.sidebarItems\_sub\_sidebar.ytm

> **ytm**: `string` = `"ytmusic-guide-entry-renderer tp-yt-paper-item"`

#### selectors.observer

> **observer**: `object`

#### selectors.observer.browseResponse

> **browseResponse**: `object`

#### selectors.observer.browseResponse.ytm

> **ytm**: `string` = `"ytmusic-browse-response"`

#### selectors.observer.bytmDialogContainer

> **bytmDialogContainer**: `string` = `"#bytm-dialog-container"`

#### selectors.observer.mainPanel

> **mainPanel**: `object`

#### selectors.observer.mainPanel.ytm

> **ytm**: `string` = `"ytmusic-player-page #main-panel"`

#### selectors.observer.navBar

> **navBar**: `object`

#### selectors.observer.navBar.ytm

> **ytm**: `string` = `"ytmusic-nav-bar"`

#### selectors.observer.playerBar

> **playerBar**: `object`

#### selectors.observer.playerBar.ytm

> **ytm**: `string` = `"ytmusic-app-layout ytmusic-player-bar.ytmusic-app"`

#### selectors.observer.playerBarInfo

> **playerBarInfo**: `object`

#### selectors.observer.playerBarInfo.ytm

> **ytm**: `string` = `"ytmusic-app-layout ytmusic-player-bar.ytmusic-app .middle-controls .content-info-wrapper"`

#### selectors.observer.playerBarMiddleButtons

> **playerBarMiddleButtons**: `object`

#### selectors.observer.playerBarMiddleButtons.ytm

> **ytm**: `string` = `".middle-controls .middle-controls-buttons"`

#### selectors.observer.playerBarRightControls

> **playerBarRightControls**: `object`

#### selectors.observer.playerBarRightControls.ytm

> **ytm**: `string` = `"#right-controls"`

#### selectors.observer.popupContainer

> **popupContainer**: `object`

#### selectors.observer.popupContainer.ytm

> **ytm**: `string` = `"ytmusic-app ytmusic-popup-container"`

#### selectors.observer.searchPage

> **searchPage**: `object`

#### selectors.observer.searchPage.ytm

> **ytm**: `string` = `"ytmusic-search-page"`

#### selectors.observer.sideBar

> **sideBar**: `object`

#### selectors.observer.sideBar.ytm

> **ytm**: `string` = `"ytmusic-app-layout tp-yt-app-drawer"`

#### selectors.observer.sidePanel

> **sidePanel**: `object`

#### selectors.observer.sidePanel.ytm

> **ytm**: `string` = `"#side-panel"`

#### selectors.observer.ytAppHeader

> **ytAppHeader**: `object`

#### selectors.observer.ytAppHeader.yt

> **yt**: `string` = `"#header ytd-app-header, #header ytd-tabbed-page-header"`

#### selectors.observer.ytdBrowse

> **ytdBrowse**: `object`

#### selectors.observer.ytdBrowse.yt

> **yt**: `string` = `"ytd-app ytd-page-manager ytd-browse:not([hidden])"`

#### selectors.observer.ytGuide

> **ytGuide**: `object`

#### selectors.observer.ytGuide.yt

> **yt**: `string` = `"#content tp-yt-app-drawer#guide #guide-inner-content"`

#### selectors.observer.ytMasthead

> **ytMasthead**: `object`

#### selectors.observer.ytMasthead.yt

> **yt**: `string` = `"#content ytd-masthead#masthead"`

#### selectors.observer.ytPopupContainer

> **ytPopupContainer**: `object`

#### selectors.observer.ytPopupContainer.yt

> **yt**: `string` = `"ytd-app > ytd-popup-container"`

#### selectors.observer.ytWatchFlexy

> **ytWatchFlexy**: `object`

#### selectors.observer.ytWatchFlexy.yt

> **yt**: `string` = `"ytd-app ytd-watch-flexy"`

#### selectors.observer.ytWatchMetadata

> **ytWatchMetadata**: `object`

#### selectors.observer.ytWatchMetadata.yt

> **yt**: `string` = `"#columns #primary-inner ytd-watch-metadata"`

#### selectors.songLists

> **songLists**: `object`

#### selectors.songLists.all

> **all**: `object`

#### selectors.songLists.all.yt

> **yt**: `string` = `"yt-section-list-renderer #contents"`

#### selectors.songLists.all.ytm

> **ytm**: `string` = `"ytmusic-playlist-shelf-renderer #contents, ytmusic-section-list-renderer[main-page-type=\"MUSIC_PAGE_TYPE_ALBUM\"] ytmusic-shelf-renderer #contents, ytmusic-section-list-renderer[main-page-type=\"MUSIC_PAGE_TYPE_ARTIST\"] ytmusic-shelf-renderer #contents, ytmusic-section-list-renderer[main-page-type=\"MUSIC_PAGE_TYPE_PLAYLIST\"] ytmusic-shelf-renderer #contents ytmusic-section-list-renderer[page-type=\"MUSIC_PAGE_TYPE_ALBUM\"] ytmusic-shelf-renderer #contents, ytmusic-section-list-renderer[page-type=\"MUSIC_PAGE_TYPE_ARTIST\"] ytmusic-shelf-renderer #contents, ytmusic-section-list-renderer[page-type=\"MUSIC_PAGE_TYPE_PLAYLIST\"] ytmusic-shelf-renderer #contents"`

#### selectors.songLists.allCurrentQueueItems\_global

> **allCurrentQueueItems\_global**: `object`

#### selectors.songLists.allCurrentQueueItems\_global.ytm

> **ytm**: `string` = `"#contents.ytmusic-player-queue > ytmusic-player-queue-item"`

#### selectors.songLists.allCurrentQueueItemsSongInfo\_global

> **allCurrentQueueItemsSongInfo\_global**: `object`

#### selectors.songLists.allCurrentQueueItemsSongInfo\_global.ytm

> **ytm**: `string` = `".song-info, .flex-columns.ytmusic-responsive-list-item-renderer"`

#### selectors.songLists.allGenericListItems\_sub\_listContainer

> **allGenericListItems\_sub\_listContainer**: `object`

#### selectors.songLists.allGenericListItems\_sub\_listContainer.yt

> **yt**: `string` = `"div"`

#### selectors.songLists.allGenericListItems\_sub\_listContainer.ytm

> **ytm**: `string` = `"ytmusic-responsive-list-item-renderer, ytmusic-playlist-add-to-option-renderer"`

#### selectors.songLists.autoplayQueueContainer

> **autoplayQueueContainer**: `object`

#### selectors.songLists.autoplayQueueContainer.ytm

> **ytm**: `string` = `"ytmusic-player-queue #automix-contents"`

#### selectors.songLists.currentQueueContainer

> **currentQueueContainer**: `object`

#### selectors.songLists.currentQueueContainer.ytm

> **ytm**: `string` = `"ytmusic-player-queue #contents"`

#### selectors.songLists.currentQueueSongAndArtistNames

> **currentQueueSongAndArtistNames**: `object`

#### selectors.songLists.currentQueueSongAndArtistNames.ytm

> **ytm**: `string` = `"yt-formatted-string"`

#### selectors.songLists.genericListArtistName

> **genericListArtistName**: `object`

#### selectors.songLists.genericListArtistName.ytm

> **ytm**: `string` = `".secondary-flex-columns yt-formatted-string:first-child a, .secondary-flex-columns yt-formatted-string[title]"`

#### selectors.songLists.genericListSongName

> **genericListSongName**: `object`

#### selectors.songLists.genericListSongName.ytm

> **ytm**: `string` = `".title-column yt-formatted-string a"`

#### selectors.songLists.playlistPageArtistName

> **playlistPageArtistName**: `object`

#### selectors.songLists.playlistPageArtistName.ytm

> **ytm**: `string` = `"ytmusic-detail-header-renderer .metadata .subtitle-container yt-formatted-string a"`

#### selectors.songLists.playlistPageArtistNameAlternate

> **playlistPageArtistNameAlternate**: `object`

#### selectors.songLists.playlistPageArtistNameAlternate.ytm

> **ytm**: `string` = `"ytmusic-responsive-header-renderer .strapline a.yt-formatted-string[href]"`

#### selectors.songLists.queueItem

> **queueItem**: `object`

#### selectors.songLists.queueItem.ytm

> **ytm**: `string` = `"ytmusic-player-queue-item"`

#### selectors.songLists.queueItemDotsBtn

> **queueItemDotsBtn**: `object`

#### selectors.songLists.queueItemDotsBtn.ytm

> **ytm**: `string` = `"ytmusic-menu-renderer yt-button-shape[id=\"button-shape\"] button"`

#### selectors.songLists.queueItemPopoverContainer

> **queueItemPopoverContainer**: `object`

#### selectors.songLists.queueItemPopoverContainer.ytm

> **ytm**: `string` = `"ytmusic-app ytmusic-popup-container tp-yt-iron-dropdown"`

#### selectors.songLists.queueItemPopoverRemoveFromListBtn

> **queueItemPopoverRemoveFromListBtn**: `object`

#### selectors.songLists.queueItemPopoverRemoveFromListBtn.ytm

> **ytm**: `string` = `"tp-yt-paper-listbox ytmusic-menu-service-item-renderer:nth-of-type(3)"`

#### selectors.songLists.queueItemPopoverRemoveFromListBtnOptional

> **queueItemPopoverRemoveFromListBtnOptional**: `object`

#### selectors.songLists.queueItemPopoverRemoveFromListBtnOptional.ytm

> **ytm**: `string` = `"tp-yt-paper-listbox ytmusic-menu-service-item-renderer:nth-of-type(4)"`

#### selectors.songLists.queueItemThumbnailImg

> **queueItemThumbnailImg**: `object`

#### selectors.songLists.queueItemThumbnailImg.ytm

> **ytm**: `string` = `"yt-img-shadow img"`

#### selectors.songLists.queueMultiSelect

> **queueMultiSelect**: `object`

#### selectors.songLists.queueMultiSelect.ytm

> **ytm**: `string` = `"ytmusic-dialog[dialog-type=\"multiSelectMenuBar\"]"`

#### selectors.songLists.searchPage

> **searchPage**: `object`

#### selectors.songLists.searchPage.ytm

> **ytm**: `string` = `"ytmusic-shelf-renderer #contents, ytmusic-card-shelf-renderer .card-container"`

#### selectors.volume

> **volume**: `object`

#### selectors.volume.volSlider\_sub\_playerBarRightControls

> **volSlider\_sub\_playerBarRightControls**: `object`

#### selectors.volume.volSlider\_sub\_playerBarRightControls.ytm

> **ytm**: `string` = `"tp-yt-paper-slider#volume-slider"`

#### selectors.volume.volSliderContainer\_sub\_playerBarRightControls

> **volSliderContainer\_sub\_playerBarRightControls**: `object`

#### selectors.volume.volSliderContainer\_sub\_playerBarRightControls.ytm

> **ytm**: `string` = `".bytm-vol-slider-cont"`

#### selectors.volume.volSliderExpanded\_sub\_playerBarRightControls

> **volSliderExpanded\_sub\_playerBarRightControls**: `object`

#### selectors.volume.volSliderExpanded\_sub\_playerBarRightControls.ytm

> **ytm**: `string` = `"ytmusic-player-expanding-menu tp-yt-paper-slider#expand-volume-slider"`

#### selectors.volume.volSliderExpandedContainer\_sub\_playerBarRightControls

> **volSliderExpandedContainer\_sub\_playerBarRightControls**: `object`

#### selectors.volume.volSliderExpandedContainer\_sub\_playerBarRightControls.ytm

> **ytm**: `string` = `"ytmusic-player-expanding-menu .bytm-vol-slider-cont"`

#### selectors.watchPage

> **watchPage**: `object`

#### selectors.watchPage.channelName

> **channelName**: `object`

#### selectors.watchPage.channelName.yt

> **yt**: `string` = `"/* regular: */ #owner ytd-channel-name yt-formatted-string a, /* collab vids: */ #owner ytd-video-owner-renderer yt-attributed-string a"`

#### selectors.watchPage.channelName.ytm

> **ytm**: `string` = `"ytmusic-player-bar .content-info-wrapper .subtitle a.yt-formatted-string[href]"`

#### selectors.watchPage.dislikeBtn

> **dislikeBtn**: `object`

#### selectors.watchPage.dislikeBtn.ytm

> **ytm**: `string` = `"ytmusic-like-button-renderer #button-shape-dislike"`

#### selectors.watchPage.dislikeBtnAlternate

> **dislikeBtnAlternate**: `object`

#### selectors.watchPage.dislikeBtnAlternate.yt

> **yt**: `string` = `"dislike-button-view-model button"`

#### selectors.watchPage.dislikeBtnAlternate.ytm

> **ytm**: `string` = `"#button-shape-dislike button"`

#### selectors.watchPage.dislikeBtnShape\_sub\_votesRenderer

> **dislikeBtnShape\_sub\_votesRenderer**: `object`

#### selectors.watchPage.dislikeBtnShape\_sub\_votesRenderer.ytm

> **ytm**: `string` = `"#button-shape-dislike"`

#### selectors.watchPage.dislikeBtnShorts

> **dislikeBtnShorts**: `object`

#### selectors.watchPage.dislikeBtnShorts.yt

> **yt**: `string` = `".ryd-synthetic-shorts-dislike button, dislike-button-view-model"`

#### selectors.watchPage.likeBtn

> **likeBtn**: `object`

#### selectors.watchPage.likeBtn.yt

> **yt**: `string` = `"#actions ytd-menu-renderer like-button-view-model button"`

#### selectors.watchPage.likeBtn.ytm

> **ytm**: `string` = `"ytmusic-like-button-renderer #button-shape-like"`

#### selectors.watchPage.likeBtnAlternate

> **likeBtnAlternate**: `object`

#### selectors.watchPage.likeBtnAlternate.yt

> **yt**: `string` = `"like-button-view-model button"`

#### selectors.watchPage.likeBtnAlternate.ytm

> **ytm**: `string` = `"#button-shape-like button"`

#### selectors.watchPage.likeBtnRenderer

> **likeBtnRenderer**: `object`

#### selectors.watchPage.likeBtnRenderer.ytm

> **ytm**: `string` = `"ytmusic-like-button-renderer#like-button-renderer"`

#### selectors.watchPage.likeBtnShape\_sub\_votesRenderer

> **likeBtnShape\_sub\_votesRenderer**: `object`

#### selectors.watchPage.likeBtnShape\_sub\_votesRenderer.ytm

> **ytm**: `string` = `"#button-shape-like"`

#### selectors.watchPage.likeBtnShorts

> **likeBtnShorts**: `object`

#### selectors.watchPage.likeBtnShorts.yt

> **yt**: `string` = `"like-button-view-model button"`

#### selectors.watchPage.progressBar

> **progressBar**: `object`

#### selectors.watchPage.progressBar.yt

> **yt**: `string` = `".ytp-chrome-bottom div.ytp-progress-bar[role=\"slider\"]"`

#### selectors.watchPage.progressBar.ytm

> **ytm**: `string` = `"tp-yt-paper-slider#progress-bar tp-yt-paper-progress#sliderBar"`

#### selectors.watchPage.songImg

> **songImg**: `object`

#### selectors.watchPage.songImg.ytm

> **ytm**: `string` = `"ytmusic-player #song-image"`

#### selectors.watchPage.videoPlayer

> **videoPlayer**: `object`

#### selectors.watchPage.videoPlayer.yt

> **yt**: `string` = `"#movie_player"`

#### selectors.watchPage.votesRenderer

> **votesRenderer**: `object`

#### selectors.watchPage.votesRenderer.yt

> **yt**: `string` = `"ytd-watch-metadata segmented-like-dislike-button-view-model"`

#### selectors.watchPage.votesRenderer.ytm

> **ytm**: `string` = `".middle-controls-buttons ytmusic-like-button-renderer"`

#### selectors.watchPage.votesRendererShorts

> **votesRendererShorts**: `object`

#### selectors.watchPage.votesRendererShorts.yt

> **yt**: `string` = `"reel-action-bar-view-model"`

### strings

> **strings**: `object`

#### strings.ytm\_platform\_logo\_svg\_url

> **ytm\_platform\_logo\_svg\_url**: `string` = `"https://music.youtube.com/img/on_platform_logo_dark.svg"`
