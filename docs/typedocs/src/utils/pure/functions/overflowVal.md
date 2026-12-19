[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/pure](../README.md) / overflowVal

# Function: overflowVal()

Makes the `value` over- & underflow so it is always in a certain range

## Call Signature

> **overflowVal**(`value`, `min`, `max`): `number`

Defined in: [src/utils/pure.ts:79](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/pure.ts#L79)

Makes the [`value`](#overflowval) over- & underflow so it is always between [`min`](#overflowval) and [`max`](#overflowval), if it's outside the range

### Parameters

#### value

`number`

#### min

`number`

#### max

`number`

### Returns

`number`

## Call Signature

> **overflowVal**(`value`, `max`): `number`

Defined in: [src/utils/pure.ts:81](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/pure.ts#L81)

Makes the [`value`](#overflowval-1) over- & underflow so it is always between `0` and [`max`](#overflowval-1), if it's outside the range

### Parameters

#### value

`number`

#### max

`number`

### Returns

`number`
