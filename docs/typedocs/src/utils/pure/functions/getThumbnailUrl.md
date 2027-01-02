[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/pure](../README.md) / getThumbnailUrl

# Function: getThumbnailUrl()

Returns the thumbnail URL for a video with either a given quality identifier or index

## Call Signature

> **getThumbnailUrl**(`videoID`, `quality?`): `string`

Defined in: [src/utils/pure.ts:45](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/pure.ts#L45)

Returns the thumbnail URL for a video with the given video ID and quality (defaults to "hqdefault")

### Parameters

#### videoID

`string`

#### quality?

[`ThumbQuality`](../type-aliases/ThumbQuality.md)

### Returns

`string`

## Call Signature

> **getThumbnailUrl**(`videoID`, `index?`): `string`

Defined in: [src/utils/pure.ts:47](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/pure.ts#L47)

Returns the thumbnail URL for a video with the given video ID and index (0 is low quality thumbnail, 1-3 are low quality frames from the video)

### Parameters

#### videoID

`string`

#### index?

[`ThumbIndex`](../type-aliases/ThumbIndex.md)

### Returns

`string`
