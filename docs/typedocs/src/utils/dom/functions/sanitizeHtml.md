[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/dom](../README.md) / sanitizeHtml

# Function: sanitizeHtml()

> **sanitizeHtml**(`html`, `returnTrustedType?`): `string`

Defined in: [src/utils/dom.ts:345](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/dom.ts#L345)

Sanitizes the provided HTML string with DOMPurify, including enhanced support for Trusted Types and a[target="_blank"] links.  
By default, automatically returns a TrustedHTML object if the browser supports it.

## Parameters

### html

`string`

### returnTrustedType?

`boolean` = `trustedTypesSupported`

## Returns

`string`
