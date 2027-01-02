[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/broadcast](../README.md) / BroadcastPacketDataMap

# Type Alias: BroadcastPacketDataMap

> **BroadcastPacketDataMap** = `object`

Defined in: [src/utils/broadcast.ts:17](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/broadcast.ts#L17)

Maps a [`BroadcastPacketType`](BroadcastPacketType.md) to the type of data it should contain.

## Properties

### custom

> **custom**: `SerializableVal` \| `Record`\<`PropertyKey`, `SerializableVal`\>

Defined in: [src/utils/broadcast.ts:58](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/broadcast.ts#L58)

Reserved for custom, non-standard BYTM packets, sent by plugins or really any arbitrary script, library or API.  
May contain any data serializable as JSON.  
Identifying, validating and parsing the data is fully up to the receiver.

***

### dataStoreUpdate

> **dataStoreUpdate**: `object`

Defined in: [src/utils/broadcast.ts:20](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/broadcast.ts#L20)

Whenever any DataStore's data is changed, to trigger updates in other sessions.

#### id

> **id**: `string`

The ID of the DataStore that was updated.

***

### discoverSessions

> **discoverSessions**: `void`

Defined in: [src/utils/broadcast.ts:31](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/broadcast.ts#L31)

Called to make other sessions reply with a `discoverSessionsReply`, in order to collect a list of all open sessions.

***

### discoverSessionsReply

> **discoverSessionsReply**: `object`

Defined in: [src/utils/broadcast.ts:33](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/broadcast.ts#L33)

Reply to a "discoverSessions" packet.

#### buildNumber

> **buildNumber**: `string`

The build number of the BetterYTM build running in the session.

#### domain

> **domain**: [`Domain`](../../../types/type-aliases/Domain.md)

Which domain the session is on ("yt" or "ytm").

#### initTime

> **initTime**: `number`

Timestamp of when the session was initialized.

#### sessionId

> **sessionId**: `string` \| `null`

Session ID of the sender (not the TxID).  
Note that this ID might not be unique across tabs, as sessionStorage can get duplicated when duplicating tabs.  
For actual unique identification, use the TxID in the `from` field of the transmitted packet instead.

#### title

> **title**: `string`

Document title of the sender's tab for easier identification.

#### version

> **version**: `string`

The version of the BetterYTM build running in the session.

***

### pluginsUpdated

> **pluginsUpdated**: `void`

Defined in: [src/utils/broadcast.ts:27](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/broadcast.ts#L27)

Whenever a plugin was registered, unregistered, had permissions modified, or anything similar.

***

### reloadTabs

> **reloadTabs**: `void`

Defined in: [src/utils/broadcast.ts:25](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/broadcast.ts#L25)

Reloads all open tabs running BetterYTM except the sender's.
