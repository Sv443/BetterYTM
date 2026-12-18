[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/components/ripple](../README.md) / createRipple

# Function: createRipple()

Creates an element with a ripple effect on click.

## Param

If passed, this element will be modified to have the ripple effect. Otherwise, a new element will be created.

## Call Signature

> **createRipple**\<`TElem`\>(`rippleElement`, `properties?`): `TElem`

Defined in: [src/components/ripple.ts:19](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/components/ripple.ts#L19)

Creates an element with a ripple effect on click.

### Type Parameters

#### TElem

`TElem` *extends* `HTMLElement`

### Parameters

#### rippleElement

`TElem`

If passed, this element will be modified to have the ripple effect. Otherwise, a new element will be created.

#### properties?

`RippleProps`\<`TElem`\>

### Returns

`TElem`

The passed element or the newly created element with the ripple effect.

## Call Signature

> **createRipple**(`rippleElement?`, `properties?`): `HTMLDivElement`

Defined in: [src/components/ripple.ts:25](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/components/ripple.ts#L25)

Creates an element with a ripple effect on click.

### Parameters

#### rippleElement?

`undefined`

If passed, this element will be modified to have the ripple effect. Otherwise, a new element will be created.

#### properties?

`RippleProps`\<`HTMLDivElement`\>

### Returns

`HTMLDivElement`

The passed element or the newly created element with the ripple effect.
