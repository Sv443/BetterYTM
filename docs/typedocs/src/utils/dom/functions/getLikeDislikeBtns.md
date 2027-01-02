[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/dom](../README.md) / getLikeDislikeBtns

# Function: getLikeDislikeBtns()

> **getLikeDislikeBtns**(): `object`

Defined in: [src/utils/dom.ts:178](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/dom.ts#L178)

Returns the like/dislike button elements based on the current domain and the current like state ("LIKE" / "DISLIKE" / "INDIFFERENT").  
The btnRenderer element is a parent of both buttons.

## Returns

`object`

### btnRenderer

> **btnRenderer**: `HTMLElement` \| `undefined`

### dislikeBtn

> **dislikeBtn**: `HTMLButtonElement` \| `undefined`

### likeBtn

> **likeBtn**: `HTMLButtonElement` \| `undefined`

### likeState

> **likeState**: [`LikeDislikeState`](../../../types/type-aliases/LikeDislikeState.md) \| `undefined`
