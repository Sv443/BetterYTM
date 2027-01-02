[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/plugins/store](../README.md) / emitOnPlugins

# Function: emitOnPlugins()

> **emitOnPlugins**\<`TEvtKey`\>(`event`, `predicate?`, ...`data`): `void`

Defined in: [src/plugins/store.ts:21](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/plugins/store.ts#L21)

Emits an event on all plugins that match the predicate (all plugins by default)

## Type Parameters

### TEvtKey

`TEvtKey` *extends* keyof InterfaceEvents \| `"bytm:siteEvent:broadcast"` \| `"bytm:siteEvent:broadcast:dataStoreUpdate"` \| `"bytm:siteEvent:broadcast:reloadTabs"` \| `"bytm:siteEvent:broadcast:pluginsUpdated"` \| `"bytm:siteEvent:broadcast:discoverSessions"` \| `"bytm:siteEvent:broadcast:discoverSessionsReply"` \| `"bytm:siteEvent:broadcast:custom"` \| `"bytm:siteEvent:configChanged"` \| `"bytm:siteEvent:configHeaderSelected"` \| `"bytm:siteEvent:configOptionChanged"` \| `"bytm:siteEvent:rebuildCfgMenu"` \| `"bytm:siteEvent:cfgMenuMounted"` \| `"bytm:siteEvent:recreateCfgMenu"` \| `"bytm:siteEvent:cfgMenuClosed"` \| `"bytm:siteEvent:welcomeMenuClosed"` \| `"bytm:siteEvent:hotkeyInputActive"` \| `"bytm:siteEvent:staticDataInitialized"` \| `"bytm:siteEvent:queueChanged"` \| `"bytm:siteEvent:autoplayQueueChanged"` \| `"bytm:siteEvent:songTitleChanged"` \| `"bytm:siteEvent:watchIdChanged"` \| `"bytm:siteEvent:pathChanged"` \| `"bytm:siteEvent:fullscreenToggled"` \| `"bytm:siteEvent:updateVolumeSliderLabel"` \| `"bytm:siteEvent:autoLikeChannelsUpdated"` \| `"bytm:siteEvent:voteLabelsAdded"` \| `"pluginRegistered"` \| `"pluginUnregistered"`

## Parameters

### event

`TEvtKey`

### predicate?

`boolean` | (`def`) => `boolean`

### data

...`Parameters`\<[`PluginEventMap`](../../../types/type-aliases/PluginEventMap.md)\[`TEvtKey`\]\>

## Returns

`void`
