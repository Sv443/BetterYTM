[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/dom](../README.md) / setInnerHtml

# Function: setInnerHtml()

> **setInnerHtml**(`element`, `html?`): `void`

Defined in: [src/utils/dom.ts:353](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/dom.ts#L353)

Sets innerHTML by using a [Trusted Types policy](https://developer.mozilla.org/en-US/docs/Web/API/Trusted_Types_API) when supported by the browser, else falls back to regular string assignment.  
If no HTML string is given, the element's innerHTML will be set to an empty string.

## Parameters

### element

`HTMLElement`

### html?

`string` | `null`

## Returns

`void`
