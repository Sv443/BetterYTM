[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/dialogs/prompt](../README.md) / PromptDialog

# Class: PromptDialog

Defined in: [src/dialogs/prompt.ts:90](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/dialogs/prompt.ts#L90)

This is a custom dialog to emulate and enhance the behavior of the native `confirm()`, `alert()`, and `prompt()` functions.  
It supports various customizations - see [`()`](../functions/showPrompt.md) for details.

## Extends

- [`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md)

## Constructors

### Constructor

> **new PromptDialog**(`props`): `PromptDialog`

Defined in: [src/dialogs/prompt.ts:92](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/dialogs/prompt.ts#L92)

#### Parameters

##### props

[`PromptDialogRenderProps`](../type-aliases/PromptDialogRenderProps.md)

#### Returns

`PromptDialog`

#### Overrides

[`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md).[`constructor`](../../../components/BytmDialog/classes/BytmDialog.md#constructor)

## Properties

### \[toStringTag\]

> `readonly` **\[toStringTag\]**: `"BytmDialog"` = `"BytmDialog"`

Defined in: [src/components/BytmDialog.ts:77](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/components/BytmDialog.ts#L77)

Lets low-level modules like the Logger recognize a dialog without having to import this class

#### Inherited from

[`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md).[`[toStringTag]`](../../../components/BytmDialog/classes/BytmDialog.md#tostringtag)

***

### catchUpMemory

> `protected` **catchUpMemory**: `Map`\<`PropertyKey`, `unknown`[]\>

Defined in: node\_modules/.pnpm/@sv443-network+coreutils@3.9.0/node\_modules/@sv443-network/coreutils/dist/lib/NanoEmitter.d.ts:23

Stores the last arguments for each event listed in `catchUpEvents`

#### Inherited from

[`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md).[`catchUpMemory`](../../../components/BytmDialog/classes/BytmDialog.md#catchupmemory)

***

### dialogMounted

> `protected` **dialogMounted**: `boolean` = `false`

Defined in: [src/components/BytmDialog.ts:83](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/components/BytmDialog.ts#L83)

#### Inherited from

[`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md).[`dialogMounted`](../../../components/BytmDialog/classes/BytmDialog.md#dialogmounted)

***

### dialogOpen

> `protected` **dialogOpen**: `boolean` = `false`

Defined in: [src/components/BytmDialog.ts:82](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/components/BytmDialog.ts#L82)

#### Inherited from

[`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md).[`dialogOpen`](../../../components/BytmDialog/classes/BytmDialog.md#dialogopen)

***

### emitterOptions

> `protected` **emitterOptions**: `object`

Defined in: node\_modules/.pnpm/@sv443-network+coreutils@3.9.0/node\_modules/@sv443-network/coreutils/dist/lib/NanoEmitter.d.ts:21

#### catchUpEvents?

> `optional` **catchUpEvents**: `PropertyKey`[]

When provided, the emitter will remember the last arguments of each listed event.  
Any listener attached via `on()` or `once()` after the event has already fired will  
be immediately called / resolved with the cached arguments (catch-up behaviour).  
Only works for emissions that go through the public `emit()` or the protected `emitEvent()` method.

#### publicEmit?

> `optional` **publicEmit**: `boolean`

If set to true, allows emitting events through the public method emit()

#### Inherited from

[`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md).[`emitterOptions`](../../../components/BytmDialog/classes/BytmDialog.md#emitteroptions)

***

### events

> `protected` `readonly` **events**: `Emitter`\<[`BytmDialogEvents`](../../../components/BytmDialog/interfaces/BytmDialogEvents.md)\>

Defined in: node\_modules/.pnpm/@sv443-network+coreutils@3.9.0/node\_modules/@sv443-network/coreutils/dist/lib/NanoEmitter.d.ts:19

The nanoevents emitter instance used internally.  
⚠️ You should use the protected method `emitEvent()` instead of emitting directly through this, as it updates the catch-up memory for any events listed in `catchUpEvents`. Only use `this.events.emit()` if you're not using `catchUpEvents` or are doing manual memory management.

#### Inherited from

[`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md).[`events`](../../../components/BytmDialog/classes/BytmDialog.md#events)

***

### eventUnsubscribes

> `protected` **eventUnsubscribes**: `Unsubscribe`[]

Defined in: node\_modules/.pnpm/@sv443-network+coreutils@3.9.0/node\_modules/@sv443-network/coreutils/dist/lib/NanoEmitter.d.ts:20

#### Inherited from

[`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md).[`eventUnsubscribes`](../../../components/BytmDialog/classes/BytmDialog.md#eventunsubscribes)

***

### id

> `readonly` **id**: `string`

Defined in: [src/components/BytmDialog.ts:80](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/components/BytmDialog.ts#L80)

#### Inherited from

[`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md).[`id`](../../../components/BytmDialog/classes/BytmDialog.md#id)

***

### options

> `readonly` **options**: `object`

Defined in: [src/components/BytmDialog.ts:79](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/components/BytmDialog.ts#L79)

#### closeBtnEnabled

> **closeBtnEnabled**: `boolean` = `true`

Whether the close button should be enabled - defaults to true

#### closeOnBgClick

> **closeOnBgClick**: `boolean` = `true`

Whether the dialog should close when the background is clicked - defaults to true

#### closeOnEscPress

> **closeOnEscPress**: `boolean` = `true`

Whether the dialog should close when the escape key is pressed - defaults to true

#### destroyOnClose

> **destroyOnClose**: `boolean` = `false`

Whether the dialog should be destroyed when it's closed - defaults to false

#### height

> **height**: `number`

Target and max height of the dialog in pixels

#### id

> **id**: `string`

ID that gets added to child element IDs - has to be unique and conform to HTML ID naming rules!

#### removeListenersOnDestroy

> **removeListenersOnDestroy**: `boolean` = `true`

Whether all listeners should be removed when the dialog is destroyed - defaults to true

#### renderBody()

> **renderBody**: (`dialog`) => `HTMLElement` \| `Promise`\<`HTMLElement`\>

Called to render the body of the dialog

##### Parameters

###### dialog

[`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md)

##### Returns

`HTMLElement` \| `Promise`\<`HTMLElement`\>

#### renderFooter()?

> `optional` **renderFooter**: (`dialog`) => `HTMLElement` \| `Promise`\<`HTMLElement`\>

Called to render the footer of the dialog - leave undefined for no footer

##### Parameters

###### dialog

[`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md)

##### Returns

`HTMLElement` \| `Promise`\<`HTMLElement`\>

#### renderHeader()?

> `optional` **renderHeader**: (`dialog`) => `HTMLElement` \| `Promise`\<`HTMLElement`\>

Called to render the header of the dialog - leave undefined for a blank header

##### Parameters

###### dialog

[`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md)

##### Returns

`HTMLElement` \| `Promise`\<`HTMLElement`\>

#### small?

> `optional` **small**: `boolean`

Whether the dialog should have a smaller overall appearance - defaults to false

#### smallHeader

> **smallHeader**: `boolean` = `false`

#### unmountOnClose

> **unmountOnClose**: `boolean` = `true`

Whether the dialog should be unmounted when it's closed - defaults to true - superseded by destroyOnClose

#### verticalAlign

> **verticalAlign**: `string` = `"center"`

Where to align or anchor the dialog vertically - defaults to "center"

#### width

> **width**: `number`

Target and max width of the dialog in pixels

#### Inherited from

[`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md).[`options`](../../../components/BytmDialog/classes/BytmDialog.md#options)

***

### type

> `readonly` **type**: `"alert"` \| `"prompt"` \| `"confirm"`

Defined in: [src/dialogs/prompt.ts:91](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/dialogs/prompt.ts#L91)

## Methods

### attachListeners()

> `protected` **attachListeners**(`bgElem`): `void`

Defined in: [src/components/BytmDialog.ts:361](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/components/BytmDialog.ts#L361)

Called on every [`()`](../../../components/BytmDialog/classes/BytmDialog.md#mount) to attach all generic event listeners

#### Parameters

##### bgElem

`HTMLElement`

#### Returns

`void`

#### Inherited from

[`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md).[`attachListeners`](../../../components/BytmDialog/classes/BytmDialog.md#attachlisteners)

***

### close()

> **close**(`e?`): `void`

Defined in: [src/components/BytmDialog.ts:228](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/components/BytmDialog.ts#L228)

Closes the dialog - prevents default action and immediate propagation of the passed event

#### Parameters

##### e?

`MouseEvent` | `KeyboardEvent`

#### Returns

`void`

#### Inherited from

[`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md).[`close`](../../../components/BytmDialog/classes/BytmDialog.md#close)

***

### consumePromptStringGen()

> `protected` **consumePromptStringGen**(`curPromptType`, `stringGen?`, `fallback?`): `Promise`\<`string`\>

Defined in: [src/dialogs/prompt.ts:278](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/dialogs/prompt.ts#L278)

Converts a [`PromptStringGen`](../type-aliases/PromptStringGen.md) (stringifiable value or sync or async function that returns a stringifiable value) to a string - uses [`fallback`](#consumepromptstringgen) as a fallback

#### Parameters

##### curPromptType

`"alert"` | `"prompt"` | `"confirm"`

##### stringGen?

[`PromptStringGen`](../type-aliases/PromptStringGen.md)

##### fallback?

`Stringifiable`

#### Returns

`Promise`\<`string`\>

***

### destroy()

> **destroy**(): `void`

Defined in: [src/components/BytmDialog.ts:272](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/components/BytmDialog.ts#L272)

Clears the DOM of the dialog and removes all event listeners

#### Returns

`void`

#### Inherited from

[`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md).[`destroy`](../../../components/BytmDialog/classes/BytmDialog.md#destroy)

***

### emit()

> **emit**\<`TKey`\>(`event`, ...`args`): `boolean`

Defined in: node\_modules/.pnpm/@sv443-network+coreutils@3.9.0/node\_modules/@sv443-network/coreutils/dist/lib/NanoEmitter.d.ts:33

Emits an event on this instance.  
- ⚠️ Needs `publicEmit` to be set to true in the NanoEmitter constructor or super() call!

#### Type Parameters

##### TKey

`TKey` *extends* keyof [`BytmDialogEvents`](../../../components/BytmDialog/interfaces/BytmDialogEvents.md)

#### Parameters

##### event

`TKey`

The event to emit

##### args

...`Parameters`\<[`BytmDialogEvents`](../../../components/BytmDialog/interfaces/BytmDialogEvents.md)\[`TKey`\]\>

The arguments to pass to the event listeners

#### Returns

`boolean`

Returns true if `publicEmit` is true and the event was emitted successfully

#### Inherited from

[`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md).[`emit`](../../../components/BytmDialog/classes/BytmDialog.md#emit)

***

### emitEvent()

> `protected` **emitEvent**\<`TKey`\>(`event`, ...`args`): `void`

Defined in: node\_modules/.pnpm/@sv443-network+coreutils@3.9.0/node\_modules/@sv443-network/coreutils/dist/lib/PicoEmitter.d.ts:56

Emits an event on this instance.  
You should use this over `this.events.emit()` in subclasses as it updates the catch-up memory for any event listed in `catchUpEvents`, so that listeners attached after emitting can still receive the latest value.

#### Type Parameters

##### TKey

`TKey` *extends* keyof [`BytmDialogEvents`](../../../components/BytmDialog/interfaces/BytmDialogEvents.md)

#### Parameters

##### event

`TKey`

##### args

...`Parameters`\<[`BytmDialogEvents`](../../../components/BytmDialog/interfaces/BytmDialogEvents.md)\[`TKey`\]\>

#### Returns

`void`

#### Inherited from

[`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md).[`emitEvent`](../../../components/BytmDialog/classes/BytmDialog.md#emitevent)

***

### emitResolve()

> **emitResolve**(`val`): `void`

Defined in: [src/dialogs/prompt.ts:117](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/dialogs/prompt.ts#L117)

Emits the "resolve" event with the specified value. Should be called every time the dialog is about to be closed.

#### Parameters

##### val

[`PromptDialogResolveVal`](../type-aliases/PromptDialogResolveVal.md)

#### Returns

`void`

***

### focusOnRender()

> `protected` **focusOnRender**(): `void`

Defined in: [src/dialogs/prompt.ts:285](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/dialogs/prompt.ts#L285)

Called on render to focus on the confirm or cancel button or text input, depending on prompt type

#### Returns

`void`

***

### getDialogContent()

> `protected` **getDialogContent**(): `Promise`\<`HTMLDivElement`\>

Defined in: [src/components/BytmDialog.ts:380](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/components/BytmDialog.ts#L380)

Returns the dialog content element and all its children

#### Returns

`Promise`\<`HTMLDivElement`\>

#### Inherited from

[`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md).[`getDialogContent`](../../../components/BytmDialog/classes/BytmDialog.md#getdialogcontent)

***

### getInputValue()

> **getInputValue**(): `string` \| `null` \| `undefined`

Defined in: [src/dialogs/prompt.ts:122](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/dialogs/prompt.ts#L122)

Returns the current value of the text input field if the dialog type is "prompt", null if it's empty, and undefined for other dialog types.

#### Returns

`string` \| `null` \| `undefined`

***

### isMounted()

> **isMounted**(): `boolean`

Defined in: [src/components/BytmDialog.ts:176](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/components/BytmDialog.ts#L176)

Returns true if the dialog is currently mounted

#### Returns

`boolean`

#### Inherited from

[`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md).[`isMounted`](../../../components/BytmDialog/classes/BytmDialog.md#ismounted)

***

### isOpen()

> **isOpen**(): `boolean`

Defined in: [src/components/BytmDialog.ts:265](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/components/BytmDialog.ts#L265)

Returns true if the dialog is currently open

#### Returns

`boolean`

#### Inherited from

[`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md).[`isOpen`](../../../components/BytmDialog/classes/BytmDialog.md#isopen)

***

### mount()

> **mount**(): `Promise`\<`void` \| `HTMLDivElement`\>

Defined in: [src/components/BytmDialog.ts:109](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/components/BytmDialog.ts#L109)

Call after DOMContentLoaded to pre-render the dialog and invisibly mount it in the DOM

#### Returns

`Promise`\<`void` \| `HTMLDivElement`\>

#### Inherited from

[`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md).[`mount`](../../../components/BytmDialog/classes/BytmDialog.md#mount)

***

### on()

> **on**\<`TKey`\>(`event`, `cb`): () => `void`

Defined in: node\_modules/.pnpm/@sv443-network+coreutils@3.9.0/node\_modules/@sv443-network/coreutils/dist/lib/PicoEmitter.d.ts:79

Subscribes to an event and calls the callback when it's emitted.  
If the event has already been emitted and is listed in `catchUpEvents`, the callback will be called immediately with the latest emitted arguments (catch-up behaviour).

#### Type Parameters

##### TKey

`TKey` *extends* keyof [`BytmDialogEvents`](../../../components/BytmDialog/interfaces/BytmDialogEvents.md)

#### Parameters

##### event

The event to subscribe to. Use `as "_"` in case your event names aren't thoroughly typed (like when using a template literal, e.g. `event-${val}` as "_")

`TKey` | `"_"`

##### cb

[`BytmDialogEvents`](../../../components/BytmDialog/interfaces/BytmDialogEvents.md)\[`TKey`\]

#### Returns

Returns a function that can be called to unsubscribe the event listener

> (): `void`

##### Returns

`void`

#### Example

```ts
```ts  
const emitter = new PicoEmitter<{  
  foo: (bar: string) => void;  
}>({  
  publicEmit: true,  
});  
 
let i = 0;  
const unsub = emitter.on("foo", (bar) => {  
  // unsubscribe after 10 events:  
  if(++i === 10) unsub();  
  console.log(bar);  
});  
 
emitter.emit("foo", "bar");  
```
```

#### Inherited from

[`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md).[`on`](../../../components/BytmDialog/classes/BytmDialog.md#on)

***

### once()

> **once**\<`TKey`\>(`event`, `cb?`): `Promise`\<`Parameters`\<[`BytmDialogEvents`](../../../components/BytmDialog/interfaces/BytmDialogEvents.md)\[`TKey`\]\>\>

Defined in: node\_modules/.pnpm/@sv443-network+coreutils@3.9.0/node\_modules/@sv443-network/coreutils/dist/lib/PicoEmitter.d.ts:99

Subscribes to an event and calls the callback or resolves the Promise only once when it's emitted.  
If the event has already been emitted and is listed in `catchUpEvents`, the callback will be called immediately with the latest emitted arguments (catch-up behaviour).

#### Type Parameters

##### TKey

`TKey` *extends* keyof [`BytmDialogEvents`](../../../components/BytmDialog/interfaces/BytmDialogEvents.md)

#### Parameters

##### event

The event to subscribe to. Use `as "_"` in case your event names aren't thoroughly typed (like when using a template literal, e.g. `event-${val}` as "_")

`"_"` | `TKey`

##### cb?

[`BytmDialogEvents`](../../../components/BytmDialog/interfaces/BytmDialogEvents.md)\[`TKey`\]

The callback to call when the event is emitted - if provided or not, the returned Promise will resolve with the event arguments

#### Returns

`Promise`\<`Parameters`\<[`BytmDialogEvents`](../../../components/BytmDialog/interfaces/BytmDialogEvents.md)\[`TKey`\]\>\>

Returns a Promise that resolves with the event arguments when the event is emitted

#### Example

```ts
```ts  
const emitter = new PicoEmitter<{  
  foo: (bar: string) => void;  
}>();  
 
// Promise syntax:  
const [bar] = await emitter.once("foo");  
console.log(bar);  
 
// Callback syntax:  
emitter.once("foo", (bar) => console.log(bar));  
```
```

#### Inherited from

[`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md).[`once`](../../../components/BytmDialog/classes/BytmDialog.md#once)

***

### onMulti()

> **onMulti**\<`TEvt`\>(`options`): `Unsubscribe`

Defined in: node\_modules/.pnpm/@sv443-network+coreutils@3.9.0/node\_modules/@sv443-network/coreutils/dist/lib/PicoEmitter.d.ts:116

Allows subscribing to multiple events and calling the callback only when one of, all of, or a subset of the events are emitted, either continuously or only once.  
If any of the events have already been emitted and are listed in `catchUpEvents`, the callback will be called immediately if the criteria are met, with the latest emitted arguments (catch-up behaviour).

#### Type Parameters

##### TEvt

`TEvt` *extends* keyof [`BytmDialogEvents`](../../../components/BytmDialog/interfaces/BytmDialogEvents.md)

#### Parameters

##### options

An object or array of objects with the following properties:  
`callback` (required) is the function that will be called when the conditions are met.  
 
Set `once` to true to call the callback only once for the first event (or set of events) that match the criteria, then stop listening.  
If `signal` is provided, the subscription will be canceled when the given signal is aborted.  
 
If `oneOf` is used, the callback will be called when any of the matching events are emitted.  
If `allOf` is used, the callback will be called after all of the matching events are emitted at least once, then any time any of them are emitted.  
If both `oneOf` and `allOf` are used together, the callback will be called when any of the `oneOf` events are emitted AND all of the `allOf` events have been emitted at least once.  
At least one of `oneOf` or `allOf` must be provided.

`PicoEmitterOnMultiOptions`\<[`BytmDialogEvents`](../../../components/BytmDialog/interfaces/BytmDialogEvents.md), keyof BytmDialogEvents\> | `PicoEmitterOnMultiOptions`\<[`BytmDialogEvents`](../../../components/BytmDialog/interfaces/BytmDialogEvents.md), keyof BytmDialogEvents\>[]

#### Returns

`Unsubscribe`

Returns a function that can be called to unsubscribe all listeners created by this call. Alternatively, pass an `AbortSignal` to all options objects to achieve the same effect or for finer control.

#### Inherited from

[`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md).[`onMulti`](../../../components/BytmDialog/classes/BytmDialog.md#onmulti)

***

### open()

> **open**(`e?`): `Promise`\<`void` \| `HTMLElement`\>

Defined in: [src/components/BytmDialog.ts:186](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/components/BytmDialog.ts#L186)

Opens the dialog - also mounts it if it hasn't been mounted yet  
Prevents default action and immediate propagation of the passed event

#### Parameters

##### e?

`MouseEvent` | `KeyboardEvent`

#### Returns

`Promise`\<`void` \| `HTMLElement`\>

#### Inherited from

[`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md).[`open`](../../../components/BytmDialog/classes/BytmDialog.md#open)

***

### remount()

> **remount**(): `Promise`\<`void`\>

Defined in: [src/components/BytmDialog.ts:168](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/components/BytmDialog.ts#L168)

Clears the DOM of the dialog and then renders it again

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md).[`remount`](../../../components/BytmDialog/classes/BytmDialog.md#remount)

***

### removeBgInert()

> `protected` **removeBgInert**(): `void`

Defined in: [src/components/BytmDialog.ts:315](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/components/BytmDialog.ts#L315)

Sets this dialog and the body to be inert and makes sure the top-most dialog is not inert. If no other dialogs are open, the body is not set to be inert.

#### Returns

`void`

#### Inherited from

[`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md).[`removeBgInert`](../../../components/BytmDialog/classes/BytmDialog.md#removebginert)

***

### renderBody()

> `protected` **renderBody**(`__namedParameters`): `Promise`\<`HTMLDivElement`\>

Defined in: [src/dialogs/prompt.ts:136](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/dialogs/prompt.ts#L136)

#### Parameters

##### \_\_namedParameters

[`PromptDialogRenderProps`](../type-aliases/PromptDialogRenderProps.md)

#### Returns

`Promise`\<`HTMLDivElement`\>

***

### renderFooter()

> `protected` **renderFooter**(`__namedParameters`): `Promise`\<`HTMLDivElement`\>

Defined in: [src/dialogs/prompt.ts:187](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/dialogs/prompt.ts#L187)

#### Parameters

##### \_\_namedParameters

[`PromptDialogRenderProps`](../type-aliases/PromptDialogRenderProps.md)

#### Returns

`Promise`\<`HTMLDivElement`\>

***

### renderHeader()

> `protected` **renderHeader**(`__namedParameters`): `Promise`\<`HTMLDivElement`\>

Defined in: [src/dialogs/prompt.ts:128](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/dialogs/prompt.ts#L128)

#### Parameters

##### \_\_namedParameters

[`PromptDialogRenderProps`](../type-aliases/PromptDialogRenderProps.md)

#### Returns

`Promise`\<`HTMLDivElement`\>

***

### setBgInert()

> `protected` **setBgInert**(): `void`

Defined in: [src/components/BytmDialog.ts:338](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/components/BytmDialog.ts#L338)

Sets this dialog to be not inert and the body and all other dialogs to be inert

#### Returns

`void`

#### Inherited from

[`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md).[`setBgInert`](../../../components/BytmDialog/classes/BytmDialog.md#setbginert)

***

### unmount()

> **unmount**(): `void`

Defined in: [src/components/BytmDialog.ts:147](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/components/BytmDialog.ts#L147)

Closes the dialog and clears all its contents (unmounts elements from the DOM) in preparation for a new rendering call

#### Returns

`void`

#### Inherited from

[`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md).[`unmount`](../../../components/BytmDialog/classes/BytmDialog.md#unmount)

***

### unsubscribeAll()

> **unsubscribeAll**(): `void`

Defined in: node\_modules/.pnpm/@sv443-network+coreutils@3.9.0/node\_modules/@sv443-network/coreutils/dist/lib/NanoEmitter.d.ts:35

Unsubscribes all event listeners from this instance. Also clears the event catch-up memory.

#### Returns

`void`

#### Inherited from

[`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md).[`unsubscribeAll`](../../../components/BytmDialog/classes/BytmDialog.md#unsubscribeall)

***

### getCurrentDialogId()

> `static` **getCurrentDialogId**(): `string` \| `null`

Defined in: [src/components/BytmDialog.ts:301](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/components/BytmDialog.ts#L301)

Returns the ID of the top-most dialog (the dialog that has been opened last)

#### Returns

`string` \| `null`

#### Inherited from

[`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md).[`getCurrentDialogId`](../../../components/BytmDialog/classes/BytmDialog.md#getcurrentdialogid)

***

### getOpenDialogs()

> `static` **getOpenDialogs**(): `string`[]

Defined in: [src/components/BytmDialog.ts:308](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/components/BytmDialog.ts#L308)

Returns the IDs of all currently open dialogs, top-most first

#### Returns

`string`[]

#### Inherited from

[`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md).[`getOpenDialogs`](../../../components/BytmDialog/classes/BytmDialog.md#getopendialogs)

***

### initDialogs()

> `static` **initDialogs**(): `void`

Defined in: [src/components/BytmDialog.ts:281](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/components/BytmDialog.ts#L281)

Initializes the dialog system

#### Returns

`void`

#### Inherited from

[`BytmDialog`](../../../components/BytmDialog/classes/BytmDialog.md).[`initDialogs`](../../../components/BytmDialog/classes/BytmDialog.md#initdialogs)
