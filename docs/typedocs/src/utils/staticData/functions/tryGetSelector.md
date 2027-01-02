[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/staticData](../README.md) / tryGetSelector

# Function: tryGetSelector()

> **tryGetSelector**\<`TSelectorGroup`\>(`group`, `id`): `string` \| `undefined`

Defined in: [src/utils/staticData.ts:110](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/staticData.ts#L110)

Same as [`()`](getSelector.md), but sets the `throws` parameter to false by default.

## Type Parameters

### TSelectorGroup

`TSelectorGroup` *extends* `"autoLike"` \| `"integration"` \| `"layout"` \| `"observer"` \| `"songLists"` \| `"volume"` \| `"generic"` \| `"watchPage"`

## Parameters

### group

`TSelectorGroup`

### id

keyof `object`\[`TSelectorGroup`\]

## Returns

`string` \| `undefined`
