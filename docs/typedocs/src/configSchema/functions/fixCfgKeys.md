[**@sv443/betterytm**](../../../README.md)

***

[@sv443/betterytm](../../../modules.md) / [src/configSchema](../README.md) / fixCfgKeys

# Function: fixCfgKeys()

> **fixCfgKeys**(`cfg`): [`FeatureConfig`](../../types/interfaces/FeatureConfig.md)

Defined in: [src/configSchema.ts:382](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/configSchema.ts#L382)

Fixes missing keys in the passed config object with their default values or removes extraneous keys and returns a copy of the fixed object.  
Doesn't traverse nested objects.  
Returns a copy of the originally passed object if nothing needs to be fixed.

## Parameters

### cfg

`Partial`\<[`FeatureConfig`](../../types/interfaces/FeatureConfig.md)\>

## Returns

[`FeatureConfig`](../../types/interfaces/FeatureConfig.md)
