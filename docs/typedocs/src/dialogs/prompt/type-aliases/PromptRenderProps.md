[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/dialogs/prompt](../README.md) / PromptRenderProps

# Type Alias: PromptRenderProps

> **PromptRenderProps** = [`BaseRenderProps`](BaseRenderProps.md) & `ConfirmBtnProps` & `object`

Defined in: [src/dialogs/prompt.ts:34](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/dialogs/prompt.ts#L34)

Props for rendering a `prompt()`-like dialog - see [`()`](../functions/showPrompt.md)

## Type Declaration

### defaultValue?

> `optional` **defaultValue**: `StringGen`

Initial value of the text input field - defaults to an empty string if not provided

### textarea?

> `optional` **textarea**: `boolean`

Whether to render the text input as a textarea - defaults to false (single line input)

### type

> **type**: `"prompt"`
