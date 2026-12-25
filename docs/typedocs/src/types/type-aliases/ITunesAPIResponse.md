[**@sv443/betterytm**](../../../README.md)

***

[@sv443/betterytm](../../../modules.md) / [src/types](../README.md) / ITunesAPIResponse

# Type Alias: ITunesAPIResponse

> **ITunesAPIResponse** = `object`

Defined in: [src/types.ts:130](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L130)

Response from the Apple Music / iTunes API endpoint at `https://itunes.apple.com/search?country=us&limit=5&entity=album&term=$ARTIST%20$SONG`

## Properties

### resultCount

> **resultCount**: `number`

Defined in: [src/types.ts:132](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L132)

Number of results in the results array

***

### results

> **results**: [`ITunesAlbumObj`](ITunesAlbumObj.md)[]

Defined in: [src/types.ts:134](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L134)

Array of album objects - see [`ITunesAlbumObj`](ITunesAlbumObj.md)
