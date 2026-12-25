[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/xhr](../README.md) / fetchITunesAlbumInfo

# Function: fetchITunesAlbumInfo()

> **fetchITunesAlbumInfo**(`artist`, `album`): `Promise`\<`object`[]\>

Defined in: [src/utils/xhr.ts:158](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/xhr.ts#L158)

Fetches all album info objects from the Apple Music / iTunes API endpoint at `https://itunes.apple.com/search?country=us&limit=5&entity=album&term=$ARTIST%20$SONG`  
Never throws, just returns an empty array on failure.

## Parameters

### artist

`string`

### album

`string`

## Returns

`Promise`\<`object`[]\>
