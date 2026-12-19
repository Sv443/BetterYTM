[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/features/behavior](../README.md) / initBeforeUnloadHook

# Function: initBeforeUnloadHook()

> **initBeforeUnloadHook**(): `Promise`\<`void`\>

Defined in: [src/features/behavior.ts:17](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/features/behavior.ts#L17)

Adds a spy function into `window.__proto__.addEventListener` to selectively discard `beforeunload` event listeners before they can be called by the site

## Returns

`Promise`\<`void`\>
