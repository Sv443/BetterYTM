[**@sv443/betterytm**](../../../README.md)

***

[@sv443/betterytm](../../../modules.md) / [src/config](../README.md) / configEvents

# Variable: configEvents

> `const` **configEvents**: `NanoEmitter`\<\{ `changed`: (`cfg`) => `void`; \}\>

Defined in: [src/config.ts:23](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/config.ts#L23)

Emits "changed" whenever the feature config is saved. Bridged onto the site-event bus by "@/configInit.ts", so this module doesn't have to depend on it.
