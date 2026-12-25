[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/data](../README.md) / GlobalAlert

# Type Alias: GlobalAlert

> **GlobalAlert** = `object` & \{ `version`: `string`; \} \| \{ `versionMax?`: `string`; `versionMin?`: `string`; \}

Defined in: [src/utils/data.ts:28](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/data.ts#L28)

Alert to be shown globally on the supported sites.
- `update-preview-version-hint-v3.1.0-rc.1`

## Type Declaration

### dateMax?

> `optional` **dateMax**: `string`

Optional latest date (inclusive) for which this alert applies. Must be a valid ISO 8601 date-time string.

### dateMin?

> `optional` **dateMin**: `string`

Optional earliest date (inclusive) for which this alert applies. Must be a valid ISO 8601 date-time string.

### domains

> **domains**: [`Domain`](../../../types/type-aliases/Domain.md)[]

If true, Escape and background-click don't close the dialog, and there'll be a short timer before the user can dismiss the alert. Defaults to false.

### id

> **id**: `string`

Unique identifier for the alert.

### important?

> `optional` **important**: `boolean`

List of domain identifiers on which the alert should be shown. If dismissed on one domain, it will be dismissed on all domains.

### message

> **message**: [`Translatable`](../../../types/type-aliases/Translatable.md)

Localized message strings. Supports Markdown. \"en-US\" is required; other locales are optional.

### title

> **title**: [`Translatable`](../../../types/type-aliases/Translatable.md)

Localized title strings. \"en-US\" is required; other locales are optional.
