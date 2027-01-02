[**@sv443/betterytm**](../../../README.md)

***

[@sv443/betterytm](../../../modules.md) / [src/types](../README.md) / PluginIntent

# Enumeration: PluginIntent

Defined in: [src/types.ts:537](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L537)

Intents (permissions) BYTM has to grant your plugin for it to be able to access certain features.  
Don't request more permissions than you actually need, as this is a bad practice and can lead to your plugin being rejected.

## Enumeration Members

### CreateModalDialogs

> **CreateModalDialogs**: `32`

Defined in: [src/types.ts:549](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L549)

Plugin can create modal dialogs.

***

### FullAccess

> **FullAccess**: `512`

Defined in: [src/types.ts:557](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L557)

Grants all other intents.

***

### InternalAccess

> **InternalAccess**: `256`

Defined in: [src/types.ts:555](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L555)

Plugin has access to deeply internal functions and instances.

***

### ReadAutoLikeData

> **ReadAutoLikeData**: `64`

Defined in: [src/types.ts:551](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L551)

Plugin can read auto-like data.

***

### ReadFeatureConfig

> **ReadFeatureConfig**: `1`

Defined in: [src/types.ts:539](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L539)

Plugin can read the feature configuration.

***

### SeeHiddenConfigValues

> **SeeHiddenConfigValues**: `4`

Defined in: [src/types.ts:543](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L543)

Plugin has access to hidden config values.

***

### WriteAutoLikeData

> **WriteAutoLikeData**: `128`

Defined in: [src/types.ts:553](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L553)

Plugin can write to auto-like data.

***

### WriteFeatureConfig

> **WriteFeatureConfig**: `2`

Defined in: [src/types.ts:541](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L541)

Plugin can write to the feature configuration.

***

### WriteLyricsCache

> **WriteLyricsCache**: `8`

Defined in: [src/types.ts:545](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L545)

Plugin can write to the lyrics cache.

***

### WriteTranslations

> **WriteTranslations**: `16`

Defined in: [src/types.ts:547](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L547)

Plugin can add new translations and overwrite existing ones.
