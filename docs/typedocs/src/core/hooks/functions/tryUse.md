[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/core/hooks](../README.md) / tryUse

# Function: tryUse()

> **tryUse**\<`TKey`\>(`key`): [`LateBindings`](../type-aliases/LateBindings.md)\[`TKey`\] \| `undefined`

Defined in: [src/core/hooks.ts:38](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/core/hooks.ts#L38)

Best-effort access - returns undefined while the implementation isn't registered yet, so use it with `?.()`

## Type Parameters

### TKey

`TKey` *extends* keyof [`LateBindings`](../type-aliases/LateBindings.md)

## Parameters

### key

`TKey`

## Returns

[`LateBindings`](../type-aliases/LateBindings.md)\[`TKey`\] \| `undefined`
