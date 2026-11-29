import { autoPlural, debounce, pauseFor } from "@sv443-network/userutils";
import { preloadImages } from "@sv443-network/userutils";
import { addStyleFromResource, clearInner, setInnerHtml, transplantElement } from "@util/dom.ts";
import { resourceAsString } from "@util/misc.ts";
import { getResourceUrl } from "@util/resourceUrl.ts";
import { openInTab } from "@util/pure.ts";
import { getDomain } from "@util/domain.ts";
import { loggers } from "@util/logging.ts";
import { onInteraction } from "@util/input.ts";
import { t } from "@util/translations.ts";
import { getSelector } from "@util/staticData.ts";
import { createElement } from "@util/element.ts";
import { siteEvents } from "@/siteEvents.ts";
import { emitInterface } from "@/core/interfaceEvents.ts";
import { fetchLyricsUrlTop, createLyricsBtn, splitVideoTitle } from "@feat/lyrics.ts";
import { sanitizeArtists, sanitizeSong } from "@feat/lyricsSanitize.ts";
import { getLyricsCacheEntry, resolveLyricsUrl } from "@feat/lyricsCache.ts";
import { addSelectorListener } from "@/observers.ts";
import { createRipple } from "@comp/ripple.ts";
import { showPrompt } from "@dialog/prompt.ts";
import { getFeature } from "@/config.ts";
import type { LyricsCacheEntry } from "@/types.ts";
import "@feat/songLists.css";

/** Whether any song list item's checkbox is currently checked */
let isCheckboxChecked = false;

//#region init current queue

/** Initializes the current song queue styling. */
export async function initCurrentQueue() {
  const promises: Promise<unknown>[] = [];

  try {
    promises.push(addStyleFromResource(getFeature("aboveQueueHeaderStyle") === "transparent" ? "css-queue_header_transparent" : "css-queue_header_opaque"));
  }
  catch(err) {
    loggers.songLists.error("Couldn't add current queue header style due to error:", err);
  }

  try {
    promises.push(addStyleFromResource(`css-queue_item_${getFeature("listButtonsStyle")}`));
  }
  catch(err) {
    loggers.songLists.error("Couldn't add current queue list item style due to error:", err);
  }

  return await Promise.all(promises);
}

//#region init queue btns

/** Initializes the queue buttons */
export async function initQueueButtons() {
  const multiSelectObs = new MutationObserver(() => {
    const multiSelectEl = document.querySelector<HTMLElement>(getSelector("songLists", "queueMultiSelect"));
    const newIsCheckboxChecked = Boolean(multiSelectEl) && !multiSelectEl?.hasAttribute("aria-hidden");
    if(newIsCheckboxChecked === isCheckboxChecked)
      return;
    isCheckboxChecked = newIsCheckboxChecked;

    const allSongLists = document.querySelectorAll<HTMLElement>(getSelector("songLists", "all"));
    allSongLists.forEach((list) => {
      list.dataset.anyCheckboxChecked = String(isCheckboxChecked);
    });
  });

  multiSelectObs.observe(document.body, {
    childList: true,
    subtree: true,
    attributeFilter: ["dialog-type", "aria-hidden"],
  });

  /** Tries to add queue buttons to the current song queue items on the /watch page. */
  const tryAddCurrentQueueBtns = (parentSelector: string) => {
    if(getFeature("listButtonsPlacement") !== "currentQueue" && getFeature("listButtonsPlacement") !== "everywhere")
      return;

    const parent = document.querySelector<HTMLElement>(parentSelector);
    if(!parent)
      return loggers.songLists.warn("Couldn't find current queue parent element to add queue buttons to");

    const queueItems = parent.querySelectorAll<HTMLElement>(getSelector("songLists", "queueItem"));

    let amt = 0;
    for(const queueItm of queueItems) {
      if(!queueItm.classList.contains("bytm-has-queue-btns")) {
        addQueueButtons(queueItm, undefined, "currentQueue");
        amt++;
      }
    }
    if(amt > 0)
      loggers.songLists.log(`Added buttons to ${amt} new queue ${autoPlural("item", amt)}`);
  };

  // current queue

  siteEvents.on("queueChanged", () => tryAddCurrentQueueBtns(getSelector("songLists", "currentQueueContainer")));
  siteEvents.on("autoplayQueueChanged", () => tryAddCurrentQueueBtns(getSelector("songLists", "autoplayQueueContainer")));

  const queueItems = document.querySelectorAll<HTMLElement>(getSelector("songLists", "allCurrentQueueItems_global"));
  if(queueItems.length > 0) {
    queueItems.forEach(itm => addQueueButtons(itm, undefined, "currentQueue"));
    loggers.songLists.log(`Added buttons to ${queueItems.length} existing "current song queue" ${autoPlural("item", queueItems)}`);
  }

  /** Tries to add queue buttons to the items in generic song lists, like playlists, albums, artist pages, etc. */
  const tryAddGenericListQueueBtns = (listElem: HTMLElement) => {
    const queueItems = listElem.querySelectorAll<HTMLElement>(getSelector("songLists", "allGenericListItems_sub_listContainer"));
    if(queueItems.length === 0)
      return;

    let addedBtnsCount = 0;
    queueItems.forEach(itm => {
      if(itm.classList.contains("bytm-has-btns"))
        return;
      itm.classList.add("bytm-has-btns");
      addQueueButtons(itm, ".flex-columns", "genericList", ["bytm-generic-list-queue-btn-container"], "afterParent");
      addedBtnsCount++;
    });

    addedBtnsCount > 0 &&
      loggers.songLists.log(`Added buttons to ${addedBtnsCount} new "generic song list" ${autoPlural("item", addedBtnsCount)} in list`, listElem);
  };

  // after no more calls within 750ms, check again to fix issues with drag & drop
  const debouncedIdleSongListCheck = debounce((songLists: NodeListOf<HTMLElement>) => {
    doSongListsChecks(songLists, true);
  }, 750, "idle");

  const doSongListsChecks = (songLists: NodeListOf<HTMLElement>, isDebounced = false) => {
    for(const list of songLists) {
      if(getFeature("listButtonsPlacement") === "everywhere" || getFeature("listButtonsPlacement") === "genericLists")
        tryAddGenericListQueueBtns(list);
      if(getFeature("swapLikeDislikeButtons"))
        checkSwapLikeDislikeBtns(list);
    }
    !isDebounced && debouncedIdleSongListCheck(songLists);
  };

  addSelectorListener("body", getSelector("songLists", "all"), {
    all: true,
    debounce: Math.floor(1000 / 6),
    listener: doSongListsChecks,
  });

  const onScrollPaths = ["/playlist", "/channel"];
  window.addEventListener("scroll", () => {
    if(onScrollPaths.some(path => location.pathname.startsWith(path)))
      debouncedIdleSongListCheck(document.querySelectorAll(getSelector("songLists", "all")));
  }, { capture: true });

  siteEvents.on("pathChanged", () => {
    const songLists = document.querySelectorAll<HTMLElement>(getSelector("songLists", "all"));
    if(songLists.length > 0)
      doSongListsChecks(songLists);
  });
}

/** Checks if the like and dislike buttons exist in the given song list and swaps them if the feature is enabled. */
function checkSwapLikeDislikeBtns(songList: HTMLElement) {
  if(!getFeature("swapLikeDislikeButtons"))
    return;

  songList.querySelectorAll<HTMLElement>(getSelector("watchPage", "dislikeBtn"))
    .forEach((dislikeBtn) => {
      const parent = dislikeBtn.parentElement;
      if(!parent || parent.classList.contains("bytm-swapped-like-dislike"))
        return;

      const likeBtn = parent.querySelector<HTMLElement>(getSelector("watchPage", "likeBtn"));

      if(likeBtn) {
        parent.classList.add("bytm-swapped-like-dislike");
        transplantElement(dislikeBtn, likeBtn);
      }
    });
}

//#region add queue btns

/**
 * Adds the buttons to each item in the current song queue.  
 * Also observes for changes to add new buttons to new items in the queue.
 * @param queueItem The element with tagname `ytmusic-player-queue-item` or `ytmusic-responsive-list-item-renderer` to add queue buttons to
 * @param listType The type of list the queue item is in
 * @param classes Extra CSS classes to apply to the container
 * @param insertPosition Where to insert the button container in relation to the parent element
 */
async function addQueueButtons(
  queueItem: HTMLElement,
  containerParentSelector: string | undefined = undefined,
  listType: "currentQueue" | "genericList" = "currentQueue",
  classes: string[] = [],
  insertPosition: "child" | "beforeParent" | "afterParent" = "child",
) {
  containerParentSelector ??= getSelector("songLists", "allCurrentQueueItemsSongInfo_global");

  const queueBtnsCont = createElement("div");
  queueBtnsCont.classList.add(...["bytm-queue-btn-container", ...classes]);

  const [lyricsIconUrl, deleteIconUrl, spinnerIconUrl] = await Promise.all(([
    "icon-lyrics",
    "icon-delete",
    "icon-spinner",
  ] as const)
    .map((icon) => getResourceUrl(icon)));

  await preloadImages([lyricsIconUrl, deleteIconUrl, spinnerIconUrl]);

  //#region lyrics btn
  let lyricsBtnElem: HTMLAnchorElement | undefined;

  if(getFeature("lyricsQueueButton")) {
    lyricsBtnElem = await createLyricsBtn(undefined, false);

    lyricsBtnElem.classList.add("bytm-song-list-item-btn");
    lyricsBtnElem.ariaLabel = lyricsBtnElem.title = t("open_lyrics");
    lyricsBtnElem.style.display = "inline-flex";
    lyricsBtnElem.style.visibility = "initial";
    lyricsBtnElem.style.pointerEvents = "initial";
    lyricsBtnElem.role = "link";
    lyricsBtnElem.tabIndex = 0;

    onInteraction(lyricsBtnElem, async (e: MouseEvent | KeyboardEvent) => {
      const thumbSrc = queueItem.querySelector<HTMLImageElement>(getSelector("songLists", "queueItemThumbnailImg"))?.src;
      const isVideo = thumbSrc ? thumbSrc.includes("ytimg.com/vi/") : true;

      // TODO: if isVideo, use just the song title, not the artist name
      // TODO:FIXME: for playlists on YTM, the item subtitle is wrongly used, which is the amount of plays, not the artist's name - example: https://music.youtube.com/playlist?list=OLAK5uy_lcB9vAbh-A1pbJbgGAaZNA7y44qC3wvmc

      let song: string | null | undefined,
        artist: string | null | undefined;

      if(listType === "currentQueue") {
        const songInfo = queueItem.querySelector<HTMLElement>(getSelector("songLists", "allCurrentQueueItemsSongInfo_global"));
        if(!songInfo)
          return loggers.songLists.error("Couldn't find song info element in queue item", queueItem);

        const [songEl, artistEl] = songInfo.querySelectorAll<HTMLElement>(getSelector("songLists", "currentQueueSongAndArtistNames"));
        song = songEl?.textContent;
        artist = artistEl?.textContent;
      }
      else if(listType === "genericList") {
        const songEl = queueItem.querySelector<HTMLElement>(getSelector("songLists", "genericListSongName"));
        let artistEl: HTMLElement | null = null;

        if(location.pathname.startsWith("/playlist"))
          artistEl = document.querySelector<HTMLElement>(getSelector("songLists", "playlistPageArtistName"));
        if(!artistEl || !artistEl.textContent)
          artistEl = queueItem.querySelector<HTMLElement>(getSelector("songLists", "genericListArtistName"));

        song = songEl?.textContent;
        artist = artistEl?.textContent;

        if(!artist) {
          // new playlist design
          artistEl = document.querySelector<HTMLElement>(getSelector("songLists", "playlistPageArtistNameAlternate"));
          artist = artistEl?.textContent;
        }
      }
      else
        return loggers.songLists.error("Invalid list type:", listType);

      // hate doing it like this but there's nothing else in the DOM indicating what format the title is in
      if(song && isVideo && song.includes("-")) {
        artist = song.split("-")[0]?.trim();
        song = song.split("-").slice(1).join("-").trim();
      }

      if(!song || !artist)
        return loggers.songLists.error("Couldn't get song or artist name from queue item - song:", song, "- artist:", artist);

      let lyricsUrl: string | undefined;

      const artistsSan = sanitizeArtists(artist);
      const songSan = sanitizeSong(song);
      const splitTitle = splitVideoTitle(songSan);

      const cachedLyricsEntry = songSan.includes("-")
        ? getLyricsCacheEntry(splitTitle.artist, splitTitle.song)
        : getLyricsCacheEntry(artistsSan, songSan);

      e.preventDefault();
      e.stopImmediatePropagation();

      if(cachedLyricsEntry)
        lyricsUrl = resolveLyricsUrl(cachedLyricsEntry.path);
      else if(!queueItem.hasAttribute("data-bytm-loading")) {
        const imgEl = lyricsBtnElem?.querySelector<HTMLImageElement | HTMLElement>("img, svg");

        if(!cachedLyricsEntry) {
          queueItem.setAttribute("data-bytm-loading", "");

          if(imgEl) {
            if(imgEl.tagName === "IMG") {
              (imgEl as HTMLImageElement).src = await getResourceUrl("icon-spinner");
              imgEl?.classList.add("bytm-spinner");
            }
            else if(lyricsBtnElem) {
              setInnerHtml(lyricsBtnElem, await resourceAsString("icon-spinner"));
              lyricsBtnElem.querySelector("svg")?.classList.add("bytm-generic-btn-img", "bytm-spinner");
            }
          }
        }

        const cachedPath = (cachedLyricsEntry as unknown as LyricsCacheEntry)?.path;
        lyricsUrl = cachedPath
          ? resolveLyricsUrl(cachedPath)
          : await fetchLyricsUrlTop(artistsSan, songSan);

        if(lyricsUrl) {
          emitInterface("bytm:lyricsLoaded", {
            type: "queue",
            artists: artist,
            title: song,
            url: lyricsUrl,
          });
        }

        if(lyricsBtnElem)
          lyricsBtnElem.dataset.state = lyricsUrl ? "ready" : "error";

        const resetImgElem = async () => {
          if(imgEl) {
            if(imgEl.tagName === "IMG") {
              (imgEl as HTMLImageElement).src = lyricsIconUrl;
              imgEl?.classList.remove("bytm-spinner");
            }
            else if(lyricsBtnElem) {
              setInnerHtml(lyricsBtnElem, await resourceAsString("icon-lyrics"));
              lyricsBtnElem.querySelector("svg")?.classList.add("bytm-generic-btn-img");
            }
          }
        };

        if(!cachedLyricsEntry) {
          queueItem.removeAttribute("data-bytm-loading");

          // so the new image doesn't "blink"
          setTimeout(() => resetImgElem(), 100);
        }

        if(!lyricsUrl) {
          resetImgElem();
          if(await showPrompt({ type: "confirm", message: t("lyrics_not_found_confirm_open_search") }))
            openInTab(`https://genius.com/search?q=${encodeURIComponent(`${artistsSan} - ${songSan}`)}`);
          return;
        }
      }

      lyricsUrl && openInTab(lyricsUrl);
    }, {
      capture: true,
    });
  }

  //#region delete btn
  let deleteBtnElem: HTMLAnchorElement | undefined;

  if(getFeature("deleteFromQueueButton")) {
    deleteBtnElem = createElement("a");
    deleteBtnElem.ariaLabel = deleteBtnElem.title = (listType === "currentQueue" ? t("remove_from_queue") : t("delete_from_list"));
    deleteBtnElem.classList.add("ytmusic-player-bar", "bytm-delete-from-queue", "bytm-generic-btn", "bytm-song-list-item-btn");
    deleteBtnElem.role = "button";
    deleteBtnElem.tabIndex = 0;
    deleteBtnElem.style.visibility = "initial";

    const delImgElem = createElement("img");
    delImgElem.classList.add("bytm-generic-btn-img");
    delImgElem.src = deleteIconUrl;

    onInteraction(deleteBtnElem, async (e: MouseEvent | KeyboardEvent) => {
      e.preventDefault();
      e.stopImmediatePropagation();

      delImgElem.src = spinnerIconUrl;
      delImgElem.classList.add("bytm-spinner");

      // container of the queue item popup menu - element gets reused for every queue item
      let queuePopupCont = document.querySelector<HTMLElement>(getSelector("songLists", "queueItemPopoverContainer"));
      try {
        // three dots button to open the popup menu of a queue item
        const dotsBtnElem = queueItem.querySelector<HTMLButtonElement>(getSelector("songLists", "queueItemDotsBtn"));

        if(dotsBtnElem) {
          if(queuePopupCont)
            queuePopupCont.setAttribute("data-bytm-hidden", "true");

          dotsBtnElem.click();
        }
        else {
          loggers.songLists.info("Couldn't find three dots button in queue item, trying to open the context menu manually");
          queueItem.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: false }));
        }

        queuePopupCont = document.querySelector<HTMLElement>(getSelector("songLists", "queueItemPopoverContainer"));
        queuePopupCont?.setAttribute("data-bytm-hidden", "true");

        await pauseFor(15);

        delImgElem.src = deleteIconUrl;
        delImgElem.classList.remove("bytm-spinner");

        const removeFromQueueOrPlaylistBtn = queuePopupCont?.querySelector<HTMLElement>(getSelector("songLists", "queueItemPopoverRemoveFromListBtn"));
        const removeFromQueueBtnOptional = queuePopupCont?.querySelector<HTMLElement>(getSelector("songLists", "queueItemPopoverRemoveFromListBtnOptional"));

        let removeFromQueueBtn: HTMLElement | undefined;

        // in regular queues, the 3rd item is "remove from queue"
        // in playlists, the 3rd item is "remove from playlist", and the 4th item is "remove from queue"
        if(removeFromQueueBtnOptional && removeFromQueueBtnOptional?.previousElementSibling === removeFromQueueOrPlaylistBtn)
          removeFromQueueBtn = removeFromQueueBtnOptional;
        else if(removeFromQueueOrPlaylistBtn)
          removeFromQueueBtn = removeFromQueueOrPlaylistBtn;

        removeFromQueueBtn?.click();

        // queue items aren't removed automatically outside of the current queue
        if(removeFromQueueBtn && listType === "genericList") {
          await pauseFor(200);
          clearInner(queueItem);
          queueItem.remove();
        }

        if(!removeFromQueueBtn) {
          loggers.songLists.error("Couldn't find 'remove from queue' button in queue item three dots menu.\nPlease make sure all autoplay restrictions on your browser's side are disabled for this page.");
          dotsBtnElem?.click();
          delImgElem.src = await getResourceUrl("icon-error");
          if(deleteBtnElem)
            deleteBtnElem.ariaLabel = deleteBtnElem.title = (listType === "currentQueue" ? t("couldnt_remove_from_queue") : t("couldnt_delete_from_list"));
        }
      }
      catch(err) {
        loggers.songLists.error("Couldn't remove song from queue due to error:", err);
      }
      finally {
        queuePopupCont?.removeAttribute("data-bytm-hidden");
      }
    });

    deleteBtnElem.appendChild(delImgElem);
  }

  lyricsBtnElem && queueBtnsCont.appendChild(createRipple(lyricsBtnElem));
  deleteBtnElem && queueBtnsCont.appendChild(createRipple(deleteBtnElem));

  const parentEl = queueItem.querySelector<HTMLElement>(containerParentSelector);
  if(insertPosition === "child")
    parentEl?.appendChild(queueBtnsCont);
  else if(insertPosition === "beforeParent")
    parentEl?.before(queueBtnsCont);
  else if(insertPosition === "afterParent")
    parentEl?.after(queueBtnsCont);

  queueItem.classList.add("bytm-has-queue-btns");
}

//#region track numbers

/** Adds track numbers to each item in every song list */
export async function addTrackNumbers() {
  (async () => {
    const promises: Promise<void | unknown>[] = [];

    const siteSel = getFeature("songListTrackNumbersDomains");
    const location = getFeature("songListTrackNumbers");

    if(siteSel !== "all" && siteSel !== getDomain())
      return;

    try {
      if(location === "genericLists" || location === "everywhere")
        promises.push(addStyleFromResource("css-track_numbers_song_lists"));
      if(location === "currentQueue" || location === "everywhere")
        promises.push(addStyleFromResource("css-track_numbers_current_queue"));
    }
    catch(err) {
      loggers.songLists.error("Couldn't add track numbers style:", err);
    }

    await Promise.allSettled(promises);

    loggers.songLists.log("Added track numbers style - for location(s):", location);
  })();
}
