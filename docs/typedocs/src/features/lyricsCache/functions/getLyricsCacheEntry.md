[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/features/lyricsCache](../README.md) / getLyricsCacheEntry

# Function: getLyricsCacheEntry()

> **getLyricsCacheEntry**(`artist`, `song`, `refreshEntry?`): [`LyricsCacheEntry`](../../../types/type-aliases/LyricsCacheEntry.md) \| `undefined`

Defined in: [src/features/lyricsCache.ts:76](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/features/lyricsCache.ts#L76)

Returns the cache entry for the passed artist and song, or undefined if it doesn't exist yet  
[`artist`](#getlyricscacheentry) and [`song`](#getlyricscacheentry) need to be sanitized first!

## Parameters

### artist

`string`

### song

`string`

### refreshEntry?

`boolean` = `true`

If true, the timestamp of the entry will be set to the current time

## Returns

[`LyricsCacheEntry`](../../../types/type-aliases/LyricsCacheEntry.md) \| `undefined`
