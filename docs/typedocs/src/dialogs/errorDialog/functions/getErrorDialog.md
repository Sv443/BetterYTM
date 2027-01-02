[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/dialogs/errorDialog](../README.md) / getErrorDialog

# Function: getErrorDialog()

> **getErrorDialog**(`errName`, `args`): [`MarkdownDialog`](../../../components/MarkdownDialog/classes/MarkdownDialog.md)

Defined in: [src/dialogs/errorDialog.ts:15](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/dialogs/errorDialog.ts#L15)

The dialog shown when a generic error is logged.  
Lives here rather than in "@util/logging.ts" so that the logger - which almost every
module imports - doesn't drag the component and translation layers into everyone's dependencies.

## Parameters

### errName

`string`

### args

`unknown`[]

## Returns

[`MarkdownDialog`](../../../components/MarkdownDialog/classes/MarkdownDialog.md)
