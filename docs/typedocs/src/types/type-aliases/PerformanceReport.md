[**@sv443/betterytm**](../../../README.md)

***

[@sv443/betterytm](../../../modules.md) / [src/types](../README.md) / PerformanceReport

# Type Alias: PerformanceReport

> **PerformanceReport** = `object`

Defined in: [src/types.ts:191](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L191)

Object for storing various timings related to the initialization process, for performance monitoring and debugging purposes.

## Indexable

\[`key`: `string`\]: `unknown`

## Properties

### durations?

> `optional` **durations**: `Record`\<`LooseUnion`\<keyof `PerformanceReport` & [`FeatureKey`](FeatureKey.md)\>, `number`\>

Defined in: [src/types.ts:221](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L221)

Contains generic durations for specific initialization phases (or just noteworthy function calls), starting from whenever that phase starts, and recorded as soon as that phase ends. The keys are not strictly typed, but should be descriptive of the phase they measure.

***

### featureDurations?

> `optional` **featureDurations**: `Record`\<`LooseUnion`\<[`FeatureKey`](FeatureKey.md)\>, `number`\>

Defined in: [src/types.ts:225](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L225)

For each feature identifier, the time in milliseconds **since feature initialization started** (see the `featureStart` timestamp). Recorded as soon as that feature's async initialization function finishes executing. The keys are not strictly typed, but in general they will be a member of the [`FeatureKey`](FeatureKey.md) union.

***

### featureStart

> **featureStart**: `number`

Defined in: [src/types.ts:223](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L223)

Timestamp when feature initialization started. Every entry in `featureDurations` uses this as the starting point.

***

### meta

> **meta**: `object`

Defined in: [src/types.ts:194](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L194)

Meta information about the environment at the time of generating the report.

#### buildNumber

> **buildNumber**: *typeof* [`buildNumber`](../../constants/variables/buildNumber.md)

BYTM's build number.

#### buildTime

> **buildTime**: `string`

ISO timestamp of when BYTM was built.

#### domain

> **domain**: [`Domain`](Domain.md)

The domain the script ran on.

#### injectInto

> **injectInto**: `string` \| `null`

How the script was injected into the page (Violentmonkey-only prop).

#### isFirstPartyIsolation

> **isFirstPartyIsolation**: `boolean` \| `null`

Whether first-party isolation is enabled in the browser (Tampermonkey-only prop).

#### isIncognito

> **isIncognito**: `boolean` \| `null`

Whether the page was loaded in incognito mode, which means other extensions are probably disabled.

#### mode

> **mode**: *typeof* [`mode`](../../constants/variables/mode.md)

The mode BYTM was built in. Can be "development" or "production"

#### sandboxMode

> **sandboxMode**: `string` \| `null`

Which kind of sandboxing the userscript manager extension uses (Tampermonkey-only prop).

#### scriptHandler

> **scriptHandler**: `string`

The userscript manager extension's identifier (`GM.info.scriptHandler`).

#### scriptHandlerVersion

> **scriptHandlerVersion**: `string`

Version of the userscript manager extension (`GM.info.version`).

#### userAgent

> **userAgent**: `string`

User agent string of the browser.

#### version

> **version**: `string`

BYTM's version.

***

### observers

> **observers**: `{ [TKey in keyof typeof globservers]?: { checked?: number[]; found?: [millis: number, numElements: number][] } }`

Defined in: [src/types.ts:247](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L247)

Maps [`globservers`](../../observers/variables/globservers.md) to an object of millis()-timestamps for performance analysis.

***

### plugins

> **plugins**: `object`

Defined in: [src/types.ts:256](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L256)

Each plugin can overwrite the object keyed by its plugin key to include data in the performance report.

#### Index Signature

\[`pluginKey`: `string`\]: `Record`\<`string`, `unknown`\> \| `undefined`

***

### resources

> **resources**: `object`

Defined in: [src/types.ts:242](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L242)

Performance-related info regarding resources.

#### fetchAttempts?

> `optional` **fetchAttempts**: `Record`\<[`ResourceKey`](ResourceKey.md) \| `"_"`, `number`\>

Amount of resources fetched from the remote CDN.

***

### sinceStart

> **sinceStart**: `object`

Defined in: [src/types.ts:229](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L229)

Various general timings starting at the `start` timestamp.

#### allReady?

> `optional` **allReady**: `number`

Time in milliseconds since `start` when all features have finished their async initialization functions and BYTM is fully ready. For plugins, this only factors in their deferred initialization.

#### domLoaded?

> `optional` **domLoaded**: `number`

Time in milliseconds since `start`, recorded when the `DOMContentLoaded` event fires.

#### postInitEnd?

> `optional` **postInitEnd**: `number`

Time in milliseconds since `start` when the entire initialization process finishes, including any synchronous, post-ready, developer-only code. Runs very slightly after `ready`.

#### preInitEnd?

> `optional` **preInitEnd**: `number`

Time in milliseconds since `start`, recorded at the end of preInit().

#### ready?

> `optional` **ready**: `number`

Time in milliseconds since `start` when the `bytm:ready` event is emitted, which signals that the bulk of BYTM is ready and all features have at least *started* initialization.

***

### start

> **start**: `number`

Defined in: [src/types.ts:227](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L227)

Timestamp when the script starts synchronously executing, before the call to preInit().
