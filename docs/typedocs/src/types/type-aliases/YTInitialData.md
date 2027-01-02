[**@sv443/betterytm**](../../../README.md)

***

[@sv443/betterytm](../../../modules.md) / [src/types](../README.md) / YTInitialData

# Type Alias: YTInitialData

> **YTInitialData** = `object`

Defined in: [src/types.ts:366](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L366)

The `ytInitialData` object injected into the page by YT, containing the page's initial content and layout data.
Only the properties relevant to BYTM are narrowly typed - everything else is kept broad since it's either irrelevant, too volatile, or varies too much between page types to rely on (e.g. main content, tracking params, popup menus).

## Indexable

\[`key`: `string`\]: `unknown`

## Properties

### contents?

> `optional` **contents**: `Record`\<`string`, `unknown`\>

Defined in: [src/types.ts:370](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L370)

Main content of the page - structure varies heavily depending on the page type (home, search, watch, channel, playlist, etc.).

***

### header?

> `optional` **header**: `Record`\<`string`, `unknown`\>

Defined in: [src/types.ts:372](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L372)

Header content above [`contents`](#contents) - structure varies depending on the page type.

***

### responseContext?

> `optional` **responseContext**: `Record`\<`string`, `unknown`\>

Defined in: [src/types.ts:368](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L368)

Generic metadata about the request/response itself.

***

### topbar?

> `optional` **topbar**: `object`

Defined in: [src/types.ts:374](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L374)

The top navigation bar, present on YT (not YTM), containing the logo, search box, and account/notification buttons.

#### desktopTopbarRenderer?

> `optional` **desktopTopbarRenderer**: `object`

##### Index Signature

\[`key`: `string`\]: `unknown`

##### desktopTopbarRenderer.countryCode?

> `optional` **countryCode**: `string`

The two-letter country code YT has detected or assumes for the current user.

##### desktopTopbarRenderer.hotkeyDialog?

> `optional` **hotkeyDialog**: `object`

Dialog listing YT's native keyboard shortcuts, opened via the "?" key.  
Can be useful for detecting conflicts with BYTM's own hotkeys or for keeping documentation in sync.

##### desktopTopbarRenderer.hotkeyDialog.hotkeyDialogRenderer?

> `optional` **hotkeyDialogRenderer**: `object`

###### Index Signature

\[`key`: `string`\]: `unknown`

##### desktopTopbarRenderer.hotkeyDialog.hotkeyDialogRenderer.sections

> **sections**: `object`[]

Grouped sections of hotkeys, e.g. "Playback", "General", etc.

##### desktopTopbarRenderer.hotkeyDialog.hotkeyDialogRenderer.title?

> `optional` **title**: `object`

Title of the dialog, e.g. "Keyboard shortcuts".

##### desktopTopbarRenderer.hotkeyDialog.hotkeyDialogRenderer.title.runs

> **runs**: `object`[]

##### desktopTopbarRenderer.searchbox?

> `optional` **searchbox**: `object`

The search box in the top navigation bar.

##### desktopTopbarRenderer.searchbox.fusionSearchboxRenderer?

> `optional` **fusionSearchboxRenderer**: `object`

###### Index Signature

\[`key`: `string`\]: `unknown`

##### desktopTopbarRenderer.searchbox.fusionSearchboxRenderer.placeholderText?

> `optional` **placeholderText**: `object`

Placeholder text shown in the empty search box.

##### desktopTopbarRenderer.searchbox.fusionSearchboxRenderer.placeholderText.runs

> **runs**: `object`[]

***

### trackingParams?

> `optional` **trackingParams**: `string`

Defined in: [src/types.ts:421](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L421)

Analytics tracking blob.
