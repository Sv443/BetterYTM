[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/perf](../README.md) / recordObserverEvent

# Function: recordObserverEvent()

> **recordObserverEvent**\<`TObsName`, `TType`\>(`globserverName`, `type`, ...`results`): `void`

Defined in: [src/utils/perf.ts:64](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/perf.ts#L64)

Records when a globservers instance checks for elements and finds elements, to record the event times to the [`perfReport`](../variables/perfReport.md).

## Type Parameters

### TObsName

`TObsName` *extends* [`ObserverName`](../../../observers/type-aliases/ObserverName.md)

### TType

`TType` *extends* `"checked"` \| `"found"`

## Parameters

### globserverName

`TObsName`

### type

`TType`

### results

...`TType` *extends* `"checked"` ? \[\] : \[`number`\]

## Returns

`void`
