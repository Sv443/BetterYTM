[**@sv443/betterytm**](../../../README.md)

***

[@sv443/betterytm](../../../modules.md) / [src/types](../README.md) / PluginRegisterResult

# Type Alias: PluginRegisterResult

> **PluginRegisterResult** = `object`

Defined in: [src/types.ts:561](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L561)

Result of a plugin registration.

## Properties

### events

> **events**: `NanoEmitter`\<[`PluginEventMap`](PluginEventMap.md)\>

Defined in: [src/types.ts:565](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L565)

NanoEmitter instance for plugin events - see [`PluginEventMap`](PluginEventMap.md) for a list of events.

***

### info

> **info**: [`PluginInfo`](PluginInfo.md)

Defined in: [src/types.ts:563](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L563)

Public info about the registered plugin.

***

### permissions

> **permissions**: `object`

Defined in: [src/types.ts:569](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L569)

Permissions granted to the plugin - this is a bitwise OR of [`PluginIntent`](../enumerations/PluginIntent.md) values under the `int` prop, or an array of them under the `array` prop.

#### array

> **array**: [`PluginIntent`](../enumerations/PluginIntent.md)[]

#### int

> **int**: `number`

***

### token

> **token**: `string`

Defined in: [src/types.ts:567](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L567)

Authentication token for the plugin to use in certain restricted function calls.
