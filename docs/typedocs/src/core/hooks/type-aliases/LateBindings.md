[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/core/hooks](../README.md) / LateBindings

# Type Alias: LateBindings

> **LateBindings** = `object`

Defined in: [src/core/hooks.ts:11](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/core/hooks.ts#L11)

All late bindings available on this registry.  
At runtime they need to be provided using [`()`](../functions/provide.md), and used via [`()`](../functions/tryUse.md) or [`()`](../functions/use.md)

## Properties

### clearArtCache()

> **clearArtCache**: () => `Promise`\<`unknown`\>

Defined in: [src/core/hooks.ts:23](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/core/hooks.ts#L23)

Clears the album art cache. Owned by `@feat/layout.ts` (its `artCacheStore.deleteData`).

#### Returns

`Promise`\<`unknown`\>

***

### closeCfgMenu

> **closeCfgMenu**: `closeCfgMenu`

Defined in: [src/core/hooks.ts:17](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/core/hooks.ts#L17)

Owned by `@menu/menu.ts`

***

### getAutoLikeDialog

> **getAutoLikeDialog**: [`getAutoLikeDialog`](../../../dialogs/autoLike/functions/getAutoLikeDialog.md)

Defined in: [src/core/hooks.ts:25](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/core/hooks.ts#L25)

Opens the auto-like management dialog. Owned by `@dialog/autoLike.ts`.

***

### openCfgMenu

> **openCfgMenu**: `openCfgMenu`

Defined in: [src/core/hooks.ts:19](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/core/hooks.ts#L19)

Owned by `@menu/menu.ts`

***

### promptResetConfig

> **promptResetConfig**: `promptResetConfig`

Defined in: [src/core/hooks.ts:21](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/core/hooks.ts#L21)

Owned by `@menu/resetConfig.ts`

***

### reportError()

> **reportError**: (`errName`, `args`) => `void`

Defined in: [src/core/hooks.ts:13](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/core/hooks.ts#L13)

Surfaces a generic error as a toast that opens the error dialog. Owned by `@dialog/errorDialog.ts`

#### Parameters

##### errName

`string`

##### args

`unknown`[]

#### Returns

`void`

***

### showPrompt

> **showPrompt**: [`showPrompt`](../../../dialogs/prompt/functions/showPrompt.md)

Defined in: [src/core/hooks.ts:15](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/core/hooks.ts#L15)

Owned by `@dialog/prompt.ts`
