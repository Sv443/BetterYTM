[**@sv443/betterytm**](../../../README.md)

***

[@sv443/betterytm](../../../modules.md) / [src/interface](../README.md) / registerPluginInternal

# Function: registerPluginInternal()

> **registerPluginInternal**(`def`, `isDev?`): `Promise`\<[`PluginRegisterResult`](../../types/type-aliases/PluginRegisterResult.md)\>

Defined in: [src/interface.ts:214](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/interface.ts#L214)

Internal way to register a plugin instead of using [`()`](registerPlugin.md) - allows setting the [`isDev`](#registerplugininternal) flag.

## Parameters

### def

[`PluginDef`](../../types/type-aliases/PluginDef.md)

### isDev?

`boolean` = `false`

## Returns

`Promise`\<[`PluginRegisterResult`](../../types/type-aliases/PluginRegisterResult.md)\>
