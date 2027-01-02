[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/features/lyricsCache](../README.md) / addLyricsCacheEntryBest

# Function: addLyricsCacheEntryBest()

> **addLyricsCacheEntryBest**(`artist`, `song`, `path`): `Promise`\<`void`\>

Defined in: [src/features/lyricsCache.ts:131](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/features/lyricsCache.ts#L131)

Adds the provided "best" (non-penalized) entry into the lyrics URL cache, synchronously to RAM and asynchronously to GM storage  
[`artist`](#addlyricscacheentrybest) and [`song`](#addlyricscacheentrybest) need to be sanitized first!

## Parameters

### artist

`string`

### song

`string`

### path

`string`

## Returns

`Promise`\<`void`\>
