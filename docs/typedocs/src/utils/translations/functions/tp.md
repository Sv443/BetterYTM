[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/translations](../README.md) / tp

# Function: tp()

> **tp**(`key`, `num`, ...`args`): `string`

Defined in: [src/utils/translations.ts:164](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/translations.ts#L164)

Returns the translated string for the given [`key`](#tp) with an added pluralization identifier based on the passed [`num`](#tp)  
Also inserts the passed positional [`args`](#tp) at the 1-indexed `%n` placeholders.  
Tries to fall back to the non-pluralized syntax if no translation was found.

## Parameters

### key

`TFuncKey`

### num

`number` | `unknown`[] | `NodeList`

### args

...[`TrArg`](../type-aliases/TrArg.md)[]

## Returns

`string`
