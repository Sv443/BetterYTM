[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/dom](../README.md) / preventEvents

# Function: preventEvents()

> **preventEvents**\<`TContainer`, `TKey`\>(`events`, `container`, `predicate?`): `void`

Defined in: [src/utils/dom.ts:402](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/dom.ts#L402)

Prevents the given events' listeners from being called and bubbling, for the given container element.  
Use the optional predicate function to control whenever this happens.

## Type Parameters

### TContainer

`TContainer` *extends* `HTMLElement`

### TKey

`TKey` *extends* keyof `HTMLElementEventMap`

## Parameters

### events

`TKey` | `TKey`[]

### container

`TContainer`

### predicate?

(`e`) => `boolean`

## Returns

`void`
