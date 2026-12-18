[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/element](../README.md) / createElement

# Function: createElement()

Creates an element using [`GM_addElement()`](https://www.tampermonkey.net/documentation.php?q=GM_addElement#api:GM_addElement) to bypass [CSP.](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP)  
If `useGMaddElement` is disabled or the grant is not available, falls back to [`document.createElement()`](https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement).  
⚠️ This function is **quite slow.** Try to parallelize calls or use features like [Shadow DOM.](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_shadow_DOM)

## Param

Lowercase tag name.

## Param

Optional object mapping any number of the element's attribute keys to their values, or function called to modify the element.

## Param

If set to false, the value of the `useGMaddElement` feature is ignored, and the function always uses `GM_addElement()`.

## Call Signature

> **createElement**\<`TTagName`, `TElement`\>(`tagName`, `attributes?`, `force?`): `TElement`

Defined in: [src/utils/element.ts:15](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/element.ts#L15)

Creates an element using [`GM_addElement()`](https://www.tampermonkey.net/documentation.php?q=GM_addElement#api:GM_addElement) to bypass [CSP.](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP)  
If `useGMaddElement` is disabled or the grant is not available, falls back to [`document.createElement()`](https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement).  
⚠️ This function is **quite slow.** Try to parallelize calls or use features like [Shadow DOM.](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_shadow_DOM)

### Type Parameters

#### TTagName

`TTagName` *extends* keyof `HTMLElementTagNameMap`

#### TElement

`TElement` *extends* `HTMLElement` \| `HTMLObjectElement` \| `HTMLDataElement` \| `HTMLDialogElement` \| `HTMLInputElement` \| `HTMLDivElement` \| `HTMLAnchorElement` \| `HTMLAreaElement` \| `HTMLAudioElement` \| `HTMLBaseElement` \| `HTMLQuoteElement` \| `HTMLBodyElement` \| `HTMLBRElement` \| `HTMLButtonElement` \| `HTMLCanvasElement` \| `HTMLTableCaptionElement` \| `HTMLTableColElement` \| `HTMLDataListElement` \| `HTMLModElement` \| `HTMLDetailsElement` \| `HTMLDListElement` \| `HTMLEmbedElement` \| `HTMLFieldSetElement` \| `HTMLFormElement` \| `HTMLHeadingElement` \| `HTMLHeadElement` \| `HTMLHRElement` \| `HTMLHtmlElement` \| `HTMLIFrameElement` \| `HTMLImageElement` \| `HTMLLabelElement` \| `HTMLLegendElement` \| `HTMLLIElement` \| `HTMLLinkElement` \| `HTMLMapElement` \| `HTMLMenuElement` \| `HTMLMetaElement` \| `HTMLMeterElement` \| `HTMLOListElement` \| `HTMLOptGroupElement` \| `HTMLOptionElement` \| `HTMLOutputElement` \| `HTMLParagraphElement` \| `HTMLPictureElement` \| `HTMLPreElement` \| `HTMLProgressElement` \| `HTMLScriptElement` \| `HTMLSelectElement` \| `HTMLSlotElement` \| `HTMLSourceElement` \| `HTMLSpanElement` \| `HTMLStyleElement` \| `HTMLTableElement` \| `HTMLTableSectionElement` \| `HTMLTableCellElement` \| `HTMLTemplateElement` \| `HTMLTextAreaElement` \| `HTMLTimeElement` \| `HTMLTitleElement` \| `HTMLTableRowElement` \| `HTMLTrackElement` \| `HTMLUListElement` \| `HTMLVideoElement`

### Parameters

#### tagName

`TTagName`

Lowercase tag name.

#### attributes?

[`ElementAttributeMap`](../../../types/type-aliases/ElementAttributeMap.md)\<`TElement`\>

Optional object mapping any number of the element's attribute keys to their values.

#### force?

`boolean`

If set to false, the value of the `useGMaddElement` feature is ignored, and the function always uses `GM_addElement()`.

### Returns

`TElement`

Returns the created element with the given attributes (or none).

## Call Signature

> **createElement**\<`TTagName`, `TElement`\>(`tagName`, `modifyElement`, `force?`): `TElement`

Defined in: [src/utils/element.ts:32](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/element.ts#L32)

Creates an element using [`GM_addElement()`](https://www.tampermonkey.net/documentation.php?q=GM_addElement#api:GM_addElement) to bypass [CSP.](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP)  
If `useGMaddElement` is disabled or the grant is not available, falls back to [`document.createElement()`](https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement).  
⚠️ This function is **quite slow.** Try to parallelize calls or use features like [Shadow DOM.](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_shadow_DOM)

### Type Parameters

#### TTagName

`TTagName` *extends* keyof `HTMLElementTagNameMap`

#### TElement

`TElement` *extends* `HTMLElement` \| `HTMLObjectElement` \| `HTMLDataElement` \| `HTMLDialogElement` \| `HTMLInputElement` \| `HTMLDivElement` \| `HTMLAnchorElement` \| `HTMLAreaElement` \| `HTMLAudioElement` \| `HTMLBaseElement` \| `HTMLQuoteElement` \| `HTMLBodyElement` \| `HTMLBRElement` \| `HTMLButtonElement` \| `HTMLCanvasElement` \| `HTMLTableCaptionElement` \| `HTMLTableColElement` \| `HTMLDataListElement` \| `HTMLModElement` \| `HTMLDetailsElement` \| `HTMLDListElement` \| `HTMLEmbedElement` \| `HTMLFieldSetElement` \| `HTMLFormElement` \| `HTMLHeadingElement` \| `HTMLHeadElement` \| `HTMLHRElement` \| `HTMLHtmlElement` \| `HTMLIFrameElement` \| `HTMLImageElement` \| `HTMLLabelElement` \| `HTMLLegendElement` \| `HTMLLIElement` \| `HTMLLinkElement` \| `HTMLMapElement` \| `HTMLMenuElement` \| `HTMLMetaElement` \| `HTMLMeterElement` \| `HTMLOListElement` \| `HTMLOptGroupElement` \| `HTMLOptionElement` \| `HTMLOutputElement` \| `HTMLParagraphElement` \| `HTMLPictureElement` \| `HTMLPreElement` \| `HTMLProgressElement` \| `HTMLScriptElement` \| `HTMLSelectElement` \| `HTMLSlotElement` \| `HTMLSourceElement` \| `HTMLSpanElement` \| `HTMLStyleElement` \| `HTMLTableElement` \| `HTMLTableSectionElement` \| `HTMLTableCellElement` \| `HTMLTemplateElement` \| `HTMLTextAreaElement` \| `HTMLTimeElement` \| `HTMLTitleElement` \| `HTMLTableRowElement` \| `HTMLTrackElement` \| `HTMLUListElement` \| `HTMLVideoElement`

### Parameters

#### tagName

`TTagName`

Lowercase tag name.

#### modifyElement

(`element`) => `TElement`

Optional function called to modify the element.

#### force?

`boolean`

If set to false, the value of the `useGMaddElement` feature is ignored, and the function always uses `GM_addElement()`.

### Returns

`TElement`

Returns the created element with the applied modifications (or none).
