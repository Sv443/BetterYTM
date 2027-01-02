[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/dom](../README.md) / waitVideoElementReady

# Function: waitVideoElementReady()

> **waitVideoElementReady**(): `Promise`\<`HTMLVideoElement`\>

Defined in: [src/utils/dom.ts:143](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/dom.ts#L143)

Waits for the DOM to be loaded and the video element to be in its readyState 4 or until the "canplay" event is emitted and then returns it.  
Could take a very long time to resolve if the `/watch` page isn't open.  
Resolves immediately if the video element is already ready.

## Returns

`Promise`\<`HTMLVideoElement`\>
