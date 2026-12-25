[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/components/toast](../README.md) / showIconToast

# Function: showIconToast()

> **showIconToast**(`__namedParameters`): `Promise`\<`void` \| `HTMLDivElement`\>

Defined in: [src/components/toast.ts:74](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/components/toast.ts#L74)

Shows a toast message with an icon.

## Parameters

### \_\_namedParameters

[`IconToastProps`](../type-aliases/IconToastProps.md)

## Returns

`Promise`\<`void` \| `HTMLDivElement`\>

The toast element if it could be immediately shown, otherwise `void` (like when it was queued to be shown later)
