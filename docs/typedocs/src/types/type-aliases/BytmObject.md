[**@sv443/betterytm**](../../../README.md)

***

[@sv443/betterytm](../../../modules.md) / [src/types](../README.md) / BytmObject

# Type Alias: BytmObject

> **BytmObject** = `object` & *typeof* [`scriptInfo`](../../constants/variables/scriptInfo.md) & `Pick`\<*typeof* [`src/constants`](../../constants/README.md), `"mode"` \| `"branch"` \| `"host"` \| `"buildNumber"` \| `"initialParams"` \| `"compressionFormat"` \| `"sessionStorageAvailable"` \| `"scriptInfo"`\> & [`InterfaceFunctions`](InterfaceFunctions.md) & `object` & `object`

Defined in: [src/types.ts:291](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L291)

All properties of the `unsafeWindow.BYTM` object (major part of the plugin interface next to the events emitted on `unsafeWindow`).  
- ⚠️ Do not overwrite these properties, only call the functions or read the values!

## Type Declaration

### locale

> **locale**: [`TrLocale`](../../utils/translations/type-aliases/TrLocale.md)

Current BYTM locale

### logLevel

> **logLevel**: [`LogLevel`](../enumerations/LogLevel.md)

Current log level

### sessionId

> **sessionId**: `string` \| `null`

Session ID (unique per tab). Is null if sessionStorage is not available.

## Type Declaration

### getBytmDialog()

> **getBytmDialog**: (`token?`) => *typeof* [`BytmDialog`](../../components/BytmDialog/classes/BytmDialog.md) \| `undefined`

Returns a reference to the [`BytmDialog`](../../components/BytmDialog/classes/BytmDialog.md) class, which can be used to create new dialogs

#### Parameters

##### token?

`string`

#### Returns

*typeof* [`BytmDialog`](../../components/BytmDialog/classes/BytmDialog.md) \| `undefined`

### getExImDialog()

> **getExImDialog**: (`token?`) => *typeof* [`ExImDialog`](../../components/ExImDialog/classes/ExImDialog.md) \| `undefined`

Returns a reference to the [`ExImDialog`](../../components/ExImDialog/classes/ExImDialog.md) class, which can be used to create new export/import dialogs

#### Parameters

##### token?

`string`

#### Returns

*typeof* [`ExImDialog`](../../components/ExImDialog/classes/ExImDialog.md) \| `undefined`

### getMarkdownDialog()

> **getMarkdownDialog**: (`token?`) => *typeof* [`MarkdownDialog`](../../components/MarkdownDialog/classes/MarkdownDialog.md) \| `undefined`

Returns a reference to the [`MarkdownDialog`](../../components/MarkdownDialog/classes/MarkdownDialog.md) class, which can be used to create new markdown rendering dialogs

#### Parameters

##### token?

`string`

#### Returns

*typeof* [`MarkdownDialog`](../../components/MarkdownDialog/classes/MarkdownDialog.md) \| `undefined`

### Logger

> **Logger**: *typeof* [`Logger`](../../utils/Logger/classes/Logger.md)

The Logger class, which can be used to create a new logging category. Any created Logger instance will automatically share its logs with BYTM's internal logging system.

### loggers

> **loggers**: *typeof* [`loggers`](../../utils/logging/variables/loggers.md)

Object of predefined Logger instances for different categories. In general, it's better to create your own Logger instances for your plugin or feature, but these can also be used when appropriate.

## Type Declaration

### compareVersions

> **compareVersions**: `__module`

The entire compare-versions library

### UserUtils

> **UserUtils**: `__module`

The entire UserUtils library
