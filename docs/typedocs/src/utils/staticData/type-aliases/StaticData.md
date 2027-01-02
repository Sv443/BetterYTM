[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/staticData](../README.md) / StaticData

# Type Alias: StaticData

> **StaticData** = `object`

Defined in: [src/utils/staticData.ts:31](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/staticData.ts#L31)

Static data used by BYTM at runtime, including domain definitions, alerts, and DOM selector mappings.  
This is a JSON object fetched dynamically from the file `assets/data.json` that can be accessed with [`()`](../../domain/functions/getDomain.md), [`()`](../functions/getSelector.md), [`()`](../functions/getString.md) or [`()`](../functions/getStaticDataRef.md)

## Properties

### alerts

> **alerts**: [`GlobalAlert`](../../data/type-aliases/GlobalAlert.md)[]

Defined in: [src/utils/staticData.ts:42](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/staticData.ts#L42)

List of alerts to potentially display to users. May be empty.

***

### domains

> **domains**: `object`[]

Defined in: [src/utils/staticData.ts:35](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/staticData.ts#L35)

List of supported domains, used for resolving hostnames to domain identifiers.

#### hostnames

> **hostnames**: `string`[]

List of hostnames that map to this domain identifier.

#### id

> **id**: [`Domain`](../../../types/type-aliases/Domain.md)

A supported domain with a unique identifier and its associated hostnames.

***

### formatVersion

> **formatVersion**: `number`

Defined in: [src/utils/staticData.ts:33](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/staticData.ts#L33)

Format version for future compatibility checks.

***

### selectors

> **selectors**: `Record`\<[`SelectorGroup`](SelectorGroup.md), `{ [domain in Domain]?: string }` \| `string`\>

Defined in: [src/utils/staticData.ts:46](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/staticData.ts#L46)

Mapping of selector identifiers to per-domain selector strings.

***

### strings

> **strings**: `Record`\<[`StaticDataStringID`](StaticDataStringID.md), `string`\>

Defined in: [src/utils/staticData.ts:44](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/staticData.ts#L44)

Mapping of static string identifiers to arbitrary strings.
