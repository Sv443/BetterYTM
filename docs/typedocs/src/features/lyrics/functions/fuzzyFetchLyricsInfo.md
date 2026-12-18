[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/features/lyrics](../README.md) / fuzzyFetchLyricsInfo

# Function: fuzzyFetchLyricsInfo()

> **fuzzyFetchLyricsInfo**(`songName`, `artistNames?`): `void`

Defined in: [src/features/lyrics.ts:356](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/features/lyrics.ts#L356)

Tries to rearrange the passed song and artist items until a fitting lyrics URL is fetched.  
Can send quite a lot of requests, so use this sparingly and prefer not to use it in an automatic context!  
  
Example:  
`bruteForceLyricsInfo(["Song Name (Foo Remix)"], ["Artist Name", "Alternative Artist Name"])` would get split into `[["Song Name", "(Foo Remix)"], ["Artist Name", "Alternative Artist Name"]]` and combined in these ways (in priority order):
1. `Artist Name - Song Name (Foo Remix)`
2. `Alt.Artist Name - Song Name (Foo Remix)`
- if `songName` doesn't contain hyphen:
  1. `Artist Name - Song Name`
  2. `Alt.Artist Name - Song Name`
- if `songName` contains hyphen:
  1. `Song Name` (barely sanitized)

## Parameters

### songName

`string`

### artistNames?

`string` | \[`string`, `string`\]

## Returns

`void`
