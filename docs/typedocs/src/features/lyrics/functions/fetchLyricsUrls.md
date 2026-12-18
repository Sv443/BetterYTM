[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/features/lyrics](../README.md) / fetchLyricsUrls

# Function: fetchLyricsUrls()

> **fetchLyricsUrls**(`artist`, `song`): `Promise`\<`Omit`\<[`LyricsCacheEntry`](../../../types/type-aliases/LyricsCacheEntry.md), `"added"` \| `"viewed"`\>[] \| `undefined`\>

Defined in: [src/features/lyrics.ts:184](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/features/lyrics.ts#L184)

Fetches the 5 best matching lyrics URLs from geniURL using a combo exact-ish and fuzzy search  
**the passed parameters need to be sanitized first!**

## Parameters

### artist

`string`

### song

`string`

## Returns

`Promise`\<`Omit`\<[`LyricsCacheEntry`](../../../types/type-aliases/LyricsCacheEntry.md), `"added"` \| `"viewed"`\>[] \| `undefined`\>
