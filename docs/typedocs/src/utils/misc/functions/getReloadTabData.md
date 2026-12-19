[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/misc](../README.md) / getReloadTabData

# Function: getReloadTabData()

> **getReloadTabData**(`sessionId?`, `deleteAfterRead?`): `Promise`\<\{ `sessionId`: `string` \| `null`; `time`: `number` \| `null`; `timestamp`: `number`; `volume`: `number` \| `null`; \} \| `null`\>

Defined in: [src/utils/misc.ts:154](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/misc.ts#L154)

Returns the "reload tab" data for the current session, or null if there is no data for the current session or sessionStorage is unavailable.

## Parameters

### sessionId?

`string` | `null`

### deleteAfterRead?

`boolean` = `true`

## Returns

`Promise`\<\{ `sessionId`: `string` \| `null`; `time`: `number` \| `null`; `timestamp`: `number`; `volume`: `number` \| `null`; \} \| `null`\>
