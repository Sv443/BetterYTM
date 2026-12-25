[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/core/interfaceEvents](../README.md) / InterfaceEvents

# Type Alias: InterfaceEvents

> **InterfaceEvents** = `object`

Defined in: [src/core/interfaceEvents.ts:26](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/core/interfaceEvents.ts#L26)

All events that can be emitted on the BYTM interface and the data they provide

## Properties

### bytm:allReady

> **bytm:allReady**: `undefined`

Defined in: [src/core/interfaceEvents.ts:61](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/core/interfaceEvents.ts#L61)

Emitted when all features have been initialized or initialization has timed out.

***

### bytm:artworkCacheEntryAdded

> **bytm:artworkCacheEntryAdded**: `object`

Defined in: [src/core/interfaceEvents.ts:89](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/core/interfaceEvents.ts#L89)

Emitted when an entry is added to the artwork cache. Note: `entry.url` will be the *template URL* with a default resolution of 100x100. Use a simple string replacement to get any other resolution

#### album

> **album**: `string`

#### artist

> **artist**: `string`

#### entry

> **entry**: [`ArtCacheEntry`](../../../features/layout/type-aliases/ArtCacheEntry.md)

***

### bytm:configReady

> **bytm:configReady**: `undefined`

Defined in: [src/core/interfaceEvents.ts:31](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/core/interfaceEvents.ts#L31)

Emitted as soon as the feature config has finished loading and can be accessed via `unsafeWindow.BYTM.getFeatures(token)`

***

### bytm:dataStoreSerializerLoaded

> **bytm:dataStoreSerializerLoaded**: `undefined`

Defined in: [src/core/interfaceEvents.ts:92](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/core/interfaceEvents.ts#L92)

Emitted when the full DataStoreSerializer instance (containing crucial as well as cache and misc. volatile data) was initialized and all the stores' data was loaded.

***

### bytm:dialogClosed

> **bytm:dialogClosed**: [`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md) \| `undefined`

Defined in: [src/core/interfaceEvents.ts:78](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/core/interfaceEvents.ts#L78)

Emitted when a dialog was closed - returns the dialog's instance (or undefined in the case of the config menu)

***

### bytm:dialogClosed:id

> **bytm:dialogClosed:id**: [`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md) \| `undefined`

Defined in: [src/core/interfaceEvents.ts:80](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/core/interfaceEvents.ts#L80)

Emitted when the dialog with the specified ID was closed - returns the dialog's instance (or undefined in the case of the config menu) - in TS, use `"bytm:dialogClosed:myIdWhatever" as "bytm:dialogClosed:id"` to make the error go away

***

### bytm:dialogOpened

> **bytm:dialogOpened**: [`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md) \| `undefined`

Defined in: [src/core/interfaceEvents.ts:74](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/core/interfaceEvents.ts#L74)

Emitted when a dialog was opened - returns the dialog's instance (or undefined in the case of the config menu)

***

### bytm:dialogOpened:id

> **bytm:dialogOpened:id**: [`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md) \| `undefined`

Defined in: [src/core/interfaceEvents.ts:76](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/core/interfaceEvents.ts#L76)

Emitted when the dialog with the specified ID was opened - returns the dialog's instance (or undefined in the case of the config menu) - in TS, use `"bytm:dialogOpened:myIdWhatever" as "bytm:dialogOpened:id"` to make the error go away

***

### bytm:fatalError

> **bytm:fatalError**: `string`

Defined in: [src/core/interfaceEvents.ts:71](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/core/interfaceEvents.ts#L71)

Emitted when a fatal error occurs and the script can't continue to run.  
Returns a short error description that's not really meant to be displayed to the user (console is fine).  
But may be helpful in plugin development if the plugin causes an internal error.

***

### bytm:featureInitialized

> **bytm:featureInitialized**: `string`

Defined in: [src/core/interfaceEvents.ts:53](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/core/interfaceEvents.ts#L53)

Emitted when a feature has been initialized. The data is the feature's key as seen in `onDomLoad()` of `src/index.ts`

***

### bytm:featureInitialized:id

> **bytm:featureInitialized:id**: `void`

Defined in: [src/core/interfaceEvents.ts:55](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/core/interfaceEvents.ts#L55)

Emitted when the feature with the specified key has been initialized - in TS, use `"bytm:featureInitialized:myFeatureKey" as "bytm:featureInitialized:id"` to make the error go away

***

### bytm:featureInitStarted

> **bytm:featureInitStarted**: `undefined`

Defined in: [src/core/interfaceEvents.ts:51](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/core/interfaceEvents.ts#L51)

Emitted when the feature initialization has started.  
This is the last event that is emitted before the `bytm:ready` event.  
As soon as this is emitted, you cannot register any more plugins.

***

### bytm:lyricsCacheCleared

> **bytm:lyricsCacheCleared**: `undefined`

Defined in: [src/core/interfaceEvents.ts:85](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/core/interfaceEvents.ts#L85)

Emitted when the lyrics cache has been cleared

***

### bytm:lyricsCacheEntryAdded

> **bytm:lyricsCacheEntryAdded**: `object`

Defined in: [src/core/interfaceEvents.ts:87](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/core/interfaceEvents.ts#L87)

Emitted when an entry is added to the lyrics cache - "penalized" entries get removed from cache faster because they were less related in lyrics lookups, opposite to the "best" entries

#### entry

> **entry**: [`LyricsCacheEntry`](../../../types/type-aliases/LyricsCacheEntry.md)

#### type

> **type**: `"best"` \| `"penalized"`

***

### bytm:lyricsCacheReady

> **bytm:lyricsCacheReady**: `undefined`

Defined in: [src/core/interfaceEvents.ts:33](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/core/interfaceEvents.ts#L33)

Emitted when the lyrics cache has been loaded

***

### bytm:lyricsLoaded

> **bytm:lyricsLoaded**: `object`

Defined in: [src/core/interfaceEvents.ts:83](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/core/interfaceEvents.ts#L83)

Emitted whenever the lyrics URL for a song is loaded

#### artists

> **artists**: `string`

#### title

> **title**: `string`

#### type

> **type**: `"current"` \| `"queue"`

#### url

> **url**: `string`

***

### bytm:observersReady

> **bytm:observersReady**: `undefined`

Defined in: [src/core/interfaceEvents.ts:44](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/core/interfaceEvents.ts#L44)

Emitted whenever the SelectorObserver instances have been initialized and can be used to listen for DOM changes and wait for elements to be available.  
Use `unsafeWindow.BYTM.addObserverListener(name, selector, opts)` to add custom listener functions to the observers (see contributing guide).

***

### bytm:preInitPlugin()

> **bytm:preInitPlugin**: (`pluginDef`) => `Promise`\<[`PluginRegisterResult`](../../../types/type-aliases/PluginRegisterResult.md)\>

Defined in: [src/core/interfaceEvents.ts:37](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/core/interfaceEvents.ts#L37)

When this is emitted, plugins may register themselves at a much earlier stage, before things like the feature config are even loaded

#### Parameters

##### pluginDef

[`PluginDef`](../../../types/type-aliases/PluginDef.md)

#### Returns

`Promise`\<[`PluginRegisterResult`](../../../types/type-aliases/PluginRegisterResult.md)\>

***

### bytm:ready

> **bytm:ready**: `undefined`

Defined in: [src/core/interfaceEvents.ts:59](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/core/interfaceEvents.ts#L59)

Emitted when BYTM has finished general initialization.

***

### bytm:registerPlugin()

> **bytm:registerPlugin**: (`pluginDef`) => `Promise`\<[`PluginRegisterResult`](../../../types/type-aliases/PluginRegisterResult.md)\>

Defined in: [src/core/interfaceEvents.ts:39](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/core/interfaceEvents.ts#L39)

When this is emitted, this is your call to register your plugin using the function passed as the sole argument

#### Parameters

##### pluginDef

[`PluginDef`](../../../types/type-aliases/PluginDef.md)

#### Returns

`Promise`\<[`PluginRegisterResult`](../../../types/type-aliases/PluginRegisterResult.md)\>

***

### bytm:setLocale

> **bytm:setLocale**: `object`

Defined in: [src/core/interfaceEvents.ts:35](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/core/interfaceEvents.ts#L35)

Emitted whenever the locale is changed - if a plugin changed the locale, the plugin ID is provided as well

#### locale

> **locale**: [`TrLocale`](../../../utils/translations/type-aliases/TrLocale.md)

#### pluginId?

> `optional` **pluginId**: `string`
