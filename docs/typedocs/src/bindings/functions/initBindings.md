[**@sv443/betterytm**](../../../README.md)

***

[@sv443/betterytm](../../../modules.md) / [src/bindings](../README.md) / initBindings

# Function: initBindings()

> **initBindings**(): `void`

Defined in: [src/bindings.ts:19](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/bindings.ts#L19)

Every late-bound implementation in one place.  
  
This is the complete list of dependencies that point "upward", where a low-level module needs behavior owned by a high-level one.  
Anything added here should be a genuine inversion - if the code could simply move down a layer instead, do that.  
  
Imported for its side effects at the very start of `preInit()` in "@/index.ts", before anything can call tryUse.

## Returns

`void`
