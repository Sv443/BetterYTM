[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/components/toggleInput](../README.md) / ToggleInputProps

# Type Alias: ToggleInputProps

> **ToggleInputProps** = `object`

Defined in: [src/components/toggleInput.ts:6](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/components/toggleInput.ts#L6)

## Properties

### id?

> `optional` **id**: `string`

Defined in: [src/components/toggleInput.ts:12](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/components/toggleInput.ts#L12)

Should be unique across toggle inputs. If unspecified, a random ID is generated.

***

### initialValue?

> `optional` **initialValue**: `boolean`

Defined in: [src/components/toggleInput.ts:10](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/components/toggleInput.ts#L10)

Initial value of the toggle - defaults to false

***

### labelPos?

> `optional` **labelPos**: `"off"` \| `"left"` \| `"right"`

Defined in: [src/components/toggleInput.ts:14](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/components/toggleInput.ts#L14)

Toggle label off or change position of the label relative to the toggle

***

### onChange()

> **onChange**: (`value`) => `void`

Defined in: [src/components/toggleInput.ts:8](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/components/toggleInput.ts#L8)

Callback function that is called when the toggle is changed

#### Parameters

##### value

`boolean`

#### Returns

`void`
