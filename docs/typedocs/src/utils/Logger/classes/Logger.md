[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/Logger](../README.md) / Logger

# Class: Logger

Defined in: [src/utils/Logger.ts:90](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/Logger.ts#L90)

## Constructors

### Constructor

> **new Logger**(`category`, `options?`): `Logger`

Defined in: [src/utils/Logger.ts:121](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/Logger.ts#L121)

Class used for all kinds of logging.  
Each log has a category, severity, timestamp, and arguments, so that they can be filtered and displayed neatly.  
All instances share a single static log store accessible via [`Logger.logs`](#logs).

#### Parameters

##### category

[`LogCategory`](../type-aliases/LogCategory.md)

##### options?

[`LoggerOptions`](../type-aliases/LoggerOptions.md)

#### Returns

`Logger`

## Properties

### category

> `readonly` **category**: [`LogCategory`](../type-aliases/LogCategory.md)

Defined in: [src/utils/Logger.ts:91](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/Logger.ts#L91)

***

### conPrefix

> `readonly` **conPrefix**: `string`

Defined in: [src/utils/Logger.ts:108](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/Logger.ts#L108)

Common prefix for each console line. Allows easy filtering of log lines.

***

### conPrefixDbg

> `readonly` **conPrefixDbg**: `string`

Defined in: [src/utils/Logger.ts:111](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/Logger.ts#L111)

Common prefix for each console line of type DEBUG (using the method [`()`](#dbg)). Allows easy filtering of debug info.

***

### curLogLevel

> `static` **curLogLevel**: [`LogLevel`](../../../types/enumerations/LogLevel.md) = `LogLevel.Info`

Defined in: [src/utils/Logger.ts:94](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/Logger.ts#L94)

Current log level applied across all Logger instances.

***

### logLines

> `static` **logLines**: `number` = `0`

Defined in: [src/utils/Logger.ts:102](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/Logger.ts#L102)

Total log lines ever pushed (including truncated ones).

***

### logs

> `readonly` `static` **logs**: [`LogLine`](../type-aliases/LogLine.md)[]

Defined in: [src/utils/Logger.ts:97](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/Logger.ts#L97)

Shared log history across all Logger instances.

***

### maxLogLines

> `readonly` `static` **maxLogLines**: `2500` = `2_500`

Defined in: [src/utils/Logger.ts:105](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/Logger.ts#L105)

Max number of log lines kept in the [`Logger.logs`](#logs) memory.

## Methods

### dbg()

> **dbg**(...`args`): `void`

Defined in: [src/utils/Logger.ts:287](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/Logger.ts#L287)

Logs all passed values to the console with a debug-specific prefix.

#### Parameters

##### args

...`unknown`[]

#### Returns

`void`

***

### error()

> **error**(...`args`): `void`

Defined in: [src/utils/Logger.ts:268](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/Logger.ts#L268)

Logs all passed values to the console as an error, no matter the log level.

#### Parameters

##### args

...`unknown`[]

#### Returns

`void`

***

### errorNoToast()

> **errorNoToast**(...`args`): `void`

Defined in: [src/utils/Logger.ts:281](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/Logger.ts#L281)

Logs all passed values to the console as an error, no matter the log level. Doesn't show an error toast.

#### Parameters

##### args

...`unknown`[]

#### Returns

`void`

***

### info()

> **info**(...`args`): `void`

Defined in: [src/utils/Logger.ts:255](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/Logger.ts#L255)

Logs all passed values to the console as info, as long as the log level is sufficient.

#### Parameters

##### args

...`unknown`[]

Last parameter is log level (0 = Debug, 1/undefined = Info) - any number within `LogLevel` range as the last parameter will be stripped out! Convert it to a string if it shouldn't be.

#### Returns

`void`

***

### log()

> **log**(...`args`): `void`

Defined in: [src/utils/Logger.ts:245](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/Logger.ts#L245)

Logs all passed values to the console, as long as the log level is sufficient.

#### Parameters

##### args

...`unknown`[]

Last parameter is log level (0 = Debug, any other value = Info) - any number within `LogLevel` range as the last parameter will be stripped out! Convert it to a string if it shouldn't be.

#### Returns

`void`

***

### warn()

> **warn**(...`args`): `void`

Defined in: [src/utils/Logger.ts:262](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/Logger.ts#L262)

Logs all passed values to the console as a warning, no matter the log level.

#### Parameters

##### args

...`unknown`[]

#### Returns

`void`

***

### getLogLevel()

> `static` **getLogLevel**(`args`): [`LogLevel`](../../../types/enumerations/LogLevel.md)

Defined in: [src/utils/Logger.ts:189](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/Logger.ts#L189)

Extracts the log level from the last item of spread args, splicing it out if found. Returns `LogLevel.Debug` if no explicit level is given.

#### Parameters

##### args

`unknown`[]

#### Returns

[`LogLevel`](../../../types/enumerations/LogLevel.md)

***

### pushLog()

> `static` **pushLog**(`category`, `type`, `time?`, ...`args`): `void`

Defined in: [src/utils/Logger.ts:135](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/Logger.ts#L135)

Pushes a new line to the globally shared log memory (the [`Logger.logs`](#logs) array).  
Also increases the log line counter [`Logger.logLines`](#loglines) and truncates logs if they are above [`Logger.maxLogLines`](#maxloglines).  
When adding custom logging systems, this method should be used to make BetterYTM aware of the custom logs.

#### Parameters

##### category

`string`

##### type

`string`

##### time?

`number`

##### args

...`unknown`[]

#### Returns

`void`

***

### serializeElement()

> `static` **serializeElement**(`val`): `string`

Defined in: [src/utils/Logger.ts:234](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/Logger.ts#L234)

Serializes an element in a way where it can actually be traced back on the page.

#### Parameters

##### val

`Element`

#### Returns

`string`

***

### serializeLogs()

> `static` **serializeLogs**(): `string`

Defined in: [src/utils/Logger.ts:202](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/Logger.ts#L202)

Returns a string representation of all logs, formatted for downloading as a file.

#### Returns

`string`

***

### serializeLogVal()

> `static` **serializeLogVal**(`val`, `primaryScope?`): `string`

Defined in: [src/utils/Logger.ts:143](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/Logger.ts#L143)

Converts a value to a string for log serialization.

#### Parameters

##### val

`unknown`

##### primaryScope?

`boolean` = `true`

#### Returns

`string`
