[**@sv443/betterytm**](../../../README.md)

***

[@sv443/betterytm](../../../modules.md) / [src/siteEvents](../README.md) / SiteEventsMap

# Type Alias: SiteEventsMap

> **SiteEventsMap** = `Prettify`\<`object` & [`BroadcastSiteEventsMapped`](BroadcastSiteEventsMapped.md)\>

Defined in: [src/siteEvents.ts:18](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/siteEvents.ts#L18)

Map of all site events and their arguments. Doesn't include the `bytm:siteEvent:` prefix, which is added when emitting events on the `window` object.  
Also relays all received broadcast packets using the prefix `broadcast:` before the packet ID.
