[**@sv443/betterytm**](../../../README.md)

***

[@sv443/betterytm](../../../modules.md) / [src/interface](../README.md) / unregisterPlugins

# Function: unregisterPlugins()

> **unregisterPlugins**(`plugins`, `promptReload?`): `Promise`\<`void`\>

Defined in: [src/interface.ts:273](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/interface.ts#L273)

Unregisters 1 or multiple given plugins, if they are currently registered. If `promptReload` is set to true (which it is by default), the user is prompted for a page reload.

## Parameters

### plugins

[`PluginDefResolvable`](../../types/type-aliases/PluginDefResolvable.md) | [`PluginDefResolvable`](../../types/type-aliases/PluginDefResolvable.md)[]

### promptReload?

`boolean` = `true`

## Returns

`Promise`\<`void`\>
