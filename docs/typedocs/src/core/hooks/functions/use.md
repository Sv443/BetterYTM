[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/core/hooks](../README.md) / use

# Function: use()

> **use**\<`TKey`\>(`key`): [`LateBindings`](../type-aliases/LateBindings.md)\[`TKey`\]

Defined in: [src/core/hooks.ts:43](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/core/hooks.ts#L43)

Throwing access - only safe once the init phase that registers [`key`](#use) has run

## Type Parameters

### TKey

`TKey` *extends* keyof [`LateBindings`](../type-aliases/LateBindings.md)

## Parameters

### key

`TKey`

## Returns

[`LateBindings`](../type-aliases/LateBindings.md)\[`TKey`\]
