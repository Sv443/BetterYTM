[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/components/toast](../README.md) / ToastProps

# Type Alias: ToastProps

> **ToastProps** = `object` & \{ `message`: `string`; `subtitle?`: `string`; \} \| \{ `element`: `HTMLElement`; `title`: `string`; \}

Defined in: [src/components/toast.ts:16](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/components/toast.ts#L16)

Properties for a toast

## Type Declaration

### duration?

> `optional` **duration**: `number`

Duration in milliseconds

### onClick()?

> `optional` **onClick**: (`evt?`) => `void`

Function to be called when the toast is clicked

#### Parameters

##### evt?

`MouseEvent`

#### Returns

`void`

### position?

> `optional` **position**: [`ToastPos`](ToastPos.md)

Position of the toast on the screen
