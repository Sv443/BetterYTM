[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/features/lyricsSanitize](../README.md) / sanitizeArtists

# Function: sanitizeArtists()

> **sanitizeArtists**(`artists`): `string`

Defined in: [src/features/lyricsSanitize.ts:29](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/features/lyricsSanitize.ts#L29)

Removes the secondary artists (if they exist) from the passed artists string.  
Intelligently splits at commas and bullet (•) characters, and removes everything after the first ampersand (&) or feat.

## Parameters

### artists

`string`

## Returns

`string`
