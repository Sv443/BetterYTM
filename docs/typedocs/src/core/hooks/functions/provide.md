[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/core/hooks](../README.md) / provide

# Function: provide()

> **provide**\<`TKey`\>(`key`, `impl`): `void`

Defined in: [src/core/hooks.ts:31](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/core/hooks.ts#L31)

Registers an implementation for the given key. Called once per key, from "@/bindings.ts".

## Type Parameters

### TKey

`TKey` *extends* keyof [`LateBindings`](../type-aliases/LateBindings.md)

## Parameters

### key

`TKey`

### impl

[`LateBindings`](../type-aliases/LateBindings.md)\[`TKey`\]

## Returns

`void`
