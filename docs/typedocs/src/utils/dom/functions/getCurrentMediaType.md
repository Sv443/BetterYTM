[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/dom](../README.md) / getCurrentMediaType

# Function: getCurrentMediaType()

> **getCurrentMediaType**(): `"video"` \| `"song"`

Defined in: [src/utils/dom.ts:298](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/dom.ts#L298)

Returns an identifier for the currently playing media type on YTM ("song" or "video").  
Only works on YTM and will throw if [`waitVideoElementReady`](waitVideoElementReady.md) hasn't been awaited yet.  
On YT, it will always return "video".

## Returns

`"video"` \| `"song"`
