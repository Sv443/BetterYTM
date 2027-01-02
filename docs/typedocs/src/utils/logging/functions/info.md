[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/logging](../README.md) / info

# ~~Function: info()~~

> **info**(...`args`): `void`

Defined in: [src/utils/logging.ts:69](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/logging.ts#L69)

Logs all passed values to the console as info, as long as the log level is sufficient.

## Parameters

### args

...`unknown`[]

Last parameter is log level (0 = Debug, 1/undefined = Info) - any number within `LogLevel` range as the last parameter will be stripped out! Convert to string if it shouldn't be.

## Returns

`void`

## Deprecated

This function logs using the "Uncategorized" category. You should use the instances in [`loggers`](../variables/loggers.md) instead!
