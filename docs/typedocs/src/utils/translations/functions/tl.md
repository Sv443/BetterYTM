[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/translations](../README.md) / tl

# Function: tl()

> **tl**(`locale`, `key`, ...`args`): `string`

Defined in: [src/utils/translations.ts:169](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/translations.ts#L169)

Returns the translated string for the given key in the specified locale, after optionally inserting positional arguments into 1-indexed `%n` placeholders.

## Parameters

### locale

`"de-DE"` | `"en-US"` | `"en-GB"` | `"es-ES"` | `"fr-FR"` | `"hi-IN"` | `"ja-JP"` | `"pt-BR"` | `"tr-TR"` | `"zh-CN"`

### key

`TFuncKey`

### args

...[`TrArg`](../type-aliases/TrArg.md)[]

## Returns

`string`
