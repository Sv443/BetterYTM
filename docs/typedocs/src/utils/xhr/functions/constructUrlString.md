[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/xhr](../README.md) / constructUrlString

# Function: constructUrlString()

> **constructUrlString**(`baseUrl`, `params`): `string`

Defined in: [src/utils/xhr.ts:17](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/xhr.ts#L17)

Constructs a URL from a base URL (which may already contain query parameters and/or a hash) and a record of query parameters.  
The query parameters already present in [`baseUrl`](#constructurlstring) are merged with [`params`](#constructurlstring), with [`params`](#constructurlstring) taking precedence on key conflicts.  
If a value is null, the parameter will be valueless. If a value is undefined, the parameter will be omitted.  
All values will be stringified using their `toString()` method and then URI-encoded.

## Parameters

### baseUrl

`string`

### params

`Record`\<`string`, `Stringifiable` \| `null`\>

## Returns

`string`

Returns a string instead of a URL object
