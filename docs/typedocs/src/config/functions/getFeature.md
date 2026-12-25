[**@sv443/betterytm**](../../../README.md)

***

[@sv443/betterytm](../../../modules.md) / [src/config](../README.md) / getFeature

# Function: getFeature()

> **getFeature**\<`TKey`\>(`key`, `defaultVal?`): [`FeatureConfig`](../../types/interfaces/FeatureConfig.md)\[`TKey`\]

Defined in: [src/config.ts:47](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/config.ts#L47)

Returns the value of the feature with the given key from the in-memory cache, as a copy

## Type Parameters

### TKey

`TKey` *extends* keyof [`FeatureConfig`](../../types/interfaces/FeatureConfig.md)

## Parameters

### key

`"_"` | `TKey`

### defaultVal?

[`FeatureConfig`](../../types/interfaces/FeatureConfig.md)\[`TKey`\]

## Returns

[`FeatureConfig`](../../types/interfaces/FeatureConfig.md)\[`TKey`\]
