[**@sv443/betterytm**](../../../README.md)

***

[@sv443/betterytm](../../../modules.md) / [src/types](../README.md) / PluginInfo

# Type Alias: PluginInfo

> **PluginInfo** = `object`

Defined in: [src/types.ts:576](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L576)

Minimal object that describes a plugin - this is all info the other installed plugins can see.

## Properties

### name

> **name**: `string`

Defined in: [src/types.ts:578](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L578)

Name of the plugin

***

### namespace

> **namespace**: `string`

Defined in: [src/types.ts:584](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L584)

Adding the namespace and the name property makes the unique identifier for a plugin.  
If one exists with the same name and namespace as this plugin, it may be overwritten at registration.  
I recommend to set this value to a URL pointing to your homepage, or the author's username.

***

### version

> **version**: `string`

Defined in: [src/types.ts:586](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L586)

Version of the plugin as a semver-compliant string.
