[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/broadcast](../README.md) / BroadcastTransitPacket

# Type Alias: BroadcastTransitPacket\<TPacketType\>

> **BroadcastTransitPacket**\<`TPacketType`\> = `object`

Defined in: [src/utils/broadcast.ts:78](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/broadcast.ts#L78)

Type of the packets sent via broadcast, including metadata about the sender and intended recipients.

## Type Parameters

### TPacketType

`TPacketType` *extends* [`BroadcastPacketType`](BroadcastPacketType.md) = [`BroadcastPacketType`](BroadcastPacketType.md)

## Properties

### from

> **from**: `string`

Defined in: [src/utils/broadcast.ts:80](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/broadcast.ts#L80)

TxID of the sender.

***

### nonce

> **nonce**: `number`

Defined in: [src/utils/broadcast.ts:91](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/broadcast.ts#L91)

Unique floating-point nonce to prevent parsing the same packet multiple times.  
The integer part of the number is an incrental number derived from a few of the least-significant bits of the current millisecond-accuracy epoch timestamp.  
The float part is a randomly generated number from 0 to 1. This is the actual random part of the number.  
This combination makes it possible to sort packets by the nonce for a more or less chronological order.

***

### packet

> **packet**: [`BroadcastPacket`](BroadcastPacket.md)\<`TPacketType`\>

Defined in: [src/utils/broadcast.ts:84](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/broadcast.ts#L84)

The actual packet object, without transmission metadata.

***

### to?

> `optional` **to**: `string`[]

Defined in: [src/utils/broadcast.ts:82](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/broadcast.ts#L82)

List of TxIDs that indicates which sessions should receive the packet. If empty or undefined, the packet will be sent to all other sessions.
