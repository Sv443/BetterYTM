import { DatedError } from "@sv443-network/userutils";
import { loggers } from "@util/logging.ts";
import { getFeature } from "@/config.ts";
import type { ElementAttributeMap } from "@/types.ts";

/** Keys that are passed to `GM_addElement()` directly - their property and attribute names have to be identical */
const gmAddElementKeys = new Set(["src", "srcset", "href", "type", "textContent"]);

/**
 * Creates an element using [`GM_addElement()`](https://www.tampermonkey.net/documentation.php?q=GM_addElement#api:GM_addElement) to bypass [CSP.](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP)  
 * If `useGMaddElement` is disabled or the grant is not available, falls back to [`document.createElement()`](https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement).  
 * ⚠️ This function is **quite slow.** Try to parallelize calls or use features like [Shadow DOM.](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_shadow_DOM)
 * @param tagName Lowercase tag name.
 * @param attributes Optional object mapping any number of the element's attribute keys to their values.
 * @param force If set to false, the value of the `useGMaddElement` feature is ignored, and the function always uses `GM_addElement()`.
 * @returns Returns the created element with the given attributes (or none).
 */
export function createElement<
  TTagName extends keyof HTMLElementTagNameMap,
  TElement extends HTMLElementTagNameMap[TTagName],
>(
  tagName: TTagName,
  attributes?: ElementAttributeMap<TElement>,
  force?: boolean,
): TElement;
/**
 * Creates an element using [`GM_addElement()`](https://www.tampermonkey.net/documentation.php?q=GM_addElement#api:GM_addElement) to bypass [CSP.](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP)  
 * If `useGMaddElement` is disabled or the grant is not available, falls back to [`document.createElement()`](https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement).  
 * ⚠️ This function is **quite slow.** Try to parallelize calls or use features like [Shadow DOM.](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_shadow_DOM)
 * @param tagName Lowercase tag name.
 * @param modifyElement Optional function called to modify the element.
 * @param force If set to false, the value of the `useGMaddElement` feature is ignored, and the function always uses `GM_addElement()`.
 * @returns Returns the created element with the applied modifications (or none).
 */
export function createElement<
  TTagName extends keyof HTMLElementTagNameMap,
  TElement extends HTMLElementTagNameMap[TTagName],
>(
  tagName: TTagName,
  modifyElement: (element: TElement) => TElement,
  force?: boolean,
): TElement;
/**
 * Creates an element using [`GM_addElement()`](https://www.tampermonkey.net/documentation.php?q=GM_addElement#api:GM_addElement) to bypass [CSP.](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP)  
 * If `useGMaddElement` is disabled or the grant is not available, falls back to [`document.createElement()`](https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement).  
 * ⚠️ This function is **quite slow.** Try to parallelize calls or use features like [Shadow DOM.](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_shadow_DOM)
 * @param tagName Lowercase tag name.
 * @param attributesOrModifyElementFn Optional object mapping any number of the element's attribute keys to their values, or function called to modify the element.
 * @param force If set to false, the value of the `useGMaddElement` feature is ignored, and the function always uses `GM_addElement()`.
 * @returns Returns the created element with the given attributes or applied modifications (or none).
 */
export function createElement<
  TTagName extends keyof HTMLElementTagNameMap,
  TElement extends HTMLElementTagNameMap[TTagName],
>(
  tagName: TTagName,
  attributesOrModifyElementFn?: ElementAttributeMap<TElement> | ((element: TElement) => TElement),
  force = false,
): TElement {
  const attributes = typeof attributesOrModifyElementFn !== "function" ? attributesOrModifyElementFn : undefined;
  const modifyElement = typeof attributesOrModifyElementFn === "function" ? attributesOrModifyElementFn : undefined;

  const createElementFallback = () => {
    const elem = document.createElement(tagName) as TElement;
    Object.assign(elem, attributes);
    modifyElement?.(elem);
    return elem;
  };

  try {
    if(!getFeature("useGMaddElement") && !force)
      return createElementFallback();

    // GM_addElement() expects attribute names instead of property names, hence ts:
    const gmAttrs: Record<string, unknown> = {};
    const props: Record<string, unknown> = {};
    for(const [key, val] of Object.entries(attributes ?? {}))
      (gmAddElementKeys.has(key) ? gmAttrs : props)[key] = val;

    const elem = GM_addElement(tagName, gmAttrs) as TElement;
    if(!(elem instanceof HTMLElement))
      throw new DatedError(`Value returned by GM_addElement() of type '${typeof elem}' is not an instance of HTMLElement.`);
    Object.assign(elem, props);
    modifyElement?.(elem);
    if(!(elem instanceof HTMLElement))
      throw new DatedError(`Value returned by modifyElement() of type '${typeof elem}' is not an instance of HTMLElement.`);
    return elem;
  }
  catch(err) {
    loggers.misc.warn("Couldn't create element using GM_addElement(), defaulting to document.createElement() at the cost of potential CSP-related issues...", { cause: err });
    return createElementFallback();
  }
}
