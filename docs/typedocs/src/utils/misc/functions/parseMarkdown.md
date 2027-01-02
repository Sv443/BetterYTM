[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/misc](../README.md) / parseMarkdown

# Function: parseMarkdown()

> **parseMarkdown**(`mdString`, `sanitize?`): `Promise`\<`string`\>

Defined in: [src/utils/misc.ts:369](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/misc.ts#L369)

Parses a markdown string using marked and turns it into an HTML string with default settings.

## Parameters

### mdString

`string`

### sanitize?

`boolean` = `true`

Sanitizes against XSS by default using DOMPurify in [`()`](../../dom/functions/sanitizeHtml.md) - set to false to disable.

## Returns

`Promise`\<`string`\>
