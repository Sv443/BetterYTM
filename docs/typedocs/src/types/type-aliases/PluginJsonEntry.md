[**@sv443/betterytm**](../../../README.md)

***

[@sv443/betterytm](../../../modules.md) / [src/types](../README.md) / PluginJsonEntry

# Type Alias: PluginJsonEntry

> **PluginJsonEntry** = `object`

Defined in: [src/types.ts:680](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L680)

An entry in the file `assets/plugins.json`

## Properties

### author

> **author**: `object`

Defined in: [src/types.ts:686](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L686)

Plugin author information.

#### name

> **name**: `string`

Name of the main author.

#### url?

> `optional` **url**: `string`

URL to the main author's source control or social media page.

***

### description

> **description**: [`Translatable`](Translatable.md)

Defined in: [src/types.ts:684](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L684)

Description of the plugin, in at least the `en-US` locale.

***

### links

> **links**: `object`

Defined in: [src/types.ts:693](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L693)

Other links.

#### install

> **install**: `string`

Direct installation link for the latest version of the plugin.

#### source

> **source**: `string`

Link to the plugin's source code.

***

### name

> **name**: [`Translatable`](Translatable.md)

Defined in: [src/types.ts:682](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L682)

Name of the plugin, in at least the `en-US` locale.
