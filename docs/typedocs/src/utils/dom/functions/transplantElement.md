[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/dom](../README.md) / transplantElement

# Function: transplantElement()

> **transplantElement**\<`TElem`\>(`element`, `target`, `position?`): `TElem`

Defined in: [src/utils/dom.ts:389](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/dom.ts#L389)

Moves the given [`element`](#transplantelement) to the [`target`](#transplantelement) element with the specified [`position`](#transplantelement) (after the target element, as a sibling by default).  
Doesn't mess with any attached event listeners or other properties of the element.

## Type Parameters

### TElem

`TElem` *extends* `Element` = `HTMLElement`

## Parameters

### element

`TElem`

### target

`Element`

### position?

`InsertPosition` = `"afterend"`

## Returns

`TElem`

Returns the moved element
