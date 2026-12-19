[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/xhr](../README.md) / fetchVideoVotes

# Function: fetchVideoVotes()

> **fetchVideoVotes**(`videoID`): `Promise`\<\{ `dislikes`: `number`; `id`: `string`; `likes`: `number`; `rating`: `number`; `timestamp`: `number`; \} \| `undefined`\>

Defined in: [src/utils/xhr.ts:106](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/xhr.ts#L106)

Fetches the votes object for a YouTube video from the [Return YouTube Dislike API.](https://returnyoutubedislike.com/docs)

## Parameters

### videoID

The video ID of the video

`string` | `null`

## Returns

`Promise`\<\{ `dislikes`: `number`; `id`: `string`; `likes`: `number`; `rating`: `number`; `timestamp`: `number`; \} \| `undefined`\>
