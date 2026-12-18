[**@sv443/betterytm**](../../../README.md)

***

[@sv443/betterytm](../../../modules.md) / [src/siteEvents](../README.md) / BroadcastSiteEventsMapped

# Type Alias: BroadcastSiteEventsMapped

> **BroadcastSiteEventsMapped** = `` { [K in BroadcastPacketType as `broadcast:${K}`]: (packet: BroadcastTransitPacket<K>) => void } ``

Defined in: [src/siteEvents.ts:10](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/siteEvents.ts#L10)

Mapped type that creates a typed site event entry for each [`BroadcastPacketType`](../../utils/broadcast/type-aliases/BroadcastPacketType.md), e.g. `"broadcast:discoverSessionsReply"`
