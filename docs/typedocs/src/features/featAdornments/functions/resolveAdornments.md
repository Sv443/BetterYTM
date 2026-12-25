[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/features/featAdornments](../README.md) / resolveAdornments

# Function: resolveAdornments()

> **resolveAdornments**(`ftInfo`, `featKey`): `Promise`\<`string`[]\>

Defined in: [src/features/featAdornments.ts:72](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/features/featAdornments.ts#L72)

Resolves the adornments property from a featInfo entry and returns an array of HTML strings.  
Also adds conditional adornments like the "new feature" adornment.

## Parameters

### ftInfo

[`FeatureInfo`](../../../types/type-aliases/FeatureInfo.md)

### featKey

keyof [`FeatureConfig`](../../../types/interfaces/FeatureConfig.md)

## Returns

`Promise`\<`string`[]\>
