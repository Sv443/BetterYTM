[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/resourceUrl](../README.md) / getResourceUrl

# Function: getResourceUrl()

> **getResourceUrl**(`name`): `Promise`\<`string`\>

Defined in: [src/utils/resourceUrl.ts:18](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/resourceUrl.ts#L18)

Returns the URL of a resource by its name, as defined in `assets/resources.json`, from the CDN the script was built for.  
Tries to fall back to a base64-encoded data: URI in GM resources if the CDN resource was not found.

## Parameters

### name

The name / key of the resource as defined in `assets/resources.json` - you can use `as "_"` to make TypeScript shut up if the name can not be typed as `ResourceKey`

`"_"` | [`ResourceKey`](../../../types/type-aliases/ResourceKey.md)

## Returns

`Promise`\<`string`\>
