import { addParent, DataStore, autoPlural, debounce, fetchAdvanced, GMStorageEngine, isDomLoaded, preloadImages, overflowVal } from "@sv443-network/userutils";
import { registerStore } from "@/core/storeRegistry.ts";
import { getFeature, getFeatures } from "@/config.ts";
import { forceEmitSiteEvent, siteEvents } from "@/siteEvents.ts";
import { addSelectorListener, globservers } from "@/observers.ts";
import { featInfo } from "@feat/featInfo.ts";
import { sanitizeArtists, sanitizeSong } from "@feat/lyricsSanitize.ts";
import { formatNumber, getBestThumbnailUrl, resourceAsString, scrollToCurrentSongInQueue } from "@util/misc.ts";
import { getResourceUrl } from "@util/resourceUrl.ts";
import { getWatchId, openInTab } from "@util/pure.ts";
import { getDomain } from "@util/domain.ts";
import { addStyleFromResource, setGlobalCssVar, preventEvents, getCurrentMediaType, getLikeDislikeBtns, getVideoTime, setInnerHtml, waitVideoElementReady } from "@util/dom.ts";
import { loggers } from "@util/logging.ts";
import { t, tp } from "@util/translations.ts";
import { onInteraction } from "@util/input.ts";
import { fetchITunesAlbumInfo, fetchVideoVotes } from "@util/xhr.ts";
import { getSelector, getString } from "@util/staticData.ts";
import { createElement } from "@util/element.ts";
import { emitInterface } from "@/core/interfaceEvents.ts";
import { compressionFormat, mode, scriptInfo } from "@/constants.ts";
import { openCfgMenu } from "@menu/menu.ts";
import { showPrompt } from "@dialog/prompt.ts";
import { createRipple } from "@comp/ripple.ts";
import { createCircularBtn } from "@comp/circularButton.ts";
import type { ITunesAlbumObj, ResourceKey, VideoVotesObj } from "@/types.ts";
import "@feat/layout.css";

//#region cfg menu btns

let logoExchanged = false, improveLogoCalled = false, bytmLogoUrl: string | undefined;

/** Adds a watermark beneath the logo */
export async function addWatermark() {
  const watermarkEl = createElement("a");
  watermarkEl.role = "button";
  watermarkEl.id = "bytm-watermark";
  watermarkEl.classList.add("style-scope", "ytmusic-nav-bar", "bytm-no-select");
  watermarkEl.textContent = scriptInfo.name;
  watermarkEl.ariaLabel = watermarkEl.title = t("open_menu_tooltip", scriptInfo.name);
  watermarkEl.tabIndex = 0;

  (async () => {
    bytmLogoUrl = await getResourceUrl(mode === "development" ? "img-logo_dev" : "img-logo");
    preloadImages([bytmLogoUrl]);

    const watermarkOpenMenu = (e: MouseEvent | KeyboardEvent) => {
      e.stopImmediatePropagation();

      if((!e.shiftKey && !e.ctrlKey) || logoExchanged)
        openCfgMenu();
      if(!logoExchanged && (e.shiftKey || e.ctrlKey))
        exchangeLogo();
    };

    onInteraction(watermarkEl, (e) => watermarkOpenMenu(e), { preventDefault: true, stopPropagation: true, capture: true });

    addSelectorListener("navBar", getSelector("layout", "navBarLogoContent"), {
      listener(logoElem) {
        logoElem.appendChild(watermarkEl);
        loggers.layout.log("Added watermark element");
      },
    });
  })();
}

/** Turns the regular `<img>`-based logo into inline SVG to be able to animate and modify parts of it */
export function improveLogo() {
  return new Promise<void>(async (resolve) => {
    try {
      if(improveLogoCalled)
        return;
      improveLogoCalled = true;

      const res = await fetchAdvanced(getString("ytm_platform_logo_svg_url"));
      const svg = await res.text();

      addSelectorListener("navBar", getSelector("layout", "navBarLogoContent"), {
        listener: (logoElem) => {
          logoElem.classList.add("bytm-mod-logo", "bytm-no-select");
          setInnerHtml(logoElem, svg);
          logoElem.querySelectorAll(getSelector("layout", "navBarLogoPath")).forEach((el) => el.classList.add("bytm-mod-logo-remove"));

          loggers.layout.log("Swapped logo to inline SVG");
          resolve();
        },
      });
    }
    catch(err) {
      loggers.layout.error("Couldn't improve logo due to an error:", err);
    }
  });
}

/** Exchanges the default YTM logo into BetterYTM's logo with a sick ash animation */
function exchangeLogo() {
  if(logoExchanged)
    return;

  addSelectorListener("navBar", ".bytm-mod-logo", {
    listener: async (logoElem) => {
      if(logoElem.classList.contains("bytm-logo-exchanged") || !bytmLogoUrl)
        return;

      logoExchanged = true;
      logoElem.classList.add("bytm-logo-exchanged");

      const newLogo = createElement("img");
      newLogo.classList.add("bytm-mod-logo-img");
      newLogo.src = bytmLogoUrl;
      if(logoElem.ariaLabel)
        newLogo.alt = logoElem.ariaLabel;

      logoElem.insertBefore(newLogo, logoElem.querySelector("svg"));

      bytmLogoUrl && document.head.querySelectorAll<HTMLLinkElement>("link[rel=\"icon\"]").forEach((e, i) => {
        if(i !== 0) {
          e.remove();
          return;
        }
        e.sizes = "48x48";
        e.type = "image/png";
        e.href = bytmLogoUrl!;
      });

      setTimeout(() => {
        logoElem.querySelectorAll(".bytm-mod-logo-remove").forEach(e => e.remove());
      }, 1000);
    },
  });
}

//#region cfg menu options

/** Called whenever the avatar popover menu exists on YTM to add a BYTM config menu button to the user menu popover */
export async function addConfigMenuOptionYTM(container: HTMLElement) {
  const cfgOptElem = createElement("div");
  cfgOptElem.classList.add("bytm-cfg-menu-option");

  const cfgOptItemElem = createElement("div");
  cfgOptItemElem.classList.add("bytm-cfg-menu-option-item");
  cfgOptItemElem.role = "button";
  cfgOptItemElem.tabIndex = 0;
  cfgOptItemElem.title = t("open_menu_tooltip", scriptInfo.name);

  onInteraction(cfgOptItemElem, async (e: MouseEvent | KeyboardEvent) => {
    const settingsBtnElem = document.querySelector<HTMLElement>(getSelector("layout", "navbarSettingsButton"));
    settingsBtnElem?.click();

    if((!e.shiftKey && !e.ctrlKey) || logoExchanged)
      openCfgMenu();
    if(!logoExchanged && (e.shiftKey || e.ctrlKey))
      exchangeLogo();
  });

  const cfgOptIconElem = createElement("img");
  cfgOptIconElem.classList.add("bytm-cfg-menu-option-icon");
  cfgOptIconElem.src = await getResourceUrl(mode === "development" ? "img-logo_dev" : "img-logo");
  cfgOptIconElem.ariaHidden = "true";

  const cfgOptTextElem = createElement("div");
  cfgOptTextElem.classList.add("bytm-cfg-menu-option-text");
  cfgOptTextElem.textContent = t("config_menu_option", scriptInfo.name);

  cfgOptItemElem.appendChild(cfgOptIconElem);
  cfgOptItemElem.appendChild(cfgOptTextElem);

  cfgOptElem.appendChild(cfgOptItemElem);

  container.appendChild(cfgOptElem);

  loggers.layout.log("Added BYTM-Configuration button to menu popover");
}

/** Called whenever the profile popover exists on YT to add a BYTM config menu button */
export async function addConfigMenuOptionYT(container: HTMLElement) {
  const cfgOptWrapperElem = createElement("div", {
    className: "bytm-yt-cfg-menu-option darkreader-ignore",
  });

  const cfgOptItemElem = createElement("div", {
    className: "bytm-yt-cfg-menu-option-item",
    role: "button",
    tabIndex: 0,
    title: t("open_menu_tooltip", scriptInfo.name),
  });

  const cfgOptImgElem = createElement("img", {
    className: "bytm-yt-cfg-menu-option-icon",
    src: await getResourceUrl(mode === "development" ? "img-logo_dev" : "img-logo"),
    ariaHidden: "true",
  });

  const cfgOptTextElem = createElement("div", {
    className: "bytm-yt-cfg-menu-option-text style-scope",
    textContent: t("config_menu_option", scriptInfo.name),
  });

  cfgOptItemElem.appendChild(cfgOptImgElem);
  cfgOptItemElem.appendChild(cfgOptTextElem);

  cfgOptWrapperElem.appendChild(cfgOptItemElem);

  container.appendChild(cfgOptWrapperElem);

  onInteraction(cfgOptItemElem, () => {
    document.querySelector<HTMLElement>(getSelector("layout", "navbarSettingsButton"))?.click(); // close popup
    openCfgMenu();
  });

  loggers.layout.log("Added BYTM-Configuration button to menu popover");
}

//#region anchor improvements

/** Adds anchors around elements and tweaks existing ones so songs are easier to open in a new tab */
export async function addAnchorImprovements() {
  try {
    await addStyleFromResource("css-anchor_improvements");
  }
  catch(err) {
    loggers.layout.error("Couldn't add anchor improvements CSS due to an error:", err);
  }

  //#region carousel shelves
  try {
    const preventDefault = (e: MouseEvent) => e.preventDefault();

    /** Adds anchor improvements to `<ytmusic-responsive-list-item-renderer>` */
    const addListItemAnchors = (items: NodeListOf<HTMLElement>) => {
      for(const item of items) {
        if(item.classList.contains("bytm-anchor-improved"))
          continue;

        item.classList.add("bytm-anchor-improved");

        const thumbnailElem = item.querySelector<HTMLElement>(getSelector("layout", "listItemLeftItems_sub_listItem"));
        const titleElem = item.querySelector<HTMLAnchorElement>(getSelector("layout", "listItemTitle_sub_listItem"));

        if(!thumbnailElem || !titleElem)
          continue;

        const anchorElem = createElement("a");
        anchorElem.classList.add("bytm-anchor", "bytm-carousel-shelf-anchor");
        anchorElem.href = titleElem?.href ?? "#";
        anchorElem.target = "_self";
        anchorElem.role = "button";

        anchorElem.addEventListener("click", preventDefault);

        addParent(thumbnailElem, anchorElem);
      }
    };

    // home page

    addSelectorListener("body", getSelector("layout", "listItem_homePage"), {
      continuous: true,
      all: true,
      listener: addListItemAnchors,
    });

    // related tab in /watch

    addSelectorListener("body", getSelector("layout", "listItem_watchPageRelated"), {
      continuous: true,
      all: true,
      listener: addListItemAnchors,
    });

    // playlists

    addSelectorListener("body", getSelector("layout", "listItem_playlists"), {
      continuous: true,
      all: true,
      listener: addListItemAnchors,
    });

    // generic shelves

    addSelectorListener("body", getSelector("layout", "listItem_genericShelves"), {
      continuous: true,
      all: true,
      listener: addListItemAnchors,
    });
  }
  catch(err) {
    loggers.layout.error("Couldn't improve carousel shelf anchors due to an error:", err);
  }

  //#region sidebar

  try {
    const addSidebarAnchors = (sidebarCont: HTMLElement) => {
      const items = sidebarCont.parentNode!.querySelectorAll<HTMLElement>(getSelector("layout", "sidebarItems_sub_sidebar"));
      improveSidebarAnchors(items);
      return items.length;
    };

    addSelectorListener("sideBar", getSelector("layout", "sidebarItemRenderers_sub_sidebar"), {
      listener: (sidebarCont) => {
        const itemsAmt = addSidebarAnchors(sidebarCont);
        loggers.layout.log(`Added anchors around ${itemsAmt} sidebar ${autoPlural("item", itemsAmt)}`);
      },
    });

    addSelectorListener("body", getSelector("generic", "navBar"), {
      listener(navBar) {
        const miniSidebarSelector = getSelector("layout", "miniSidebarContainer");
        let miniSidebarCont = document.querySelector<HTMLElement>(miniSidebarSelector);

        const mut = new MutationObserver(() => setTimeout(() => {
          if(navBar.hasAttribute("guide-collapsed") && !navBar.classList.contains("bytm-mini-sidebar-anchors-added")) {
            miniSidebarCont = document.querySelector<HTMLElement>(miniSidebarSelector);
            if(!miniSidebarCont)
              return loggers.layout.error("Couldn't find mini sidebar element while adding anchors");
            improveMiniSidebarAnchors();
          }
        }, 50));

        const improveMiniSidebarAnchors = () => {
          const itemsAmt = addSidebarAnchors(miniSidebarCont!);
          navBar.classList.add("bytm-mini-sidebar-anchors-added");
          loggers.layout.log(`Added anchors around ${itemsAmt} mini sidebar ${autoPlural("item", itemsAmt)}`);
          mut.disconnect();
        };
        if(miniSidebarCont)
          improveMiniSidebarAnchors();

        mut.observe(navBar, {
          attributes: true,
        });
      },
    });
  }
  catch(err) {
    loggers.layout.error("Couldn't add anchors to sidebar items due to an error:", err);
  }

  //#region current song list

  try {
    const checkCurrentList = () => {
      // TODO: check if this still works, and if not remove it or add selector to data.json
      addSelectorListener("sidePanel", "ytmusic-player-queue #contents, ytmusic-player-queue #automix-contents", {
        all: true,
        listener(songLists) {
          songLists.forEach((songListEl) => {
            const items = songListEl.querySelectorAll<HTMLElement>("ytmusic-player-queue-item");
            if(!items.length)
              return;

            const itemsAmt = improveSongListClickArea(items);
            itemsAmt > 0 && loggers.layout.log(`Improved clickable area of ${itemsAmt} current song list ${autoPlural("item", itemsAmt)}`);
          });
        },
      });
    };

    siteEvents.on("queueChanged", () => checkCurrentList());
    siteEvents.on("autoplayQueueChanged", () => checkCurrentList());

    const genericSongListListener = (songLists: NodeListOf<HTMLElement>) => {
      songLists.forEach((songListEl) => {
        const items = songListEl.querySelectorAll<HTMLElement>(getSelector("layout", "genericSongListItems"));
        if(!items.length)
          return;

        const itemsAmt = improveSongListClickArea(items);
        itemsAmt > 0 && loggers.layout.log(`Improved clickable area of ${itemsAmt} song list ${autoPlural("item", itemsAmt)}`);
      });
    };

    const pathChangedUnsub = siteEvents.on("pathChanged", (path) => {
      if(path.includes("/search")) {
        pathChangedUnsub();
        addSelectorListener("searchPage", getSelector("songLists", "searchPage"), {
          continuous: true,
          all: true,
          debounce: 200,
          listener: genericSongListListener,
        });
      }
    });

    addSelectorListener("browseResponse", getSelector("songLists", "all"), {
      continuous: true,
      all: true,
      debounce: 200,
      listener: genericSongListListener,
    });
  }
  catch(err) {
    loggers.layout.error("Couldn't add anchors to song list items due to an error:", err);
  }
}

const sidebarPaths = [
  "/",
  "/explore",
  "/library",
];

/**
 * Adds anchors to the sidebar items so they can be opened in a new tab
 * @param sidebarItem 
 */
function improveSidebarAnchors(sidebarItems: NodeListOf<HTMLElement>) {
  sidebarItems.forEach((item, i) => {
    const anchorElem = createElement("a");
    anchorElem.classList.add("bytm-anchor", "bytm-no-select");
    anchorElem.role = "button";
    anchorElem.target = "_self";
    anchorElem.href = sidebarPaths[i] ?? "#";
    anchorElem.ariaLabel = anchorElem.title = t("middle_click_open_tab");
    anchorElem.addEventListener("click", (e) => {
      e.preventDefault();
    });

    addParent(item, anchorElem);
  });
}

//#region song list click area

function improveSongListClickArea(items: NodeListOf<HTMLElement>): number {
  let itemsAmt = 0;

  items.forEach((item) => {
    if(item.classList.contains("bytm-click-area-improved"))
      return;
    item.classList.add("bytm-click-area-improved");

    item.addEventListener("click", (e) => {
      const tgt = e.target as HTMLElement | null;
      if(!tgt)
        return;

      type CondFns = ((el: HTMLElement) => boolean)[];

      const conditions = [
        (el) => el.tagName.toLowerCase() === "yt-formatted-string",
        (el) => el.classList.contains("yt-formatted-string"),
        (el) => el.tagName.toLowerCase() === "ytmusic-player-queue-item",
        (el) => el.classList.contains("ytmusic-player-queue-item"),
        (el) => el.tagName.toLowerCase() === "ytmusic-responsive-list-item-renderer",
        (el) => el.classList.contains("ytmusic-responsive-list-item-renderer"),
        (el) => el.classList.contains("ytmusic-card-shelf-renderer"),
      ] satisfies CondFns;

      const antiConditions = [
        (el) => el.tagName.toLowerCase() === "a",
        (el) => Boolean(el.getAttribute("href")?.length),
        (el) => el.classList.contains("bytm-anchor"),
        (el) => el.classList.contains("multi-select-overlay"),
      ] satisfies CondFns;

      if(conditions.some((cnd) => cnd(tgt)) && antiConditions.every((acnd) => !acnd(tgt)))
        item.querySelector<HTMLElement>(getSelector("layout", "genericSongListItemPlayButton_sub_listItem"))?.click();
    });

    itemsAmt++;
  });

  return itemsAmt;
}

//#region share track param

const trackParams = [
  "si",
  "is",
] as const satisfies string[];

const trackParamRegex = new RegExp(`(?:&|\\?)(?:${trackParams.join("|")})=`, "i");

/** Removes the ?si tracking parameter from share URLs */
export async function initRemShareTrackParam() {
  const removeSiParam = (inputElem: HTMLInputElement) => {
    try {
      if(getFeature("removeShareTrackingParamSites") !== getDomain() && getFeature("removeShareTrackingParamSites") !== "all")
        return;
      if(!inputElem.value.match(trackParamRegex))
        return;

      const url = new URL(inputElem.value);
      for(const p of trackParams)
        url.searchParams.delete(p);
      inputElem.value = String(url);

      loggers.layout.log(`Removed tracking parameter from share link: ${url}`);
    }
    catch(err) {
      loggers.layout.warn("Couldn't remove tracking parameter from share link due to error:", err);
    }
  };

  addSelectorListener("body", getSelector("layout", "sharePanel"), {
    listener: (sharePanelEl) => {
      const obs = new MutationObserver(() => {
        const inputElem = sharePanelEl.querySelector<HTMLInputElement>(getSelector("layout", "sharePanelInput_sub_sharePanel"));
        inputElem && removeSiParam(inputElem);
      });

      obs.observe(sharePanelEl, {
        childList: true,
        subtree: true,
        characterData: true,
        attributeFilter: ["aria-hidden", "aria-checked", "checked"],
      });
    },
  });
}

//#region fix spacing

/** Applies global CSS to fix various spacings */
export async function fixSpacing() {
  if(!await addStyleFromResource("css-fix_spacing"))
    loggers.layout.error("Couldn't fix spacing");
}

//#region ab.queue btns

export async function initAboveQueueBtns() {
  setTimeout(async () => {
    const { scrollToActiveSongBtn, clearQueueBtn } = getFeatures();

    if(!await addStyleFromResource("css-above_queue_btns"))
      loggers.layout.error("Couldn't add CSS for above queue buttons");
    else if(getFeature("aboveQueueBtnsSticky"))
      addStyleFromResource("css-above_queue_btns_sticky");

    const contBtns = [
      {
        condition: scrollToActiveSongBtn,
        id: "scroll-to-active",
        resourceName: "icon-skip_to",
        titleKey: "scroll_to_playing",
        interaction: async (evt: KeyboardEvent | MouseEvent) => scrollToCurrentSongInQueue(evt),
      },
      {
        condition: clearQueueBtn,
        id: "clear-queue",
        resourceName: "icon-clear_list",
        titleKey: "clear_list",
        async interaction(evt: KeyboardEvent | MouseEvent) {
          try {
            if(evt.shiftKey || await showPrompt({ type: "confirm", message: t("clear_list_confirm") })) {
              const url = new URL(location.href);
              url.searchParams.delete("list");
              url.searchParams.set("time_continue", String(await getVideoTime(0)));
              location.assign(url);
            }
          }
          catch(err) {
            loggers.layout.error("Couldn't clear queue due to an error:", err);
          }
        },
      },
    ];

    if(!contBtns.some(b => Boolean(b.condition)))
      return;

    addSelectorListener("sidePanel", getSelector("layout", "queueHeaderButtons_sub_sidePanel"), {
      async listener(rightBtnsEl) {
        try {
          const aboveQueueBtnCont = createElement("div");
          aboveQueueBtnCont.id = "bytm-above-queue-btn-cont";

          addParent(rightBtnsEl, aboveQueueBtnCont);

          const headerEl = rightBtnsEl.closest<HTMLElement>(getSelector("layout", "queueHeaderRenderer_sub_sidePanel"));
          if(!headerEl)
            return loggers.layout.error("Couldn't find queue header element while adding above queue buttons");

          siteEvents.on("fullscreenToggled", (isFullscreen) => {
            headerEl.classList[isFullscreen ? "add" : "remove"]("hidden");
          });

          const wrapperElem = createElement("div");
          wrapperElem.id = "bytm-above-queue-btn-wrapper";

          for(const item of contBtns) {
            if(Boolean(item.condition) === false)
              continue;

            const btnElem = await createCircularBtn({
              resourceName: item.resourceName as ResourceKey & `icon-${string}`,
              onClick: item.interaction,
              title: t(item.titleKey),
            });
            btnElem.id = `bytm-${item.id}-btn`;
            btnElem.classList.add("ytmusic-player-bar", "bytm-generic-btn", "bytm-above-queue-btn");

            wrapperElem.appendChild(btnElem);
          }

          rightBtnsEl.insertAdjacentElement("beforebegin", wrapperElem);
        }
        catch(err) {
          loggers.layout.error("Couldn't add above queue buttons due to an error:", err);
        }
      },
    });
  }, 1);
}

//#region thumb.overlay

/** An entry in the {@linkcode artCacheStore} */
export type ArtCacheEntry = {
  /** ID of the video the thumbnail belongs to */
  videoId: string;
  /** Template URL with the default resolution 100x100 */
  url: string;
  /** When the entry was created and added to the cache (used for TTL) */
  created: number;
};

type ArtCache = {
  entries: ArtCacheEntry[];
};

/** Album artwork cache */
export const artCacheStore = new DataStore({
  id: "bytm-artwork-cache",
  migrateIds: ["album-art-cache"],
  formatVersion: 1,
  engine: new GMStorageEngine(),
  compressionFormat,
  memoryCache: false,
  defaultData: {
    entries: [],
  } as ArtCache,
  nanoEmitterOptions: {
    publicEmit: false,
    catchUpEvents: ["loadData"],
  },
});
registerStore(artCacheStore, { full: true });

async function deleteExpiredAlbumArtCacheEntries() {
  const ttl = 1000 * 60 * 60 * 24 * getFeature("thumbnailOverlayAlbumArtCacheTTL");

  const cacheData = await artCacheStore.loadData();
  const expiredEntries = cacheData.entries.filter((e) => Date.now() - e.created > ttl);
  if(expiredEntries.length > 0) {
    loggers.layout.log(`Deleting ${expiredEntries.length} expired album art cache entries`);
    artCacheStore.setData({
      entries: cacheData.entries.filter((en) => !expiredEntries.some((ex) => ex.videoId === en.videoId)),
    });
  }
}

export enum ThumbOvlState {
  Off = 0,
  YT = 1,
  AM = 2,
}

/** Changed when the toggle button is pressed - used to change the state of "showOverlay" */
let overlayState = ThumbOvlState.Off;

export async function initThumbnailOverlay() {
  if(!getFeature("thumbnailOverlayEnabled"))
    return;

  deleteExpiredAlbumArtCacheEntries();

  // so the script init doesn't keep waiting until a /watch page is loaded
  waitVideoElementReady().then(() => {
    const playerSelector = getSelector("generic", "player");
    const playerEl = document.querySelector<HTMLElement>(playerSelector);

    if(!playerEl)
      return loggers.layout.error("Couldn't find video player element while adding thumbnail overlay");

    /** Checks and updates the overlay and toggle button states based on the current song type (yt video or ytm song) */
    const updateOverlayVisibility = async (isManual = false) => {
      if(!isDomLoaded())
        return;

      const isVideo = getCurrentMediaType() === "video";
      const defaultBehavior = getFeature("thumbnailOverlayBehavior");

      const prefState = getFeature("thumbnailOverlayPreferredSource") === "am" ? ThumbOvlState.AM : ThumbOvlState.YT;
      if(!isManual && overlayState === ThumbOvlState.Off)
        overlayState = (defaultBehavior === "videosOnly" && isVideo) || (defaultBehavior === "songsOnly" && !isVideo) || (defaultBehavior === "always")
          ? prefState
          : ThumbOvlState.Off;
      else if(!isManual && overlayState !== prefState)
        overlayState = prefState;

      if(getCurrentMediaType() === "video" && overlayState === ThumbOvlState.AM)
        overlayState = ThumbOvlState.YT;

      const overlayElem = document.querySelector<HTMLElement>("#bytm-thumbnail-overlay");
      const thumbElem = document.querySelector<HTMLElement>("#bytm-thumbnail-overlay-img");
      const thumbBgElem = document.querySelector<HTMLElement>("#bytm-thumbnail-overlay-bg-img");
      const indicatorElem = document.querySelector<HTMLElement>("#bytm-thumbnail-overlay-indicator");

      const ovlShown = overlayState !== ThumbOvlState.Off;

      if(overlayElem)
        overlayElem.style.display = ovlShown ? "block" : "none";
      if(thumbElem)
        thumbElem.ariaHidden = String(!ovlShown);
      if(thumbBgElem)
        thumbBgElem.ariaHidden = String(!ovlShown);
      if(indicatorElem) {
        indicatorElem.style.display = ovlShown ? "block" : "none";
        indicatorElem.ariaHidden = String(!ovlShown);
      }

      if(getFeature("thumbnailOverlayToggleBtnShown")) {
        addSelectorListener("playerBarMiddleButtons", "#bytm-thumbnail-overlay-toggle", {
          async listener(toggleBtnElem) {
            const toggleBtnIconElem = toggleBtnElem.querySelector<HTMLImageElement>("svg");

            if(toggleBtnIconElem) {
              let key = `icon-image${
                overlayState === ThumbOvlState.YT
                  ? "_filled_yt"
                  : overlayState === ThumbOvlState.AM
                    ? "_filled_am"
                    : ""
              }` as "_";
              if(getCurrentMediaType() === "video" && overlayState !== ThumbOvlState.Off)
                key = "icon-image_filled" as "_";

              setInnerHtml(toggleBtnElem, await resourceAsString(key));
              toggleBtnElem.querySelector("svg")?.classList.add("bytm-generic-btn-img");
            }
            if(toggleBtnElem)
              toggleBtnElem.ariaLabel = toggleBtnElem.title = t(`thumbnail_overlay.toggle_btn_tooltip-${ThumbOvlState[overlayState]}`);
          },
        });
      }
    };

    // TODO:FIXME: sometimes when switching videos, the cache gets bypassed and the API is called anyways
    // example: https://music.youtube.com/watch?v=Q6W6Lm3MgGA&list=PLed0zlh3c4e1jxK6QgkFnFhXgnKJswo3A

    /** Retrieves the best thumbnail URL for the given video ID and applies it to the DOM */
    const applyThumbUrl = async (videoID: string) => {
      try {
        const toggleBtnElem = document.querySelector<HTMLAnchorElement>("#bytm-thumbnail-overlay-toggle");
        if(
          toggleBtnElem?.dataset.albumArtworkUrl?.startsWith("http")
          && (
            (!toggleBtnElem.dataset.albumArtworkRes || toggleBtnElem.dataset.albumArtworkRes.length === 0)
            && toggleBtnElem.dataset.albumArtworkRes === String(getFeature("thumbnailOverlayITunesImgRes"))
          )
        )
          return openInTab(toggleBtnElem.dataset.albumArtworkUrl, false);

        /** Call to pass the YT and AM artwork URLs to the DOM elements */
        const setThumbOverlayUrl = (ytThumbUrl: string, amThumbUrl?: string) => {
          const toggleBtnElem = document.querySelector<HTMLAnchorElement>("#bytm-thumbnail-overlay-toggle");
          const thumbImgElem = document.querySelector<HTMLImageElement>("#bytm-thumbnail-overlay-img");
          const thumbImgBgElem = document.querySelector<HTMLImageElement>("#bytm-thumbnail-overlay-bg-img");

          const thumbUrl = overlayState === ThumbOvlState.AM && amThumbUrl ? amThumbUrl : ytThumbUrl;
          
          if(toggleBtnElem) {
            toggleBtnElem.dataset.albumArtworkUrl = thumbUrl;
            toggleBtnElem.dataset.albumArtworkRes = String(getFeature("thumbnailOverlayITunesImgRes"));
          }

          if(toggleBtnElem?.href !== "" && toggleBtnElem?.href === thumbUrl && thumbImgElem?.src === thumbUrl)
            return;

          if(toggleBtnElem)
            toggleBtnElem.href = thumbUrl;
          if(thumbImgElem) {
            thumbImgElem.dataset.videoId = videoID;
            thumbImgElem.src = thumbUrl;
            thumbImgElem.dataset.mediaType = getCurrentMediaType();
          }
          if(thumbImgBgElem) {
            thumbImgBgElem.dataset.videoId = videoID;
            thumbImgBgElem.src = thumbUrl;
            thumbImgBgElem.dataset.mediaType = getCurrentMediaType();
          }

          loggers.layout.log("Applied thumbnail URL to overlay:", thumbUrl);
        };

        let bestNativeThumbUrl: string | undefined;
        const ac = new AbortController();
        getBestThumbnailUrl(videoID).then((url) => {
          if(ac.signal.aborted ? undefined : (bestNativeThumbUrl = url))
            setThumbOverlayUrl(url!);
        }).catch(() => void 0);

        addSelectorListener("playerBarInfo", getSelector("layout", "playerBarSubtitleAnchors_sub_playerBarInfo"), {
          async listener() {
            if(ac.signal.aborted)
              return;

            const [primaryArtist, albumName] = (() => {
              // format: <span><a>Artist1</a><span> & </span><a>Artist2</a><span> • </span><a>Album Name</a><span> • </span><span>Year</span>
              // sometimes artists and album are only wrapped by a <span>, sometimes there's a single artist, sometimes two or more

              const parent = document.querySelector<HTMLElement>(getSelector("layout", "playerBarSubtitleContainer"));
              if(!parent)
                return [undefined, undefined];

              const children = [...parent.querySelectorAll<HTMLElement>("a, span")];
              const splitList = children.reduce((acc, el) => {
                if(el.tagName === "SPAN" && el.innerText.includes("•")) {
                  acc.push([]);
                  return acc;
                }
                acc[acc.length - 1].push(el);
                return acc;
              }, [[]] as HTMLElement[][]);

              if(splitList.length < 2)
                return [undefined, undefined];

              const firstArtistLink = splitList[0].find((el) => el.tagName === "A");
              const firstArtistName = splitList[0].find((el) => !el.innerText.match(/^\s*•\s*$/));

              return [
                (firstArtistLink ?? firstArtistName)?.innerText,
                splitList[1].find((el) => el.tagName === "A")?.innerText,
              ];
            })();

            const iTunesAlbum = primaryArtist && albumName
              ? await getBestITunesAlbumMatch(videoID, primaryArtist, albumName)
              : undefined;

            const imgRes = getFeature("thumbnailOverlayITunesImgRes", featInfo.thumbnailOverlayITunesImgRes.default);
            const iTunesUrl = (iTunesAlbum?.artworkUrl100 ?? iTunesAlbum?.artworkUrl60);
            iTunesUrl && !ac.signal.aborted && ac.abort();

            const thumbUrl = iTunesUrl?.replace(/(100x100|60x60)/, `${imgRes}x${imgRes}`)
              ?? bestNativeThumbUrl
              ?? await getBestThumbnailUrl(videoID);

            if(thumbUrl) {
              loggers.layout.log(`Successfully resolved artwork${albumName
                ? ` for "${primaryArtist} - ${albumName}"`
                : ". Couldn't find album name, defaulting to best available YT thumbnail"
              }: ${thumbUrl}`);
              setThumbOverlayUrl(bestNativeThumbUrl ?? thumbUrl, thumbUrl);
            }
            else
              loggers.layout.warn(`Couldn't get thumbnail URL for album "${primaryArtist} - ${albumName}" or video with ID "${videoID}"`);
          },
        });
      }
      catch(err) {
        loggers.layout.error("Couldn't apply thumbnail URL to overlay due to an error:", err);
      }
    };

    const createElements = async () => {
      try {
        // overlay
        const overlayElem = createElement("div");
        overlayElem.id = "bytm-thumbnail-overlay";
        overlayElem.title = ""; // prevent child titles from propagating
        overlayElem.classList.add("bytm-no-select");
        overlayElem.style.display = "none";

        let indicatorElem: HTMLImageElement | undefined;
        if(getFeature("thumbnailOverlayShowIndicator")) {
          indicatorElem = createElement("img");
          indicatorElem.id = "bytm-thumbnail-overlay-indicator";
          indicatorElem.src = await getResourceUrl("icon-image");
          indicatorElem.role = "presentation";
          indicatorElem.title = indicatorElem.alt = t("thumbnail_overlay.indicator_tooltip");
          indicatorElem.ariaHidden = "true";
          indicatorElem.style.display = "none";
          indicatorElem.style.opacity = String(getFeature("thumbnailOverlayIndicatorOpacity") / 100);
        }

        const thumbImgElem = createElement("img");
        thumbImgElem.id = "bytm-thumbnail-overlay-img";
        thumbImgElem.classList.add("bytm-thumbnail-overlay-img");
        thumbImgElem.role = "presentation";
        thumbImgElem.ariaHidden = "true";

        overlayElem.appendChild(thumbImgElem);
        playerEl.appendChild(overlayElem);
        indicatorElem && playerEl.appendChild(indicatorElem);


        siteEvents.on("watchIdChanged", async (videoId) => {
          overlayState = ThumbOvlState.Off;
          return await Promise.allSettled([
            applyThumbUrl(videoId),
            updateOverlayVisibility(),
          ]);
        });

        const params = new URL(location.href).searchParams;
        if(params.has("v")) {
          applyThumbUrl(params.get("v")!);
          updateOverlayVisibility();
        }

        // toggle button
        if(getFeature("thumbnailOverlayToggleBtnShown")) {
          const toggleBtnElem = createRipple(createElement("a"));
          toggleBtnElem.id = "bytm-thumbnail-overlay-toggle";
          toggleBtnElem.role = "button";
          toggleBtnElem.tabIndex = 0;
          toggleBtnElem.classList.add("ytmusic-player-bar", "bytm-generic-btn", "bytm-no-select");
          toggleBtnElem.dataset.state = ThumbOvlState[overlayState];

          onInteraction(toggleBtnElem, (e) => {
            if(e.shiftKey)
              return openInTab(toggleBtnElem.href, false);

            const ovlMax = Object.keys(ThumbOvlState).length / 2 - 1;
            overlayState = overflowVal(overlayState + (e.ctrlKey || e.altKey ? -1 : 1), 0, ovlMax);

            if(getCurrentMediaType() === "video" && overlayState === ThumbOvlState.AM)
              overlayState = ThumbOvlState.Off;

            toggleBtnElem.dataset.state = ThumbOvlState[overlayState];

            applyThumbUrl(new URL(location.href).searchParams.get("v")!);
            updateOverlayVisibility(true);
          });

          setInnerHtml(toggleBtnElem, await resourceAsString("icon-image"));
          toggleBtnElem.querySelector("svg")?.classList.add("bytm-generic-btn-img");

          addSelectorListener("playerBarMiddleButtons", getSelector("watchPage", "likeBtnRenderer"), {
            listener: (likeContainer) =>
              likeContainer.insertAdjacentElement("afterend", toggleBtnElem),
          });
        }

        loggers.layout.log("Added thumbnail overlay");
      }
      catch(err) {
        loggers.layout.error("Couldn't create thumbnail overlay elements due to an error:", err);
      }
    };

    addSelectorListener("mainPanel", playerSelector, {
      listener(playerEl) {
        if(playerEl.getAttribute("player-ui-state") === "INACTIVE") {
          const obs = new MutationObserver(() => {
            if(playerEl.getAttribute("player-ui-state") === "INACTIVE")
              return;
            createElements();
            obs.disconnect();
          });

          obs.observe(playerEl, {
            attributes: true,
            attributeFilter: ["player-ui-state"],
          });
        }
        else
          createElements();
      },
    });
  });
}

/** Resolves with the best iTunes album match for the given artist and album name (not sanitized) */
async function getBestITunesAlbumMatch(videoId: string, artistsRaw: string, albumRaw: string) {
  if(overlayState === ThumbOvlState.AM) {
    const cacheEntry = (await artCacheStore.loadData()).entries.find((e) => e.videoId === videoId);

    if(cacheEntry) {
      loggers.layout.log(`Found cached album artwork for video ID ${videoId}:`, cacheEntry);
      return {
        artworkUrl60: cacheEntry.url.replace(/100x100/, "60x60") as ITunesAlbumObj["artworkUrl60"],
        artworkUrl100: cacheEntry.url.replace(/60x60/, "100x100") as ITunesAlbumObj["artworkUrl100"],
      } satisfies Partial<ITunesAlbumObj> & Required<Pick<ITunesAlbumObj, "artworkUrl60" | "artworkUrl100">>;
    }
  }

  /** Fetches the album info from the iTunes API and returns the best match as well as the first result as a fallback in a tuple */
  const doFetchITunesAlbum = async (artist: string, album: string) => {
    const albumObjs = await fetchITunesAlbumInfo(artist, album);

    if(albumObjs && albumObjs.length > 0) {
      const bestMatch = albumObjs.find((al) => (
        (
          sanitizeArtists(al.artistName).toLowerCase() === artist.toLowerCase()
          || sanitizeArtists(al.artistName) === artistsRaw
        ) && (
          sanitizeSong(al.collectionName).toLowerCase() === sanitizeSong(album).toLowerCase()
          || sanitizeSong(al.collectionCensoredName).toLowerCase() === sanitizeSong(album).toLowerCase()
        )
      ));
      return [bestMatch, albumObjs[0]];
    }
    return [undefined, albumObjs[0]];
  };

  const artist = sanitizeArtists(artistsRaw);

  let [bestMatch, fallback] = await doFetchITunesAlbum(artist, albumRaw);
  if(!bestMatch)
    [bestMatch, fallback] = await doFetchITunesAlbum(artist, albumRaw);

  const match = bestMatch ?? fallback;

  if(match) {
    const entries = (await artCacheStore.loadData()).entries;
    if(!entries.some((e) => e.videoId === videoId)) {
      const entry: ArtCacheEntry = {
        videoId,
        url: match.artworkUrl100,
        created: Date.now(),
      };
      entries.push(entry);
      loggers.layout.log(`Added album artwork template URL for "${artist} - ${albumRaw}" (or video with ID "${videoId}") to cache:`, match.artworkUrl100);
      emitInterface("bytm:artworkCacheEntryAdded", { album: albumRaw, artist, entry });
      await artCacheStore.setData({ entries });
    }
  }
  else 
    loggers.layout.warn(`The iTunes API yielded no album info for "${artist} - ${albumRaw}", defaulting to regular YT thumbnail`);

  return match;
}

//#region idle hide cursor

export async function initHideCursorOnIdle() {
  addSelectorListener("mainPanel", getSelector("generic", "player"), {
    listener(vidContainer) {
      const overlayElem = document.querySelector<HTMLElement>(getSelector("generic", "playerMedia"));

      if(!overlayElem)
        return loggers.layout.warn("Couldn't find overlay element while initializing cursor hiding");

      /** Last element the mouse was hovered over */
      let lastMouseoverElement: HTMLElement | null = null;

      document.body.addEventListener("mouseover", (e) => {
        const tgt = e.target as HTMLElement | null;
        if(!tgt)
          return;

        lastMouseoverElement = tgt;
      });

      let isFullscreen = false;

      /** Timer after which the cursor is hidden */
      let cursorHideTimer: ReturnType<typeof setTimeout>;
      /** Timer for the opacity transition while switching to the hidden state */
      let hideTransTimer: ReturnType<typeof setTimeout> | undefined;
      /** Timer for the player bar slide-down animation */
      let hidePlayerBarTimer: ReturnType<typeof setTimeout> | undefined;

      const hidePlayerBar = () => {
        // cancel hide if cursor is somewhere within playerBar
        if(lastMouseoverElement && lastMouseoverElement.closest("ytmusic-player-bar"))
          return;

        if(getFeature("hidePlayerBarOnIdleInFullscreen") && isFullscreen) {
          const playerBar = document.querySelector<HTMLElement>("ytmusic-player-bar");
          if(playerBar) {
            hidePlayerBarTimer = setTimeout(() => {
              if(playerBar.classList.contains("hidden"))
                playerBar.style.display = "none";
              hidePlayerBarTimer = undefined;
            }, 300);
            playerBar.classList.add("hidden");
          }
        }
      };

      const hide = () => {
        if(!getFeature("hideCursorOnIdle"))
          return;
        if(vidContainer.classList.contains("bytm-cursor-hidden"))
          return;
        // cancel hide if cursor is somewhere within playerBar
        if(lastMouseoverElement && lastMouseoverElement.closest("ytmusic-player-bar"))
          return;

        overlayElem.style.opacity = ".000001 !important";
        hideTransTimer = setTimeout(() => {
          overlayElem.style.display = "none";
          vidContainer.style.cursor = "none";
          vidContainer.classList.add("bytm-cursor-hidden");
          hideTransTimer = undefined;

          hidePlayerBar();
        }, 200);
      };

      const showPlayerBar = () => {
        const playerBar = document.querySelector<HTMLElement>("ytmusic-player-bar");
        if(playerBar && playerBar.classList.contains("hidden")) {
          if(hidePlayerBarTimer !== undefined) {
            clearTimeout(hidePlayerBarTimer);
            hidePlayerBarTimer = undefined;
          }

          playerBar.style.display = "";
          playerBar.classList.remove("hidden");
        }
      };

      siteEvents.on("fullscreenToggled", (fsEnabled) => {
        isFullscreen = fsEnabled;

        if(!getFeature("hidePlayerBarOnIdleInFullscreen"))
          return;

        if(!fsEnabled)
          showPlayerBar();
        else if((!lastMouseoverElement || !lastMouseoverElement.closest("ytmusic-player-bar")) && vidContainer.classList.contains("bytm-cursor-hidden"))
          hidePlayerBar();
      });

      const show = () => {
        hideTransTimer && clearTimeout(hideTransTimer);
        if(!vidContainer.classList.contains("bytm-cursor-hidden"))
          return;
        vidContainer.classList.remove("bytm-cursor-hidden");
        vidContainer.style.cursor = "initial";
        overlayElem.style.display = "initial";
        overlayElem.style.opacity = "1 !important";

        showPlayerBar();
      };

      const cursorHideTimerCb = () =>
        cursorHideTimer = setTimeout(hide, getFeature("hideCursorOnIdleDelay") * 1000);

      const onMove = () => {
        cursorHideTimer && clearTimeout(cursorHideTimer);
        show();
        cursorHideTimerCb();
      };

      vidContainer.addEventListener("mousemove", debounce(onMove, 150), { capture: true });
      vidContainer.addEventListener("mouseleave", () => {
        cursorHideTimer && clearTimeout(cursorHideTimer);
        hideTransTimer && clearTimeout(hideTransTimer);
        hide();
      }, { capture: true });
      vidContainer.addEventListener("click", (e) => {
        if((e.target as HTMLElement | null)?.closest("#themesongControlButtonsContainer"))
          return;

        show();
        cursorHideTimerCb();
        setTimeout(hide, 3000);
      }, { capture: true });

      loggers.layout.log("Initialized cursor hiding on idle");
    },
  });
}

//#region fix HDR

/** Prevents visual issues when using HDR */
export async function fixHdrIssues() {
  if(!await addStyleFromResource("css-fix_hdr"))
    loggers.layout.error("Couldn't load stylesheet to fix HDR issues");
  else
    loggers.layout.log("Fixed HDR issues");
}

//#region show vote nums

/** Shows the amount of likes and dislikes on the current song */
export async function initShowVotes() {
  addSelectorListener("playerBar", getSelector("watchPage", "votesRenderer"), {
    async listener(voteCont: HTMLElement): Promise<void> {
      try {
        const videoID = getWatchId();
        if(!videoID) {
          await siteEvents.once("watchIdChanged");
          return initShowVotes();
        }

        const voteObj = await fetchVideoVotes(videoID);
        if(!voteObj || !("likes" in voteObj) || !("dislikes" in voteObj) || !("rating" in voteObj))
          return loggers.layout.error("Couldn't fetch votes from the Return YouTube Dislike API");

        if(getFeature("showVotes")) {
          addVoteNumbers(voteCont, voteObj);

          siteEvents.on("watchIdChanged", async (videoID) => {
            const labelLikes = document.querySelector<HTMLElement>(`${getSelector("watchPage", "votesRenderer")} .bytm-vote-label.likes`);
            const labelDislikes = document.querySelector<HTMLElement>(`${getSelector("watchPage", "votesRenderer")} .bytm-vote-label.dislikes`);

            if(!labelLikes || !labelDislikes)
              return loggers.layout.error("Couldn't find vote label elements while updating like and dislike counts");

            if(labelLikes.dataset.watchId === videoID && labelDislikes.dataset.watchId === videoID)
              return loggers.layout.log("Vote labels already updated for this video");

            const voteObj = await fetchVideoVotes(videoID);
            if(!voteObj || !("likes" in voteObj) || !("dislikes" in voteObj) || !("rating" in voteObj))
              return loggers.layout.error("Couldn't fetch votes from the Return YouTube Dislike API");

            const likesLabelText = tp("vote_label_likes", voteObj.likes, formatNumber(voteObj.likes, "long"));
            const dislikesLabelText = tp("vote_label_dislikes", voteObj.dislikes, formatNumber(voteObj.dislikes, "long"));

            labelLikes.dataset.watchId = getWatchId() ?? "";
            labelLikes.textContent = formatNumber(voteObj.likes);
            labelLikes.title = labelLikes.ariaLabel = likesLabelText;

            labelDislikes.textContent = formatNumber(voteObj.dislikes);
            labelDislikes.title = labelDislikes.ariaLabel = dislikesLabelText;
            labelDislikes.dataset.watchId = getWatchId() ?? "";

            addSelectorListener("playerBar", getSelector("watchPage", "likeBtnRenderer"), {
              listener: (bar) => upsertVoteBtnLabels(bar, likesLabelText, dislikesLabelText),
            });
          });
        }
      }
      catch(err) {
        loggers.layout.error("Couldn't initialize show votes feature due to an error:", err);
      }
    }
  });
}

function addVoteNumbers(voteCont: HTMLElement, voteObj: VideoVotesObj) {
  const likeBtn = voteCont.querySelector<HTMLElement>(getSelector("watchPage", "likeBtnShape_sub_votesRenderer"));
  const dislikeBtn = voteCont.querySelector<HTMLElement>(getSelector("watchPage", "dislikeBtnShape_sub_votesRenderer"));

  if(!likeBtn || !dislikeBtn)
    return loggers.layout.error("Couldn't find like or dislike button while adding vote numbers");

  // wrap buttons in a container
  const likeBtnCont = createElement("div");
  likeBtnCont.id = "bytm-like-btn-cont";
  addParent(likeBtn, likeBtnCont);

  const dislikeBtnCont = createElement("div");
  dislikeBtnCont.id = "bytm-dislike-btn-cont";
  addParent(dislikeBtn, dislikeBtnCont);

  const createLabel = (amount: number, type: "likes" | "dislikes"): HTMLElement => {
    const label = createElement("span");
    label.classList.add("bytm-vote-label", "bytm-no-select", type);
    label.textContent = String(formatNumber(amount));
    label.title = label.ariaLabel = tp(`vote_label_${type}`, amount, formatNumber(amount, "long"));
    label.dataset.watchId = getWatchId() ?? "";
    label.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      (type === "likes" ? likeBtn : dislikeBtn).querySelector("button")?.click();
    });
    return label;
  };

  /** Called when the like/dislike state toggles to apply the adjusted numbers */
  const updateLabels = async () => {
    const { likeState } = getLikeDislikeBtns();

    const videoID = getWatchId();
    if(!videoID)
      return;

    const voteObj = await fetchVideoVotes(videoID);

    if(!voteObj || !("likes" in voteObj) || !("dislikes" in voteObj) || !("rating" in voteObj))
      return loggers.layout.error("Couldn't fetch votes from the Return YouTube Dislike API");

    const likeLbl = voteCont.querySelector<HTMLElement>(".bytm-vote-label.likes");
    const dislikeLbl = voteCont.querySelector<HTMLElement>(".bytm-vote-label.dislikes");

    const likeNum = voteObj.likes + (likeState === "LIKE" ? 1 : 0);
    const dislikeNum = voteObj.dislikes + (likeState === "DISLIKE" ? 1 : 0);

    if(likeLbl) {
      likeLbl.textContent = String(formatNumber(likeNum));
      likeLbl.title = likeLbl.ariaLabel = tp("vote_label_likes", likeNum, formatNumber(likeNum, "long"));
    }
    if(dislikeLbl) {
      dislikeLbl.textContent = String(formatNumber(dislikeNum));
      dislikeLbl.title = dislikeLbl.ariaLabel = tp("vote_label_dislikes", dislikeNum, formatNumber(dislikeNum, "long"));
    }
  };

  const { btnRenderer } = getLikeDislikeBtns();

  if(btnRenderer) {
    const rendererObs = new MutationObserver(() => updateLabels());

    rendererObs.observe(btnRenderer, {
      attributes: true,
      attributeFilter: ["like-status"],
      childList: false,
      subtree: false,
    });

    siteEvents.on("pathChanged", () => {
      rendererObs.disconnect();
      updateLabels();
    });
  }

  addStyleFromResource("css-show_votes")
    .catch((e) => loggers.layout.error("Couldn't add CSS for show votes feature due to an error:", e));

  const likeLblEl = createLabel(voteObj.likes, "likes");
  likeBtn.insertAdjacentElement("afterend", likeLblEl);

  const dislikeLblEl = createLabel(voteObj.dislikes, "dislikes");
  dislikeBtn.insertAdjacentElement("afterend", dislikeLblEl);

  upsertVoteBtnLabels(voteCont, likeLblEl.title, dislikeLblEl.title);

  loggers.layout.log("Added vote number labels to like and dislike buttons");

  forceEmitSiteEvent("voteLabelsAdded");
}

/** Updates or inserts the labels on the native like and dislike buttons */
function upsertVoteBtnLabels(parentEl: HTMLElement, likesLabelText: string, dislikesLabelText: string) {
  const likeBtn = parentEl.querySelector<HTMLElement>(getSelector("watchPage", "likeBtnAlternate"));
  const dislikeBtn = parentEl.querySelector<HTMLElement>(getSelector("watchPage", "dislikeBtnAlternate"));

  if(likeBtn)
    likeBtn.title = likeBtn.ariaLabel = likesLabelText;
  if(dislikeBtn)
    dislikeBtn.title = dislikeBtn.ariaLabel = dislikesLabelText;
};

//#region swap like&dislike btns

/** Swaps the like and dislike buttons on the watch page */
export async function initSwapLikeDislikeBtns() {
  const err = (err?: unknown) => loggers.layout.error("Couldn't initialize \"swap like and dislike buttons\" feature due to an error" + err ? ":" : "", err);

  try {
    if(!getFeature("swapLikeDislikeButtons"))
      return;

    if(await addStyleFromResource("css-swap_like_dislike_btns"))
      loggers.layout.log("Initialized \"swap like and dislike buttons\" feature");
    else
      err();
  }
  catch(e) {
    err(e);
  }
}

//#region watch page full size

let initialThumbnailFit: string | undefined;

/** Makes the watch page full size */
export async function initWatchPageFullSize() {
  if(!await addStyleFromResource("css-watch_page_full_size")) {
    loggers.layout.error("Couldn't load stylesheet to make watch page full size");
    return;
  }

  setGlobalCssVar("wpfs-video-fit", getFeature("watchPageFullSizeVideoFit"));

  globservers.mainPanel.once("enabled", () => {
    const contentEl = document.querySelector<HTMLElement>("ytmusic-player-page > .content");
    if(!contentEl) {
      loggers.layout.error("Couldn't find the content element of the watch page, so the full size feature can't scale the player");
      return;
    }

    // content element height is the full page content minus title and player bar:
    let lastHeight = 0;
    const updateContentHeight = () => {
      const { height } = contentEl.getBoundingClientRect();
      if(height <= 0 || height === lastHeight)
        return;
      lastHeight = height;
      setGlobalCssVar("wpfs-content-height", `${height}px`);
      // make the YT player re-measure its container:
      requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));
    };

    new ResizeObserver(updateContentHeight).observe(contentEl);
    updateContentHeight();

    loggers.layout.log("Initialized watch page full size", contentEl);
  });

  siteEvents.on("fullscreenToggled", (isFullscreen) => {
    const thumbElem = document.querySelector<HTMLElement>(getSelector("watchPage", "songThumbnail"));
    if(!initialThumbnailFit)
      initialThumbnailFit = thumbElem?.getAttribute("object-fit") ?? undefined;

    thumbElem?.setAttribute("object-fit", isFullscreen ? "CONTAIN" : initialThumbnailFit ?? "CONTAIN");
  });
}

//#region truncate player bar subtitles

/** Truncates long subtitles in the player bar with an ellipsis */
export async function initTruncatePlayerBarSubtitles() {
  if(!await addStyleFromResource("css-truncate_player_bar_subtitles"))
    loggers.layout.error("Couldn't load stylesheet to truncate player bar subtitles");
  else
    loggers.layout.log("Truncated player bar subtitles");
}

//#region searchable lists

/** Adds search inputs to lists */
export async function initSearchableLists() {
  // >> YTM >>
  if(getDomain() === "ytm") {
    if(getFeature("searchablePlaylistPopupsEnabled")) {
      addSelectorListener<0, "ytm">("popupContainer", getSelector("generic", "playlistPopup_sub_popupContainer"), {
        all: true,
        continuous: true,
        listener(popupContainers) {
          for(const popupCont of popupContainers) {
            const listItemCont = popupCont.querySelector<HTMLElement>(getSelector("layout", "popupListItemContainer_sub_popupContainer"));
            if(listItemCont && listItemCont.childElementCount > 0)
              addPopupSearchBar(popupCont, listItemCont);
          }
        },
      });

    }
    if(getFeature("searchableSongListsEnabled")) {
      addSelectorListener<0, "ytm">("browseResponse", getSelector("songLists", "all"), {
        all: true,
        continuous: true,
        listener: (songListConts) => [...songListConts].map((cont) => addListSearchBar(cont)),
      });
    }
  }
  // >> YT >>
  else {
    if(getFeature("searchablePlaylistPopupsEnabled")) {
      addSelectorListener<0, "yt">("ytPopupContainer", getSelector("generic", "playlistPopup_sub_popupContainer"), {
        all: true,
        continuous: true,
        listener(popupContainers) {
          for(const popupCont of popupContainers) {
            const listItemCont = popupCont.querySelector<HTMLElement>(getSelector("layout", "popupListItemContainer_sub_popupContainer"));
            if(listItemCont && listItemCont.childElementCount > 0)
              addPopupSearchBar(popupCont, listItemCont);
          }
        },
      });
    }
    if(getFeature("searchableSongListsEnabled")) {
      addSelectorListener<0, "yt">("ytdBrowse", getSelector("songLists", "all"), {
        all: true,
        continuous: true,
        listener: (songListConts) => [...songListConts].map((cont) => addListSearchBar(cont)),
      });
    }
  }
}

const searchBarContClass = "bytm-list-search-bar-cont";

/** When encountering elements matching any of these while recursing through search bar result candidates, that recursion branch is skipped. */
const skipRecursionElements = {
  tag: ["dom-repeat", "dom-if", "template"],
  class: ["byline"],
  id: [],
} as const satisfies Record<"tag" | "class" | "id", string[]>;

/** Max amount the {@linkcode matchesSearchRecursive()} function can call itself */
const maxRecursionDepth = 10;

/** Class to use for hidden search items. */
const hiddenSearchItemClass = "bytm-hidden-accessible";

/** Applies the given search query to all items in the popup container */
function applySearch(popupContainer: HTMLElement, query?: string) {
  if(!query || query?.length === 0)
    query = undefined;

  const items = popupContainer.querySelectorAll<HTMLElement>(getSelector("songLists", "item_sub_listContainer"));

  try {
    for(const item of items) {
      if(!query) {
        item.classList.remove(hiddenSearchItemClass);
        continue;
      }

      const infoParentEls = item.querySelectorAll<HTMLElement>(getSelector("songLists", "itemInfoContainer_sub_item"));
      for(const infoParent of infoParentEls) {
        const recursiveSearchResult = matchesSearchRecursive(infoParent, query);
        if(!recursiveSearchResult)
          item.classList.add(hiddenSearchItemClass);
        else
          item.classList.remove(hiddenSearchItemClass);
      }
    }
  }
  catch(err) {
    loggers.layout.error("Error while applying list search:", err);
  }
  finally {
    // makes the popup recalculate its size and position:
    if(getDomain() === "yt")
      popupContainer.dispatchEvent(new Event("yt-refit"));
  }
}

/** Checks whether the given element matches any filter in {@linkcode skipRecursionElements} */
function matchesSkippedRecursionElements(element: HTMLElement): boolean {
  return Boolean(
    skipRecursionElements.tag.find(t => element.tagName.toLowerCase() === t.toLowerCase())
      || skipRecursionElements.class.find(c => element.classList.contains(c))
      || skipRecursionElements.id.find(id => element.id === id)
  );
}

/** Recursively applies the search. Called from {@linkcode applySearch()} */
function matchesSearchRecursive(parent: HTMLElement, query: string, depth = 0) {
  if(matchesSkippedRecursionElements(parent) || depth > maxRecursionDepth)
    return false;

  const textContainerElements = parent.querySelectorAll<HTMLElement>(getSelector("songLists", "itemInfoTextContainers_sub_itemInfoContainer"));
  if([...textContainerElements].find(el => el.textContent.toLowerCase().includes(query?.toLowerCase()) && !matchesSkippedRecursionElements(el)))
    return true;

  for(const child of parent.children) {
    if(child.textContent && child.textContent.toLowerCase().includes(query?.toLowerCase()) && !matchesSkippedRecursionElements(child as HTMLElement))
      return true;
    else if(child.childElementCount > 0) {
      for(const grandchild of child.children) {
        if(matchesSkippedRecursionElements(grandchild as HTMLElement))
          continue;
        return matchesSearchRecursive(grandchild as HTMLElement, query, depth + 1);
      }
    }
  }
}

/** Creates a search bar element, a clear button, and their flex wrapper and returns it */
function createSearchBarElement(container: HTMLElement, autofocus = false): HTMLElement {
  const applySearchDebounced = debounce(applySearch, 300);

  const searchWrapper = createElement("search");
  searchWrapper.classList.add(searchBarContClass, "bytm-flex-row-gap-s");

  const searchBar = createElement("input");
  searchBar.type = "search";
  searchBar.classList.add("bytm-list-search-bar");
  searchBar.tabIndex = 0;
  searchBar.placeholder = searchBar.title = t("search_placeholder");
  if(autofocus)
    searchBar.autofocus = true;

  searchBar.addEventListener("input", () => applySearchDebounced(container, searchBar.value));
  // otherwise clicks bubble and close some popups:
  searchBar.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopImmediatePropagation();
  });

  const clearBtn = createElement("button");
  clearBtn.classList.add("bytm-list-search-clear-btn", "bytm-btn", "no-min-width");
  clearBtn.title = t("search_clear");
  clearBtn.tabIndex = 0;
  clearBtn.innerText = "×";

  onInteraction(clearBtn, () => {
    searchBar.value = "";
    applySearchDebounced(container);
  }, { capture: true });

  searchWrapper.appendChild(searchBar);
  searchWrapper.appendChild(clearBtn);

  const inputElClasses = ["bytm-list-search-bar", "bytm-list-search-clear-btn", "bytm-btn"];
  preventEvents("click", searchWrapper, (e) => {
    if(inputElClasses.some(cl => (e.target as HTMLElement | null)?.classList.contains(cl)))
      return false;
    return true;
  });

  searchBar.focus();
  setTimeout(() => {
    searchBar.focus();
  }, 25);

  return searchWrapper;
}

/** Adds a search bar to the given popup container */
function addPopupSearchBar(popupContainer: HTMLElement, _listItemContainer: HTMLElement, searchBarParentPositioning: "afterbegin" | "afterend" | "beforebegin" | "beforeend" = "afterbegin") {
  const isPlaylistPopup = [...(popupContainer.querySelectorAll<HTMLElement>(getSelector("layout", "popupListItemsAll_sub_popupContainer")) ?? [])].length > 0;
  const searchBarCont = popupContainer.querySelector(`.${searchBarContClass}`);

  if(searchBarCont && !isPlaylistPopup)
    searchBarCont.remove();

  if(searchBarCont)
    return;

  const parentSel = getSelector("generic", "playlistPopupMainContainer_sub_popupContainer");
  const parentEl = popupContainer.querySelector<HTMLElement>(parentSel);

  if(parentEl && isPlaylistPopup) {
    const searchBar = createSearchBarElement(popupContainer, true);

    parentEl.insertAdjacentElement(searchBarParentPositioning, searchBar);
    loggers.layout.log("Added search bar to popup container:", searchBar, popupContainer);
  }
}

/** Adds a search bar to the given popup container */
function addListSearchBar(listContainer: HTMLElement, searchBarParentPositioning: "afterbegin" | "afterend" | "beforebegin" | "beforeend" = "afterbegin") {
  const parentSel = getSelector("songLists", "itemSectionRenderer");
  const parentEl = listContainer.closest<HTMLElement>(parentSel);

  const searchBarCont = parentEl?.querySelector(`.${searchBarContClass}`);
  if(searchBarCont)
    return;

  if(getDomain() === "yt" && !listContainer.classList.contains("ytd-item-section-renderer"))
    return;

  if(parentEl) {
    const searchBar = createSearchBarElement(listContainer);
    parentEl.insertAdjacentElement(searchBarParentPositioning, searchBar);
    loggers.layout.log("Added search bar to list container:", searchBar, listContainer);
  }
}
