[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/features/featAdornments](../README.md) / adornments

# Variable: adornments

> `const` **adornments**: `object`

Defined in: [src/features/featAdornments.ts:18](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/features/featAdornments.ts#L18)

Decoration elements that can be added next to the label

## Type Declaration

### advanced()

> `readonly` **advanced**: () => `Promise`\<`string`\>

Indicates that the feature is only configurable in advanced mode.

#### Returns

`Promise`\<`string`\>

### alert()

> `readonly` **alert**: (`title`) => `Promise`\<`string`\>

Indicates that the feature is important and should be used with caution.

#### Parameters

##### title

`StringGen`

#### Returns

`Promise`\<`string`\>

### experimental()

> `readonly` **experimental**: () => `Promise`\<`string`\>

Indicates that the feature is experimental and may be unstable.

#### Returns

`Promise`\<`string`\>

### globe()

> `readonly` **globe**: () => `Promise`\<`string`\>

Indicates that the feature relates to language, as a language-independent way to find the translation option.

#### Returns

`Promise`\<`string`\>

### newFeature()

> `readonly` **newFeature**: () => `Promise`\<`string`\>

Don't use directly - gets added automatically for features with a `since` property matching the current version, and a session count below [`newFeatureAdornmentMaxSessionCount`](../../../constants/variables/newFeatureAdornmentMaxSessionCount.md) to indicate the feature was recently added.

#### Returns

`Promise`\<`string`\>

### privacy()

> `readonly` **privacy**: () => `Promise`\<`string`\>

Indicates a feature is privacy-sensitive as it may expose personally identifiable information about the user.

#### Returns

`Promise`\<`string`\>

### reload()

> `readonly` **reload**: () => `Promise`\<`string`\>

Indicates that changing this feature requires a page reload to take effect.

#### Returns

`Promise`\<`string`\>

### ytmOnly()

> `readonly` **ytmOnly**: () => `Promise`\<`string`\>

Indicates that the feature only works on YT Music.

#### Returns

`Promise`\<`string`\>
