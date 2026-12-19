[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/core/interfaceEvents](../README.md) / emitInterface

# Function: emitInterface()

> **emitInterface**\<`TEvt`, `TDetail`\>(`type`, ...`detail`): `void`

Defined in: [src/core/interfaceEvents.ts:123](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/core/interfaceEvents.ts#L123)

Emits an event on the BYTM interface

## Type Parameters

### TEvt

`TEvt` *extends* keyof [`InterfaceEvents`](../type-aliases/InterfaceEvents.md)

### TDetail

`TDetail` *extends* `string` \| `void` \| [`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md) \| \{ `locale`: `"de-DE"` \| `"en-US"` \| `"en-GB"` \| `"es-ES"` \| `"fr-FR"` \| `"hi-IN"` \| `"ja-JP"` \| `"pt-BR"` \| `"tr-TR"` \| `"zh-CN"`; `pluginId?`: `string`; \} \| (`pluginDef`) => `Promise`\<[`PluginRegisterResult`](../../../types/type-aliases/PluginRegisterResult.md)\> \| (`pluginDef`) => `Promise`\<[`PluginRegisterResult`](../../../types/type-aliases/PluginRegisterResult.md)\> \| \{ `artists`: `string`; `title`: `string`; `type`: `"current"` \| `"queue"`; `url`: `string`; \} \| \{ `entry`: [`LyricsCacheEntry`](../../../types/type-aliases/LyricsCacheEntry.md); `type`: `"best"` \| `"penalized"`; \} \| \{ `album`: `string`; `artist`: `string`; `entry`: [`ArtCacheEntry`](../../../features/layout/type-aliases/ArtCacheEntry.md); \} \| `undefined`

## Parameters

### type

`TEvt` | `"bytm:siteEvent:broadcast"` | `"bytm:siteEvent:broadcast:dataStoreUpdate"` | `"bytm:siteEvent:broadcast:reloadTabs"` | `"bytm:siteEvent:broadcast:pluginsUpdated"` | `"bytm:siteEvent:broadcast:discoverSessions"` | `"bytm:siteEvent:broadcast:discoverSessionsReply"` | `"bytm:siteEvent:broadcast:custom"` | `"bytm:siteEvent:configChanged"` | `"bytm:siteEvent:configHeaderSelected"` | `"bytm:siteEvent:configOptionChanged"` | `"bytm:siteEvent:rebuildCfgMenu"` | `"bytm:siteEvent:cfgMenuMounted"` | `"bytm:siteEvent:recreateCfgMenu"` | `"bytm:siteEvent:cfgMenuClosed"` | `"bytm:siteEvent:welcomeMenuClosed"` | `"bytm:siteEvent:hotkeyInputActive"` | `"bytm:siteEvent:staticDataInitialized"` | `"bytm:siteEvent:queueChanged"` | `"bytm:siteEvent:autoplayQueueChanged"` | `"bytm:siteEvent:songTitleChanged"` | `"bytm:siteEvent:watchIdChanged"` | `"bytm:siteEvent:pathChanged"` | `"bytm:siteEvent:fullscreenToggled"` | `"bytm:siteEvent:updateVolumeSliderLabel"` | `"bytm:siteEvent:autoLikeChannelsUpdated"` | `"bytm:siteEvent:voteLabelsAdded"`

### detail

...`TDetail` *extends* `undefined` ? \[`undefined`?\] : \[`TDetail`\]

## Returns

`void`
