[**@sv443/betterytm**](../../../README.md)

***

[@sv443/betterytm](../../../modules.md) / [src/interface](../README.md) / setPerformanceInterface

# Function: setPerformanceInterface()

> **setPerformanceInterface**(`token`, `performanceInfo`): `void`

Defined in: [src/interface.ts:669](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/interface.ts#L669)

Sets or overwrites the performance info object.  
It's included in the performance report that can be downloaded by the user, so the plugin can be debugged and benchmarked better.  
The calling plugin needs to be registered, but it doesn't require any permissions for this, the token is just used for identification.

## Parameters

### token

`string` | `undefined`

### performanceInfo

`Record`\<`string`, `unknown`\>

## Returns

`void`
