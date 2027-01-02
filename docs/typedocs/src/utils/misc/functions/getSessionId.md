[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/misc](../README.md) / getSessionId

# Function: getSessionId()

> **getSessionId**(): `string` \| `null`

Defined in: [src/utils/misc.ts:23](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/misc.ts#L23)

Returns a pseudo-random ID unique to each session - returns null if sessionStorage is unavailable.  
Note: as duplicated tabs will receive the same sessionStorage, this ID is not guaranteed to be entirely unique.

## Returns

`string` \| `null`
