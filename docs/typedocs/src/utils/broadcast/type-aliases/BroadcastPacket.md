[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/broadcast](../README.md) / BroadcastPacket

# Type Alias: BroadcastPacket\<TPacketType\>

> **BroadcastPacket**\<`TPacketType`\> = `object` & [`BroadcastPacketDataMap`](BroadcastPacketDataMap.md)\[`TPacketType`\] *extends* `void` ? `object` : `object`

Defined in: [src/utils/broadcast.ts:65](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/broadcast.ts#L65)

Raw data object type of the broadcast packets.

## Type Declaration

### type

> **type**: `TPacketType`

Used to determine how to handle the packet when received.

## Type Parameters

### TPacketType

`TPacketType` *extends* [`BroadcastPacketType`](BroadcastPacketType.md) = [`BroadcastPacketType`](BroadcastPacketType.md)
