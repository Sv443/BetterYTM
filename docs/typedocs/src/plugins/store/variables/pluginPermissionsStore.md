[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/plugins/store](../README.md) / pluginPermissionsStore

# Variable: pluginPermissionsStore

> `const` **pluginPermissionsStore**: `DataStore`\<`PluginPermissionsStoreData`, `true`\>

Defined in: [src/plugins/store.ts:47](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/plugins/store.ts#L47)

Stores information about plugins that have been registered and have had their intents granted (thus turning them into permissions).  
Maps a plugin key (see [`()`](../functions/getPluginKey.md)) to a tuple of granted permissions (index 0), at the point in time where the plugin requested the given intents (index 1).  
At init time, should the plugin register itself with an intent bitset that doesn't match the requested intents (tuple index 1), the plugin permission dialog should be shown again, since permissions need to be re-granted or reconfigured.
