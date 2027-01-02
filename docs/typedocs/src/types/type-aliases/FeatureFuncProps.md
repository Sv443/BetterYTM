[**@sv443/betterytm**](../../../README.md)

***

[@sv443/betterytm](../../../modules.md) / [src/types](../README.md) / FeatureFuncProps

# Type Alias: FeatureFuncProps

> **FeatureFuncProps** = `object`

Defined in: [src/types.ts:990](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L990)

Additional properties for "input-bearing" features (any except `button`), regardless of their type.

## Properties

### change()?

> `optional` **change**: (`newVal`, `initialVal`) => `void`

Defined in: [src/types.ts:1010](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1010)

Called whenever the feature's value was changed.  
This is useful for features that need special active treatment to react to config changes instead of passively reading the config on demand.

#### Parameters

##### newVal

[`FeatureConfigValue`](FeatureConfigValue.md)

The new value of the feature after the change. May sometimes be the same as `initialVal`, when the user changes the value back and forth.

##### initialVal

[`FeatureConfigValue`](FeatureConfigValue.md)

The value of the feature when the feature configuration was *first loaded*. Effectively only updates when the session is reloaded.

#### Returns

`void`

***

### reloadMenuPrompt?

> `optional` **reloadMenuPrompt**: `boolean`

Defined in: [src/types.ts:1003](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L1003)

Whether the user should be prompted to remount the menu after the feature's value was changed.  
Useful for features that influence something inside the config menu at render time.  
  
This option alone does not require a `reload` adornment, it should only be added when `reloadRequired` is also set to true.

***

### reloadRequired?

> `optional` **reloadRequired**: `boolean`

Defined in: [src/types.ts:996](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L996)

Whether changing the feature requires a page reload to take effect.  
Prompts the user to reload the page when changing the feature value in the config menu.
- ⚠️ When setting this to true, also make sure to add the `reload` adornment to the `adornments` property.
