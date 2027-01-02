[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/staticData](../README.md) / getSelector

# Function: getSelector()

> **getSelector**\<`TSelectorGroup`, `TThrows`\>(`group`, `id`, `throws?`): `TThrows` *extends* `true` ? `string` : `string` \| `undefined`

Defined in: [src/utils/staticData.ts:71](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/staticData.ts#L71)

Returns the selector with the given ID, resolved from the file at `assets/data.json` - see also [`StaticData`](../type-aliases/StaticData.md).

## Type Parameters

### TSelectorGroup

`TSelectorGroup` *extends* `"autoLike"` \| `"integration"` \| `"layout"` \| `"observer"` \| `"songLists"` \| `"volume"` \| `"generic"` \| `"watchPage"`

### TThrows

`TThrows` *extends* `boolean` \| `undefined` = `true`

## Parameters

### group

`TSelectorGroup`

### id

keyof `object`\[`TSelectorGroup`\]

### throws?

`TThrows`

## Returns

`TThrows` *extends* `true` ? `string` : `string` \| `undefined`

## Throws

By default, the function `throws` an error if the given selector doesn't exist, is invalid, or doesn't have a value for the current domain.
