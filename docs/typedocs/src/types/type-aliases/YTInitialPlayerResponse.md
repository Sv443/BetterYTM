[**@sv443/betterytm**](../../../README.md)

***

[@sv443/betterytm](../../../modules.md) / [src/types](../README.md) / YTInitialPlayerResponse

# Type Alias: YTInitialPlayerResponse

> **YTInitialPlayerResponse** = `object`

Defined in: [src/types.ts:429](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L429)

The `ytInitialPlayerResponse` object injected into the page by YT, containing metadata and playback info about the currently loaded video.  
Only the properties relevant to BYTM are narrowly typed - everything else is kept broad since it's either irrelevant or too volatile to rely on (e.g. tracking params, ad config, streaming URLs).

## Indexable

\[`key`: `string`\]: `unknown`

## Properties

### captions?

> `optional` **captions**: `Record`\<`string`, `unknown`\>

Defined in: [src/types.ts:447](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L447)

Caption/subtitle track info.

***

### cards?

> `optional` **cards**: `Record`\<`string`, `unknown`\>

Defined in: [src/types.ts:515](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L515)

Legacy "info cards" data (annotations).

***

### frameworkUpdates?

> `optional` **frameworkUpdates**: `Record`\<`string`, `unknown`\>

Defined in: [src/types.ts:518](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L518)

***

### microformat?

> `optional` **microformat**: `object`

Defined in: [src/types.ts:489](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L489)

SEO-oriented metadata about the video, largely overlapping with `videoDetails`` but with some extra fields.

#### playerMicroformatRenderer

> **playerMicroformatRenderer**: `object`

##### Index Signature

\[`key`: `string`\]: `unknown`

##### playerMicroformatRenderer.canonicalUrl?

> `optional` **canonicalUrl**: `string`

The video's canonical, tracking-parameter-free URL.

##### playerMicroformatRenderer.category?

> `optional` **category**: `string`

The video's category, e.g. "Gaming" or "Music".

##### playerMicroformatRenderer.externalChannelId

> **externalChannelId**: `string`

The uploader's channel ID (same as `videoDetails.channelId`).

##### playerMicroformatRenderer.externalVideoId

> **externalVideoId**: `string`

The video ID (same as `videoDetails.videoId`).

##### playerMicroformatRenderer.isFamilySafe?

> `optional` **isFamilySafe**: `boolean`

##### playerMicroformatRenderer.isUnlisted?

> `optional` **isUnlisted**: `boolean`

##### playerMicroformatRenderer.lengthSeconds

> **lengthSeconds**: `string`

The video's duration in seconds, as a stringified number.

##### playerMicroformatRenderer.likeCount?

> `optional` **likeCount**: `string`

The video's like count, as a stringified number - dislikes are not exposed here.

##### playerMicroformatRenderer.ownerChannelName

> **ownerChannelName**: `string`

The uploader's channel name.

##### playerMicroformatRenderer.publishDate

> **publishDate**: `string`

ISO 8601 timestamp of when the video was published/made public.

##### playerMicroformatRenderer.uploadDate

> **uploadDate**: `string`

ISO 8601 timestamp of when the video was uploaded.

***

### playabilityStatus

> **playabilityStatus**: `object`

Defined in: [src/types.ts:433](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L433)

Whether and why the video can or can't currently be played.

#### Index Signature

\[`key`: `string`\]: `unknown`

#### playableInEmbed?

> `optional` **playableInEmbed**: `boolean`

Whether the video can be played in an embedded player.

#### reason?

> `optional` **reason**: `string`

Human-readable reason for the current status, if applicable (e.g. error or age restriction message).

#### status

> **status**: `LooseUnion`\<`"OK"` \| `"ERROR"` \| `"LOGIN_REQUIRED"` \| `"UNPLAYABLE"` \| `"LIVE_STREAM_OFFLINE"` \| `"CONTENT_CHECK_REQUIRED"` \| `"AGE_CHECK_REQUIRED"`\>

Whether the video is playable and if not, why.

***

### playbackTracking?

> `optional` **playbackTracking**: `Record`\<`string`, `unknown`\>

Defined in: [src/types.ts:445](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L445)

URLs YT pings to report playback progress.

***

### playerConfig?

> `optional` **playerConfig**: `Record`\<`string`, `unknown`\>

Defined in: [src/types.ts:485](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L485)

Player configuration (playback rates, audio/DASH config, etc.).

***

### responseContext?

> `optional` **responseContext**: `Record`\<`string`, `unknown`\>

Defined in: [src/types.ts:431](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L431)

Generic metadata about the request/response itself.

***

### storyboards?

> `optional` **storyboards**: `Record`\<`string`, `unknown`\>

Defined in: [src/types.ts:487](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L487)

Video preview storyboard (scrubbing thumbnails) info.

***

### streamingData?

> `optional` **streamingData**: `Record`\<`string`, `unknown`\>

Defined in: [src/types.ts:443](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L443)

Contains the actual video/audio stream URLs and formats.

***

### trackingParams?

> `optional` **trackingParams**: `string`

Defined in: [src/types.ts:517](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L517)

Analytics tracking blob.

***

### videoDetails

> **videoDetails**: `object`

Defined in: [src/types.ts:449](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/types.ts#L449)

Core metadata about the currently loaded video.

#### Index Signature

\[`key`: `string`\]: `unknown`

#### allowRatings?

> `optional` **allowRatings**: `boolean`

Whether the video can be liked/disliked.

#### author

> **author**: `string`

The uploader's channel name.

#### channelId

> **channelId**: `string`

The uploader's channel ID.

#### isCrawlable?

> `optional` **isCrawlable**: `boolean`

#### isLiveContent

> **isLiveContent**: `boolean`

Whether the video is a currently active livestream.

#### isOwnerViewing?

> `optional` **isOwnerViewing**: `boolean`

Whether the currently signed in account is the owner of the video.

#### isPrivate?

> `optional` **isPrivate**: `boolean`

#### isTvfilmVideo?

> `optional` **isTvfilmVideo**: `boolean`

#### isUnpluggedCorpus?

> `optional` **isUnpluggedCorpus**: `boolean`

#### lengthSeconds

> **lengthSeconds**: `string`

The video's duration in seconds, as a stringified number.

#### shortDescription?

> `optional` **shortDescription**: `string`

The video's description.

#### thumbnail?

> `optional` **thumbnail**: `object`

Available thumbnail resolutions for the video.

##### thumbnail.thumbnails

> **thumbnails**: `object`[]

#### title

> **title**: `string`

The video's title.

#### videoId

> **videoId**: `string`

The video ID (`v` query param / last part of the URL path).

#### viewCount?

> `optional` **viewCount**: `string`

The video's view count, as a stringified number.
