[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/components/ExImDialog](../README.md) / ExImDialogOpts

# Type Alias: ExImDialogOpts

> **ExImDialogOpts** = `Omit`\<[`BytmDialogOptions`](../../BytmDialog/type-aliases/BytmDialogOptions.md), `"renderHeader"` \| `"renderBody"` \| `"renderFooter"`\> & `object` & `Partial`\<`Pick`\<[`BytmDialogOptions`](../../BytmDialog/type-aliases/BytmDialogOptions.md), `"renderHeader"` \| `"renderBody"` \| `"renderFooter"`\>\>

Defined in: [src/components/ExImDialog.ts:16](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/components/ExImDialog.ts#L16)

## Type Declaration

### descExport

> **descExport**: `StringGen`

Description when exporting

### descImport

> **descImport**: `StringGen`

Description when importing

### exportData

> **exportData**: `StringGen`

The data to export (or a function that returns the data as string, sync or async)

### exportDataSpecial?

> `optional` **exportDataSpecial**: `StringGen`

Optional variant of the data, used for special cases like when shift-clicking the copy button

### onImport()

> **onImport**: (`data`) => `void`

Function that gets called when the user imports data

#### Parameters

##### data

`string`

#### Returns

`void`

### title

> **title**: `StringGen`

Title of the dialog
