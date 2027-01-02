import { autoPlural, clamp, type SelectorListenerOptions, SelectorObserver, type SelectorObserverConstructorOptions } from "@sv443-network/userutils";
import { getFeature } from "@/config.ts";
import { emitInterface } from "@/core/interfaceEvents.ts";
import { getDomain } from "@util/domain.ts";
import { getSelector } from "@util/staticData.ts";
import { loggers } from "@util/logging.ts";
import { Logger } from "@util/Logger.ts";
import { LogLevel, type Domain, type FeatureConfig } from "@/types.ts";
import { recordObserverEvent } from "@util/perf.ts";

// !> If you came here looking for which observer to use, start out by looking at the types `SharedObserverName`, `YTMObserverName` and `YTObserverName`.
// !> Once you found a fitting observer, go to the `initObservers()` function and search for `observerName = new SelectorObserver`.
// !> Just above that line, you'll find the selector to that observer's base element, whose children will be observed using the MutationObserver API.
// !> **Make sure all your selectors start at a child of that base element!**


//#region types

/** Names of all available Observer instances across all sites. */
export type ObserverName = SharedObserverName | YTMObserverName | YTObserverName;

/** Observer names available to the site passed in the `TDomain` generic. */
export type ObserverNameByDomain<TDomain extends Domain> = SharedObserverName | (TDomain extends "ytm" ? YTMObserverName : YTObserverName);

/** Union of observer names that are available on both sites. */
export type SharedObserverName =
  | "body"                 // the entire <body> element
  | "bytmDialogContainer"; // the container for all BytmDialog instances

/** Union of YTM-only observer names. */
export type YTMObserverName =
  | "browseResponse"         // the /channel/UC... page
  | "searchPage"             // the search page
  | "navBar"                 // the navigation / title bar at the top of the page
  | "mainPanel"              // the main content panel - includes things like the video element
  | "sideBar"                // the sidebar on the left side of the page
  | "sidePanel"              // the side panel on the right side of the /watch page
  | "playerBar"              // media controls bar at the bottom of the page
  | "playerBarInfo"          // song title, artist, album, etc. inside the player bar
  | "playerBarMiddleButtons" // the buttons inside the player bar (like, dislike, lyrics, etc.)
  | "playerBarRightControls" // the controls on the right side of the player bar (volume, repeat, shuffle, etc.)
  | "popupContainer";        // the container for popups (e.g. the queue popup)

/** Union of YT-only observer names. */
export type YTObserverName =
  | "ytMasthead"       // the masthead (title bar) at the top of the page
  | "ytGuide"          // the left sidebar menu
  | "ytdBrowse"        // channel pages for example
  | "ytAppHeader"      // header of the page
  | "ytWatchFlexy"     // the main content of the /watch page
  | "ytWatchMetadata"  // the metadata section of the /watch page
  | "ytPopupContainer";// container for all popup elements like <tp-yt-iron-dropdown>

//#region vars

/** Global SelectorObserver instances usable throughout the script for improved performance */
export const globservers = {} as Record<ObserverName, SelectorObserver>;
/** Whether all observers have been initialized */
export let globserversReady = false;

//#region add listener func

/**
 * Interface function for adding listeners to the {@linkcode globservers}  
 * If the observers haven't been initialized yet, the function will queue calls until the `bytm:observersReady` event is emitted
 * @param selector Relative to the observer's root element, so the selector can only start at of the root element's children at the earliest!
 * @param options Options for the listener
 * @template TElem The type of the element that the listener will be attached to. If set to `0`, the default type `HTMLElement` will be used.
 * @template TDomain This restricts which observers are available with the current domain
 */
export function addSelectorListener<
  TElem extends HTMLElement | 0 = HTMLElement,
  TDomain extends Domain = "ytm"
> (
  observerName: ObserverNameByDomain<TDomain>,
  selector: string,
  options: SelectorListenerOptions<
    TElem extends 0
      ? HTMLElement
      : TElem
  >,
) {
  try {
    if(!globserversReady) {
      window.addEventListener("bytm:observersReady", () => addSelectorListener(observerName, selector, options), { once: true });
      return;
    }
    globservers[observerName].addListener(selector, options);
  }
  catch(err) {
    loggers.observer.error(`Couldn't add listener to globserver "${observerName}":`, err);
  }
}

/** Returns a proxy function that enables and bootstraps the SelectorObserver instance. */
function getEnableObsFn(observerName: ObserverName): () => void {
  return () => {
    const observer = globservers[observerName];
    observer.enable();
    loggers.observer.log(`Enabled SelectorObserver instance "${observerName}" with base element:`, observer.baseElement);
  };
}

//#region init

/** Call after DOM load to initialize all SelectorObserver instances */
export function initObservers(cfg: FeatureConfig) {
  /** Options that are applied to every SelectorObserver instance */
  const defaultObserverOptions = {
    disableOnNoListeners: false, // important because of strict init order
    enableOnAddListener: false,  // ^
    defaultDebounce: cfg.defaultObserverDebounce,
    defaultDebounceType: "immediate",
  } satisfies Required<Pick<SelectorObserverConstructorOptions, "disableOnNoListeners" | "enableOnAddListener" | "defaultDebounce" | "defaultDebounceType">>;

  /**
   * Hooks into the {@linkcode globservers} events `"checked"` and `"found"` to update the performance report using {@linkcode recordObserverEvent()}, and log a line to the console if the feature `verboseObservers` is on.
   * @param name The unique name of the instance.
   * @param obs A reference to the instance, if it hasn't already been added to {@linkcode globservers}.
   */
  const hookObserverEvents = (name: ObserverName, obs?: SelectorObserver) => {
    if(!obs)
      obs = globservers[name];
    if(!obs)
      throw new TypeError(`Couldn't find globserver instance with the name "${name}" in initObservers():hookObserverEvents()`);

    const baseElem = typeof obs.baseElement === "string"
      ? `"${obs.baseElement}"`
      : Logger.serializeElement(obs.baseElement);

    // re-enable performance flags after initialization is done:
    if(!obs.isEnabled()) {
      obs.once("enabled", () => {
        obs.setOption("disableOnNoListeners", true);
        obs.setOption("enableOnAddListener", true);
      });
    }

    obs.on("checked", () => {
      if(getFeature("verboseObservers"))
        loggers.debug.log(`SelectorObserver with name "${name}" and base element ${baseElem} is checking for elements.`, LogLevel.Info);
      recordObserverEvent(name, "checked");
    });
    obs.on("found", (data) => {
      const elements = data.elements instanceof NodeList ? [...data.elements].map(e => Logger.serializeElement(e)) : [Logger.serializeElement(data.elements)];
      if(getFeature("verboseObservers"))
        loggers.debug.info(`SelectorObserver with name "${name}" and base element ${baseElem} found ${elements.length} ${autoPlural("element", elements)}:`, elements.join(", "), LogLevel.Info);
      recordObserverEvent(name, "found", elements.length);
    });
  };

  try {
    //#region # both sites

    //#region body
    // -> the entire <body> element - use sparingly due to performance impacts!
    //    enabled immediately
    globservers.body = new SelectorObserver(document.body, {
      ...defaultObserverOptions,
      defaultDebounce: clamp(defaultObserverOptions.defaultDebounce, 100, 500),
      subtree: false,
    });

    hookObserverEvents("body");
    globservers.body.enable();

    //#region bytmDialogContainer
    // -> the container for all BytmDialog instances
    //    enabled immediately
    const bytmDialogContainerSelector = getSelector("observer", "bytmDialogContainer");
    globservers.bytmDialogContainer = new SelectorObserver(bytmDialogContainerSelector, {
      ...defaultObserverOptions,
      defaultDebounce: Math.floor(defaultObserverOptions.defaultDebounce / 1.5),
      subtree: true,
    });

    hookObserverEvents("bytmDialogContainer");
    globservers.bytmDialogContainer.enable();

    switch(getDomain()) {
    case "ytm": {
      //#region # YTM only

      //#region browseResponse
      // -> for example the /channel/UC... page
      //    enabled by "body"
      const browseResponseSelector = getSelector("observer", "browseResponse");
      globservers.browseResponse = new SelectorObserver(browseResponseSelector, {
        ...defaultObserverOptions,
        defaultDebounce: clamp(Math.floor(defaultObserverOptions.defaultDebounce / 2), 50, 1000),
        subtree: true,
      });

      hookObserverEvents("browseResponse");
      globservers.body.addListener(browseResponseSelector, {
        listener: getEnableObsFn("browseResponse"),
      });

      //#region searchPage
      // -> the search page
      //    enabled by "body"
      const searchPageSelector = getSelector("observer", "searchPage");
      globservers.searchPage = new SelectorObserver(searchPageSelector, {
        ...defaultObserverOptions,
        subtree: true,
      });

      hookObserverEvents("searchPage");
      globservers.body.addListener(searchPageSelector, {
        listener: getEnableObsFn("searchPage"),
      });

      //#region navBar
      // -> the navigation / title bar at the top of the page
      //    enabled by "body"
      const navBarSelector = getSelector("observer", "navBar");
      globservers.navBar = new SelectorObserver(navBarSelector, {
        ...defaultObserverOptions,
        subtree: false,
      });

      hookObserverEvents("navBar");
      globservers.body.addListener(navBarSelector, {
        listener: getEnableObsFn("navBar"),
      });

      //#region mainPanel
      // -> the main content panel - includes things like the video element
      //    enabled by "body"
      const mainPanelSelector = getSelector("observer", "mainPanel");
      globservers.mainPanel = new SelectorObserver(mainPanelSelector, {
        ...defaultObserverOptions,
        subtree: true,
      });

      hookObserverEvents("mainPanel");
      globservers.body.addListener(mainPanelSelector, {
        listener: getEnableObsFn("mainPanel"),
      });

      //#region sideBar
      // -> the sidebar on the left side of the page
      //    enabled by "body"
      const sidebarSelector = getSelector("observer", "sideBar");
      globservers.sideBar = new SelectorObserver(sidebarSelector, {
        ...defaultObserverOptions,
        attributes: true,
        childList: true,
        subtree: true,
      });

      hookObserverEvents("sideBar");
      globservers.body.addListener(sidebarSelector, {
        listener: getEnableObsFn("sideBar"),
      });

      //#region sidePanel
      // -> the side panel on the right side of the /watch page
      //    enabled by "body"
      const sidePanelSelector = getSelector("observer", "sidePanel");
      globservers.sidePanel = new SelectorObserver(sidePanelSelector, {
        ...defaultObserverOptions,
        subtree: true,
      });

      hookObserverEvents("sidePanel");
      globservers.body.addListener(sidePanelSelector, {
        listener: getEnableObsFn("sidePanel"),
      });

      //#region playerBar
      // -> media controls bar at the bottom of the page
      //    enabled by "body"
      const playerBarSelector = getSelector("observer", "playerBar");
      globservers.playerBar = new SelectorObserver(playerBarSelector, {
        ...defaultObserverOptions,
      });

      hookObserverEvents("playerBar");
      globservers.body.addListener(playerBarSelector, {
        listener: () => {
          globservers.playerBar.enable();
        },
      });

      //#region playerBarInfo
      // -> song title, artist, album, etc. inside the player bar
      //    enabled by "playerBar"
      const playerBarInfoSelector = getSelector("observer", "playerBarInfo");
      globservers.playerBarInfo = new SelectorObserver(playerBarInfoSelector, {
        ...defaultObserverOptions,
        attributes: true,
        attributeFilter: ["title"],
      });

      hookObserverEvents("playerBarInfo");
      globservers.playerBar.addListener(playerBarInfoSelector, {
        listener: getEnableObsFn("playerBarInfo"),
      });

      //#region playerBarMiddleButtons
      // -> the buttons inside the player bar (like, dislike, lyrics, etc.)
      //    enabled by "playerBar"
      const playerBarMiddleButtonsSelector = getSelector("observer", "playerBarMiddleButtons");
      globservers.playerBarMiddleButtons = new SelectorObserver(playerBarMiddleButtonsSelector, {
        ...defaultObserverOptions,
        subtree: true,
      });

      hookObserverEvents("playerBarMiddleButtons");
      globservers.playerBar.addListener(playerBarMiddleButtonsSelector, {
        listener: getEnableObsFn("playerBarMiddleButtons"),
      });

      //#region playerBarRightControls
      // -> the controls on the right side of the player bar (volume, repeat, shuffle, etc.)
      //    enabled by "playerBar"
      const playerBarRightControls = getSelector("observer", "playerBarRightControls");
      globservers.playerBarRightControls = new SelectorObserver(playerBarRightControls, {
        ...defaultObserverOptions,
        subtree: true,
      });

      hookObserverEvents("playerBarRightControls");
      globservers.playerBar.addListener(playerBarRightControls, {
        listener: getEnableObsFn("playerBarRightControls"),
      });

      //#region popupContainer
      // -> the container for popups (e.g. the queue popup)
      //    enabled by "body"
      const popupContainerSelector = getSelector("observer", "popupContainer");
      globservers.popupContainer = new SelectorObserver(popupContainerSelector, {
        ...defaultObserverOptions,
        subtree: true,
      });

      hookObserverEvents("popupContainer");
      globservers.body.addListener(popupContainerSelector, {
        listener: getEnableObsFn("popupContainer"),
      });

      break;
    }
    case "yt": {
      //#region # YT only

      //#region ytGuide
      // -> the left sidebar menu
      //    enabled by "body"
      const ytGuideSelector = getSelector("observer", "ytGuide");
      globservers.ytGuide = new SelectorObserver(ytGuideSelector, {
        ...defaultObserverOptions,
        subtree: true,
      });

      hookObserverEvents("ytGuide");
      globservers.body.addListener(ytGuideSelector, {
        listener: getEnableObsFn("ytGuide"),
      });

      //#region ytdBrowse
      // -> channel pages for example
      //    enabled by "body"
      const ytdBrowseSelector = getSelector("observer", "ytdBrowse");
      globservers.ytdBrowse = new SelectorObserver(ytdBrowseSelector, {
        ...defaultObserverOptions,
        subtree: true,
      });

      hookObserverEvents("ytdBrowse");
      globservers.body.addListener(ytdBrowseSelector, {
        listener: getEnableObsFn("ytdBrowse"),
      });

      //#region ytAppHeader
      // -> header of the page
      //    enabled by "ytdBrowse"
      const ytAppHeaderSelector = getSelector("observer", "ytAppHeader");
      globservers.ytAppHeader = new SelectorObserver(ytAppHeaderSelector, {
        ...defaultObserverOptions,
        defaultDebounce: Math.floor(defaultObserverOptions.defaultDebounce / 2),
        subtree: true,
      });

      hookObserverEvents("ytAppHeader");
      globservers.ytdBrowse.addListener(ytAppHeaderSelector, {
        listener: getEnableObsFn("ytAppHeader"),
      });

      //#region ytWatchFlexy
      // -> the main content of the /watch page
      //    enabled by "body"
      const ytWatchFlexySelector = getSelector("observer", "ytWatchFlexy");
      globservers.ytWatchFlexy = new SelectorObserver(ytWatchFlexySelector, {
        ...defaultObserverOptions,
        defaultDebounce: clamp(Math.floor(defaultObserverOptions.defaultDebounce * 3), 100, 300),
        subtree: true,
      });

      hookObserverEvents("ytWatchFlexy");
      globservers.body.addListener(ytWatchFlexySelector, {
        listener: getEnableObsFn("ytWatchFlexy"),
      });

      //#region ytWatchMetadata
      // -> the metadata section of the /watch page (title, channel, views, description, buttons, etc. but not comments)
      //    enabled by "ytWatchFlexy"
      const ytWatchMetadataSelector = getSelector("observer", "ytWatchMetadata");
      globservers.ytWatchMetadata = new SelectorObserver(ytWatchMetadataSelector, {
        ...defaultObserverOptions,
        subtree: true,
      });

      hookObserverEvents("ytWatchMetadata");
      globservers.ytWatchFlexy.addListener(ytWatchMetadataSelector, {
        listener: getEnableObsFn("ytWatchMetadata"),
      });

      //#region ytMasthead
      // -> the masthead (title bar) at the top of the page
      //    enabled by "body"
      const mastheadSelector = getSelector("observer", "ytMasthead");
      globservers.ytMasthead = new SelectorObserver(mastheadSelector, {
        ...defaultObserverOptions,
        subtree: true,
      });

      hookObserverEvents("ytMasthead");
      globservers.body.addListener(mastheadSelector, {
        listener: getEnableObsFn("ytMasthead"),
      });

      //#region ytPopupContainer
      // -> the popup container that holds all elements like <tp-yt-iron-dropdown>
      //    enabled by "body"
      const popupContainerSelector = getSelector("observer", "ytPopupContainer");
      globservers.ytPopupContainer = new SelectorObserver(popupContainerSelector, {
        ...defaultObserverOptions,
        subtree: true,
      });

      hookObserverEvents("ytPopupContainer");
      globservers.body.addListener(popupContainerSelector, {
        listener: getEnableObsFn("ytPopupContainer"),
      });
    }
    }

    //#region finalize

    globserversReady = true;
    emitInterface("bytm:observersReady");
  }
  catch(err) {
    loggers.observer.error("Failed to initialize observers:", err);
  }
}
