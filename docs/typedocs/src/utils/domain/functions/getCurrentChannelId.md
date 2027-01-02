[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/domain](../README.md) / getCurrentChannelId

# Function: getCurrentChannelId()

> **getCurrentChannelId**(): `string` \| `null`

Defined in: [src/utils/domain.ts:64](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/domain.ts#L64)

Returns the ID of the current channel in the format `@User` or `UC...` from URLs with the path `/@User`, `/@User/videos`, `/channel/UC...` or `/channel/UC.../videos`
First, tries to resolve it via `ytInitialPlayerResponse` on the domain `yt`, then tries to parse the URL (only works for channel pages on both YTM and YT).
Returns `null` if the current page is not a channel page or there was an error parsing the URL.

## Returns

`string` \| `null`
