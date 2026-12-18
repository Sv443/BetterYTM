[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/dom](../README.md) / addStyleFromResource

# Function: addStyleFromResource()

> **addStyleFromResource**(`key`, `transform?`): `Promise`\<`boolean` \| `undefined`\>

Defined in: [src/utils/dom.ts:253](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/dom.ts#L253)

Adds a global style element with the contents fetched from the specified resource starting with `css-`  
The CSS can be transformed using the provided function before being added to the DOM.

## Parameters

### key

[`StyleResourceKey`](../../../types/type-aliases/StyleResourceKey.md)

### transform?

(`css`) => `Stringifiable`

## Returns

`Promise`\<`boolean` \| `undefined`\>
