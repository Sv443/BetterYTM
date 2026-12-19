[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/misc](../README.md) / resourceAsString

# Function: resourceAsString()

> **resourceAsString**(`resourceKey`, `options?`): `Promise`\<`string` \| `null`\>

Defined in: [src/utils/misc.ts:325](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/misc.ts#L325)

Returns the content behind the passed resource identifier as a string, for example to be assigned to an element's innerHTML property.  
Caches the resulting string if the resource key starts with any item in `cachedResourcePrefixes`

## Parameters

### resourceKey

`"_"` | [`ResourceKey`](../../../types/type-aliases/ResourceKey.md)

### options?

[`ResourceAsStringOptions`](../type-aliases/ResourceAsStringOptions.md)

## Returns

`Promise`\<`string` \| `null`\>
