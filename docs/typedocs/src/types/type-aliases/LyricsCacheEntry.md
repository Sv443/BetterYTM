[**@sv443/betterytm**](../../../README.md)

***

[@sv443/betterytm](../../../modules.md) / [src/types](../README.md) / LyricsCacheEntry

# Type Alias: LyricsCacheEntry

> **LyricsCacheEntry** = `object`

Defined in: [src/types.ts:78](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L78)

An entry in the lyrics cache.

## Properties

### added

> **added**: `number`

Defined in: [src/types.ts:88](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L88)

UNIX timestamp of when this entry was added.

***

### artist

> **artist**: `string`

Defined in: [src/types.ts:80](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L80)

Sanitized artist name.

***

### path

> **path**: `string`

Defined in: [src/types.ts:84](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L84)

genius.com URL path, starting with a slash, e.g. `/Adele-Hello-Lyrics`.

***

### song

> **song**: `string`

Defined in: [src/types.ts:82](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L82)

Sanitized song name.

***

### viewed

> **viewed**: `number`

Defined in: [src/types.ts:86](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L86)

UNIX timestamp of when this entry was last fetched.
