[**@sv443/betterytm**](../../../README.md)

***

[@sv443/betterytm](../../../modules.md) / [src/config](../README.md) / configSetFeatsWithTags

# Function: configSetFeatsWithTags()

> **configSetFeatsWithTags**(`tags`, `setFeatureValues`): `Promise`\<`ModifiedFeatureValues`\>

Defined in: [src/config.ts:103](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/config.ts#L103)

Sets all features in the config that match *all* the provided `tags` with the corresponding feature type value in the `setFeatureValues` object.  
Returns an object that maps modified feature keys to their new values.

## Parameters

### tags

[`FeatureTag`](../../types/type-aliases/FeatureTag.md)[]

### setFeatureValues

`SetFeatureValues`

## Returns

`Promise`\<`ModifiedFeatureValues`\>
