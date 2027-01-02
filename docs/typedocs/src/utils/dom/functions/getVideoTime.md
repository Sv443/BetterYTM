[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/dom](../README.md) / getVideoTime

# Function: getVideoTime()

> **getVideoTime**(`precision?`): `Promise`\<`number` \| `null`\>

Defined in: [src/utils/dom.ts:36](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/dom.ts#L36)

Returns the current video time in seconds, with the given [`precision`](#getvideotime) (2 decimal digits by default).  
Rounds down if the precision is set to 0. The maximum average available precision on YTM is 6.  
Dispatches mouse movement events in case the video time can't be read from the video or progress bar elements (needs a prior user interaction to work).

## Parameters

### precision?

`number` = `2`

## Returns

`Promise`\<`number` \| `null`\>

Returns null if the video time is unavailable or no user interaction has happened prior to calling in case of the fallback behavior being used
