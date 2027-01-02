import { autoPlural, compress, createTable, CustomError, decompress, pauseFor, secsToTimeStr, type LooseUnion, type Stringifiable, type TableColumnAlign, getUnsafeWindow, isDomLoaded, onDomLoad as onDomLoadedUu, preloadImages } from "@sv443-network/userutils";
import { initBindings } from "@/bindings.ts";
import { initStaticData } from "@util/data.js";
import { enableDiscardBeforeUnload } from "@util/unloadGuard.ts";
import { addStyle, addStyleFromResource, copyToClipboard, downloadFile, setGlobalCssVars } from "@util/dom.ts";
import { serializeLogs } from "@util/logging.ts";
import { initResourceCache, reloadTab, resourceFetches } from "@util/misc.ts";
import { reloadAllTabs, broadcastTxID, emitBroadcast, initBroadcast, type BroadcastPacketDataMap } from "@util/broadcast.ts";
import { getResourceUrl } from "@util/resourceUrl.ts";
import { getLocale, t, tl, type TrKey } from "@util/translations.ts";
import { initVersionSessionCounter } from "@util/versionSessions.ts";
import { getSelector } from "@util/staticData.ts";
import { clearConfig, getFeature, getFeatures } from "@/config.ts";
import { initConfig } from "@/configInit.ts";
import { assetSource, buildNumber, compressionFormat, defaultLogLevel, initTime, mode, rawConsts, scriptInfo } from "@/constants.ts";
import { getDomain } from "@util/domain.ts";
import { setLogLevel } from "@util/logging.ts";
import { getSessionId } from "@util/misc.ts";
import { initTranslations, setLocale } from "@util/translations.ts";
import { loggers } from "@util/logging.ts";
import { measureInitDuration, perfReport } from "@util/perf.js";
import { getScriptHandler } from "@util/scriptHandler.ts";
import { createElement } from "@util/element.ts";
import { initSiteEvents, siteEvents } from "@/siteEvents.ts";
import { devPluginToken, preInitInterface, initPlugins, preInitPlugins, unregisterPlugins, getRegisteredPlugins, reloadPluginData } from "@/interface.ts";
import { emitInterface } from "@/core/interfaceEvents.ts";
import { initObservers, addSelectorListener, globservers } from "@/observers.ts";
import { downloadData, getDSSerializer } from "@/serializers.ts";
import { getWelcomeDialog } from "@dialog/welcome.ts";
import { showPrompt } from "@dialog/prompt.ts";
import { mountCfgMenu, openCfgMenu } from "@menu/menu.ts";
import {
  addWatermark, initRemShareTrackParam,
  fixSpacing, initTruncatePlayerBarSubtitles,
  initThumbnailOverlay, fixHdrIssues,
  initShowVotes, initSwapLikeDislikeBtns,
  initWatchPageFullSize, initAboveQueueBtns,
  initHideCursorOnIdle, addAnchorImprovements,
  addConfigMenuOptionYT, addConfigMenuOptionYTM,
  improveLogo, initSearchableLists,
} from "@feat/layout.ts";
import { initVolumeFeatures, initExponentialVolume } from "@feat/volume.ts";
import { initCurrentQueue, initQueueButtons, addTrackNumbers } from "@feat/songLists.ts";
import {
  initBeforeUnloadHook, initAutoCloseToasts, initRememberVideoTime,
  initAutoScrollToActiveSong, initStillThere,
} from "@feat/behavior.ts";
import { initArrowKeySkip, initFrameSkip, initNumKeysSkip } from "@feat/input.ts";
import { initAutoLike } from "@feat/autoLike.ts";
import { initHotkeys } from "@feat/hotkeys.ts";
import { addPlayerBarLyricsBtn } from "@feat/lyrics.ts";
import { initLyricsCache } from "@feat/lyricsCache.ts";
import {
  disableDarkReader, fixSponsorBlock,
  fixThemeSong, setThemeSongVisualizerOpacity,
} from "@feat/integrations.ts";
import { initVersionCheck } from "@feat/versionCheck.ts";
import { LogLevel, type FeatureGroupKey, type FeatureKey, type GHEmoji, type PerformanceReport, type ResourceKey } from "@/types.ts";
import localesJson from "@asset/locales.json" with { type: "json" };
import resourcesJson from "@asset/resources.json" with { type: "json" };
import packageJson from "@root/package.json" with { type: "json" };
import { getAllDataExImDialog } from "@dialog/allDataExIm.ts";

//#region >> console watermark

{
  // console watermark with sexy gradient
  const [styleGradient, gradientContBg] = (() => {
    switch(mode) {
    case "production": return ["background: rgb(165, 57, 36); background: linear-gradient(90deg, rgb(154, 31, 103) 0%, rgb(135, 31, 31) 40%, rgb(165, 57, 36) 100%);", "rgb(165, 57, 36)"] as const;
    case "development": return ["background: rgb(72, 66, 178); background: linear-gradient(90deg, rgb(38, 160, 172) 0%, rgb(33, 48, 158) 40%, rgb(72, 66, 178) 100%);", "rgb(72, 66, 178)"] as const;
    }
  })();
  const styleCommon = "color: #fff; font-size: 1.3rem;";

  const poweredBy = `Powered by:
─ Lots of ambition and dedication
─ The work of various contributors: https://github.com/Sv443/BetterYTM#special-thanks
─ My song metadata API: https://api.sv443.net/geniurl
─ My core utility library: https://github.com/Sv443-Network/CoreUtils
─ My DOM utility library: https://github.com/Sv443-Network/UserUtils
─ This library for semver comparison: https://github.com/omichelsen/compare-versions
─ This TrustedTypes-compatible HTML sanitization library: https://github.com/cure53/DOMPurify
─ This markdown parser library: https://github.com/markedjs/marked
─ This tiny event listener library: https://github.com/ai/nanoevents
─ TypeScript and the tslib runtime: https://github.com/microsoft/TypeScript
─ The Cousine font: https://fonts.google.com/specimen/Cousine`;

  console.log(
    `\
%c${scriptInfo.name}%cv${scriptInfo.version}%c • ${scriptInfo.namespace}%c

Build #${buildNumber}${mode === "development" ? " (dev mode)" : ""}

%c${poweredBy}`,
    `${styleCommon} ${styleGradient} border-radius: 3px 0px 0px 3px; font-weight: bold; padding-left: 6px; padding-right: 6px;`,
    `${styleCommon} border-radius: 0px 3px 3px 0px; background-color: ${gradientContBg}; padding-left: 8px; padding-right: 8px;`,
    "color: #fff; font-size: 1.2rem;",
    "padding: initial; font-size: 0.9rem;",
    "padding: initial; font-size: 1rem;",
  );
}

//#region >> pre-init

/** Stuff that needs to be called ASAP */
function preInit() {
  try {
    // wire up the late-bound implementations before anything can call into them
    initBindings();

    perfReport.start = Date.now();

    const unsupportedHandlers = [
      "FireMonkey",
    ];

    if(unsupportedHandlers.includes(GM.info?.scriptHandler ?? "")) { // (translations not loaded yet)
      const msg = `⚠️⚠️⚠️\nBetterYTM does not work when using ${GM.info?.scriptHandler ?? "(unknown)"} as the userscript manager extension and will be disabled.\nIt's highly recommended you use either ViolentMonkey, TamperMonkey or GreaseMonkey.\n⚠️⚠️⚠️`;
      // document.body may not exist yet this early - calling alert() before it does can crash other extensions that hook into the native prompt dialog
      if(isDomLoaded())
        alert(msg);
      else
        onDomLoadedUu().then(() => alert(msg));
      return;
    }

    setLogLevel(defaultLogLevel);

    initBroadcast();

    // @util/broadcast.ts can't call into the plugin interface directly (it sits below it),
    // so the reaction to this packet is wired up here instead
    siteEvents.on("broadcast:pluginsUpdated", () => reloadPluginData());

    preInitInterface();
    preInitPlugins();

    if(getDomain() === "ytm")
      initBeforeUnloadHook();


    // use rawConsts to make sure vite doesn't treeshake it away (yes, I tried `void` already and it doesn't work):
    if(typeof rawConsts !== "object")
      loggers.init.error("rawConsts is not an object??????? (this doesn't actually break the script, but it's still funny it happened)");
      
    perfReport.sinceStart.preInitEnd = Date.now() - perfReport.start;
    init();
  }
  catch(err) {
    return loggers.init.error("Fatal pre-init error:", err);
  }
}

//#region >> init

async function init() {
  try {
    const domain = getDomain();

    // feature config:
    const endCfgDur = measureInitDuration("initConfig");
    const features = await initConfig();
    endCfgDur();
    setLogLevel(features.logLevel);

    const sesId = getSessionId();
    loggers.init.info(`Session started with ID "${sesId === null ? "(Error: sessionStorage not available)" : sesId}"`);

    // resource cache:
    const endResCacheDur = measureInitDuration("initResourceCache");
    await initResourceCache();
    endResCacheDur();

    // lyrics cache:
    const endLyrCacheDur = measureInitDuration("initLyricsCache");
    await initLyricsCache();
    endLyrCacheDur();

    // translations:
    const initLoc = features.locale ?? "en-US";
    await initTranslations(initLoc);
    // since en-US always has the complete set of keys, it needs to always be loaded:
    initLoc !== "en-US" && await initTranslations("en-US");
    setLocale(initLoc);

    // plugins:
    try {
      await initPlugins();
    }
    catch(err) {
      loggers.init.error("Plugin loading error:", err);
      emitInterface("bytm:fatalError", "Error while loading plugins");
    }

    // pre-DOM-load features:

    if(features.disableBeforeUnloadPopup && domain === "ytm")
      enableDiscardBeforeUnload();

    if(features.rememberSongTime)
      initRememberVideoTime();

    // wait for DOM load before continuing init:
    if(!isDomLoaded())
      document.addEventListener("DOMContentLoaded", () => onDomLoad(), { once: true });
    else
      onDomLoad();
  }
  catch(err) {
    loggers.init.error("Fatal error:", err);
    const msg = `\
${scriptInfo.name} encountered a fatal error during initialization and will not work correctly, if at all.
For information on what caused this error, please refer to the JS console.

${assetSource === "local"
    ? `⚠️ The assetSource constant is set to "local", so this is likely due to the development server not running. This can be confirmed if there are NetworkErrors in the console when fetching ${scriptInfo.name} resources.\nPlease run "pnpm dev" or "pnpm serve" in the project directory and reload the page.`
    : `Please report this bug using the issue tracker on GitHub:\n${packageJson.bugs.url}\n\nFor now, you can try reinstalling the script or downgrading to a previous version that worked for you.`
}${mode === "development"
  ? `\n\n⚠️ You're running a development version of the script, so it might just be in a broken state at the moment. Either downgrade to the latest stable release, or check back later on the following page for an updated version:\n${packageJson.devVersionUrl}`
  : ""
}`;
    // document.body may not exist yet this early - calling alert() before it does can crash other extensions that hook into the native prompt dialog
    if(!isDomLoaded())
      await onDomLoadedUu();
    alert(msg);
  }
}

//#region >> onDomLoad

/** Called when the DOM has finished loading and can be queried and altered by the userscript */
async function onDomLoad() {
  perfReport.sinceStart.domLoaded = Date.now() - perfReport.start;

  const domain = getDomain();
  const feats = getFeatures();
  const ftInit = [] as [key: LooseUnion<FeatureKey | FeatureGroupKey>, Promise<void | unknown>][];

  // for being able to query styles based on domain (just prefix any CSS selector with ".bytm-dom-yt " or ".bytm-dom-ytm ")
  document.body.classList.add(`bytm-dom-${domain}`);
  // for being able to add a `1,0,0` specificity to any CSS selector (by prefixing it with "#body ")
  if(!document.body.getAttribute("id"))
    document.body.id = "body";

  // needs to run synchronously before any async volume-setting code (initVolumeFeatures) to avoid a microtask vs macrotask race condition
  initExponentialVolume();

  // initialize data.json and check for active alerts
  const endStaticDataDur = measureInitDuration("initStaticData");
  await initStaticData();
  endStaticDataDur();

  // initialize DOM globals:
  try {
    initObservers(feats);

    // run detached:
    setTimeout(() => {
      const endInitGlobalDur = measureInitDuration("initGlobals_deferred");
      initGlobalCss();

      Promise.allSettled([
        injectCssBundle(),
        initVersionCheck(),
      ]).then(() => endInitGlobalDur());

      initSiteEvents();

      mountCfgMenu();
    }, 0);
  }
  catch(err) {
    loggers.init.error("Encountered error in pre-init:", err);
  }

  loggers.init.info(`DOM loaded and feature pre-init finished, now initializing all feature entrypoints for domain "${domain}"...`, LogLevel.Info);

  try {
    await initVersionSessionCounter();

    //#region welcome dlg

    if(typeof await GM.getValue("bytm-installed") !== "string") {
      // open welcome menu with language selector
      const dlg = await getWelcomeDialog();
      dlg.on("close", () => GM.setValue("bytm-installed", JSON.stringify({ timestamp: Date.now(), version: scriptInfo.version })));
      loggers.init.info("Showing welcome menu");
      await dlg.open();
      await dlg.once("close");
    }

    if(domain === "ytm") {
      //#region (ytm) layout

      ftInit.push(["addWatermark", (async () => {
        await improveLogo();
        if(feats.watermarkEnabled)
          await addWatermark();
      })()]);

      if(feats.fixSpacing)
        ftInit.push(["fixSpacing", fixSpacing()]);

      if(feats.truncatePlayerBarSubtitles)
        ftInit.push(["truncatePlayerBarSubtitles", initTruncatePlayerBarSubtitles()]);

      ftInit.push(["thumbnailOverlay", initThumbnailOverlay()]);

      if(feats.hideCursorOnIdle)
        ftInit.push(["hideCursorOnIdle", initHideCursorOnIdle()]);

      if(feats.fixHdrIssues)
        ftInit.push(["fixHdrIssues", fixHdrIssues()]);

      if(feats.showVotes)
        ftInit.push(["showVotes", initShowVotes()]);

      if(feats.swapLikeDislikeButtons)
        ftInit.push(["swapLikeDislikeBtns", initSwapLikeDislikeBtns()]);

      if(feats.watchPageFullSize)
        ftInit.push(["watchPageFullSize", initWatchPageFullSize()]);

      //#region (ytm) volume

      ftInit.push(["volumeFeatures", initVolumeFeatures()]);

      //#region (ytm) song lists

      ftInit.push(["initCurrentQueue", initCurrentQueue()]);

      if(feats.lyricsQueueButton || feats.deleteFromQueueButton)
        ftInit.push(["queueButtons", initQueueButtons()]);

      ftInit.push(["aboveQueueButtons", initAboveQueueBtns()]);

      //#region (ytm) behavior

      if(feats.closeToastsTimeout > 0)
        ftInit.push(["autoCloseToasts", initAutoCloseToasts()]);

      ftInit.push(["autoScrollToActiveSong", initAutoScrollToActiveSong()]);

      ftInit.push(["yesImStillThere", initStillThere()]);

      //#region (ytm) input

      ftInit.push(["arrowKeySkip", initArrowKeySkip()]);

      ftInit.push(["frameSkip", initFrameSkip()]);

      if(feats.anchorImprovements)
        ftInit.push(["anchorImprovements", addAnchorImprovements()]);

      //#region (ytm) lyrics

      if(feats.geniusLyrics)
        ftInit.push(["playerBarLyricsBtn", addPlayerBarLyricsBtn()]);

      // #region (ytm) integrations

      if(feats.sponsorBlockIntegration)
        ftInit.push(["sponsorBlockIntegration", fixSponsorBlock()]);

      if(feats.themeSongVisualizerOpacity !== 100)
        ftInit.push(["themeSongVisualizerOpacity", setThemeSongVisualizerOpacity()]);

      if(feats.themeSongIntegration)
        ftInit.push(["themeSongIntegration", Promise.allSettled([fixThemeSong(), addStyleFromResource("css-hide_themesong_logo")])]);

      if(feats.removeThumbnailRatingBar)
        ftInit.push(["removeThumbnailRatingBar", (async () => void await addStyleFromResource("css-remove_thumb_rating_bar"))()]);
    }

    //#region (ytm+yt) cfg menu
    try {
      if(domain === "ytm") {
        addSelectorListener("popupContainer", getSelector("layout", "ytmConfigMenuOptionContainer"), {
          listener: addConfigMenuOptionYTM,
        });
      }
      else if(domain === "yt") {
        addSelectorListener<0, "yt">("ytPopupContainer", getSelector("layout", "ytConfigMenuOptionContainerChild"), {
          continuous: true,
          listener: (el) => {
            const containerEl = el.closest(getSelector("layout", "ytConfigMenuOptionContainerParent"));

            if(containerEl?.querySelector(".bytm-yt-cfg-menu-option"))
              return;

            const subsecEl = containerEl?.querySelector<HTMLElement>(getSelector("layout", "ytConfigMenuOptionContainerSubsection"));
            subsecEl && addConfigMenuOptionYT(subsecEl);
          },
        });
      }
    }
    catch(err) {
      loggers.init.error("Couldn't add config menu option:", err);
    }

    if(["ytm", "yt"].includes(domain)) {
      //#region (ytm+yt) layout

      if(feats.removeShareTrackingParamSites)
        ftInit.push(["initRemShareTrackParam", initRemShareTrackParam()]);

      if(feats.searchablePlaylistPopupsEnabled || feats.searchableSongListsEnabled)
        ftInit.push(["searchableLists", initSearchableLists()]);

      //#region (ytm+yt) song lists

      if(feats.songListTrackNumbersEnabled)
        ftInit.push(["songListTrackNumbers", addTrackNumbers()]);

      //#region (ytm+yt) input

      ftInit.push(["hotkeys", initHotkeys()]);

      if(feats.autoLikeChannels)
        ftInit.push(["autoLikeChannels", initAutoLike()]);

      ftInit.push(["numKeysSkip", initNumKeysSkip()]);

      //#region (ytm+yt) integrations

      if(feats.disableDarkReaderSites !== "none")
        ftInit.push(["disableDarkReaderSites", disableDarkReader()]);
    }

    emitInterface("bytm:featureInitStarted");

    const initStartTs = perfReport.featureStart = Date.now();
    const initTimeout = (feats.initTimeout > 0 ? feats.initTimeout : 8_000);
    const initializedFeats: string[] = [];

    const endFeatInitDur = measureInitDuration("featuresAllReady_deferred");

    (() =>
      Promise.race([
        pauseFor(initTimeout),
        Promise.allSettled(
          ftInit.map(([name, prom]) =>
            new Promise(async (res) => {
              const v = await prom;
              perfReport.featureDurations = {
                ...(perfReport.featureDurations ?? {}),
                [name]: Date.now() - initStartTs,
              } as PerformanceReport["featureDurations"];
              initializedFeats.push(name);
              emitInterface("bytm:featureInitialized", name);
              emitInterface(`bytm:featureInitialized:${name}` as "bytm:featureInitialized:id");
              res(v);
            })
          )
        ),
      ]).then(() => {
        endFeatInitDur();
        emitInterface("bytm:allReady");
        perfReport.sinceStart.allReady = Date.now() - initStartTs;
        if(initializedFeats.length < ftInit.length) {
          loggers.init.errorNoToast(`Only ${initializedFeats.length} out of ${ftInit.length} feature entrypoints initialized within the limit of ${initTimeout}ms. These ones have timed out:${
            ftInit.reduce((a, [name]) => initializedFeats.includes(name) ? a : `${a}\n- ${name}`, "")
          }`);
        }
        else
          loggers.init.info(`Done initializing ${initializedFeats.length} / ${ftInit.length} feature entrypoints in ${Math.floor(Date.now() - initStartTs)}ms`, LogLevel.Info);
      })
    )();

    // ensure site adjusts itself to new global CSS
    getUnsafeWindow().dispatchEvent(new Event("resize", { bubbles: true, cancelable: true }));

    // preload icons
    preloadResources();

    perfReport.sinceStart.ready = Date.now() - perfReport.start;
    emitInterface("bytm:ready");

    try {
      registerDevCommands();
    }
    catch(e) {
      loggers.init.warn("Couldn't register dev menu commands:", e);
    }

    try {
      runDevTreatments();
    }
    catch(e) {
      loggers.init.warn("Couldn't run dev treatments:", e);
    }
  }
  catch(err) {
    loggers.init.error("Feature error:", err);
    emitInterface("bytm:fatalError", "Error while initializing features");
  }
  finally {
    perfReport.sinceStart.postInitEnd = Date.now() - perfReport.start;
  }
}

//#region preload resources

/** Preloads all resources that should be preloaded */
async function preloadResources() {
  const preloadAssetRegex = new RegExp(resourcesJson.preloadAssetPattern);
  const urlPromises = Object.keys(resourcesJson.resources)
    .filter(k => preloadAssetRegex.test(k))
    .map(k => getResourceUrl(k as ResourceKey));
  const urls = await Promise.all(urlPromises);
  if(urls.length > 0)
    loggers.init.log("Preloading", urls.length, "of", Object.keys(resourcesJson.resources).length, "resources");
  else
    loggers.init.info("No resources to preload");
  await preloadImages(urls);
}

//#region >> css

/** Inserts the bundled CSS files imported throughout the script into a <style> element in the <head> */
async function injectCssBundle() {
  if(!await addStyleFromResource("css-bundle"))
    loggers.init.error("Couldn't inject CSS bundle due to an error");
}

/** Initializes global CSS values */
function initGlobalCss() {
  try {
    initFonts();

    const applyVars = () => {
      setGlobalCssVars({
        "inner-height": `${window.innerHeight}px`,
        "outer-height": `${window.outerHeight}px`,
        "inner-width": `${window.innerWidth}px`,
        "outer-width": `${window.outerWidth}px`,
      });
    };

    window.addEventListener("resize", applyVars);
    applyVars();
  }
  catch(err) {
    loggers.init.error("Couldn't initialize global CSS:", err);
  }
}

async function initFonts() {
  const fonts = {
    "Cousine": {
      woff: await getResourceUrl("font-cousine_woff"),
      woff2: await getResourceUrl("font-cousine_woff2"),
      truetype: await getResourceUrl("font-cousine_ttf"),
    },
  };

  let css = "";
  for(const [fontName, urls] of Object.entries(fonts))
    css += `\
@font-face {
  font-family: "${fontName}";
  src: ${
  Object.entries(urls)
    .map(([type, url]) => `url("${url}") format("${type}")`)
    .join(", ")
};
  font-weight: normal;
  font-style: normal;
  font-display: swap;
}`;

  addStyle(css, "fonts");
}

//#region >> dev menu cmds

/** Registers dev commands using `GM.registerMenuCommand` */
function registerDevCommands() {
  const scriptHandler = getScriptHandler();
  const isLtr = localesJson?.[getLocale()]?.textDir !== "rtl";

  const isDev = mode === "development";
  const isAdv = getFeature("advancedMode");
  const isAny = isDev || isAdv;

  const registerCmd = (emoji: string, emojiUrl: GHEmoji, trKey: TrKey & `menu_command.${string}`, fn: (() => void | unknown | Promise<void | unknown>), opts?: {
    /** An icon for the list and collapsed view - available on Violentmonkey >= 2.31.1 */
    icon?: string;
    /** Tooltip title of the command - available in Violentmonkey */
    title?: string;
    /** Whether to auto-close the popup after the user invoked the command - defaults to `true` - available on Violentmonkey */
    autoClose?: boolean;
    /** Quick access key - available on Tampermonkey */
    accessKey?: string;
  }) => {
    if(scriptHandler === "violentmonkey" && !opts?.icon)
      (opts ??= {}).icon = emojiUrl;

    GM.registerMenuCommand(
      scriptHandler === "violentmonkey"
        ? t(trKey)
        : (
          isLtr
            ? `${emoji} ${t(trKey)}`
            : `${t(trKey)} ${emoji}`
        ),
      fn,
      // @ts-expect-error no way really of making this compatible with multiple @types/ packages
      scriptHandler === "violentmonkey"
        ? opts
        : opts?.accessKey
    );
  };

  // #region open_cfg_menu
  registerCmd("⚙️", "<$GH_EMOJI_URL:gear>", "menu_command.open_cfg_menu", () => openCfgMenu());

  // #region reset_config
  registerCmd("♻️", "<$GH_EMOJI_URL:recycle>", "menu_command.reset_config", async () => {
    const message = t("menu_command.reset_config.confirm");
    try {
      if(await showPrompt({
        type: "confirm",
        message,
        confirmBtnText: t("reset"),
      })) {
        await clearConfig();
        await reloadTab();
      }
    }
    catch {
      // fallback if DOM isn't modifiable for some reason, like a fatal error during init
      if(confirm(message)) {
        await clearConfig();
        await reloadTab();
      }
    }
  });

  // #region gm_storage_list_decompressed
  isAny && registerCmd("🔍", "<$GH_EMOJI_URL:mag>", "menu_command.gm_storage_list_decompressed", async () => {
    const keys = await GM.listValues();
    loggers.command.log(`GM values (${keys.length}):`);
    if(keys.length === 0)
      loggers.command.log("  No values found.");

    const values = {} as Record<string, Stringifiable | undefined>;
    let longestKey = 0;

    const decodeError = (key: string, err: unknown) => loggers.command.error(`  "${key}"${" ".repeat(longestKey - key.length)} -> [!!!!!] Decoding Error: ${err}`);

    for(const key of keys) {
      try {
        const isDatKey = key.startsWith("__ds-") && key.endsWith("-dat");
        /** Extracted DataStore ID */
        const dsID = isDatKey ? key.substring(5, key.length - 4) : null;
        /** Whether a -dat key is encoded. Assumes that compressionFormat never changes. */
        const isEncoded = isDatKey
          ? String(await GM.getValue(`__ds-${dsID}-enf`, "null")) !== "null"
          : false;
        const val = await GM.getValue(key, undefined);
        values[key] = typeof val !== "undefined" && isEncoded
          ? await decompress(val, compressionFormat, "string")
          : val;
        longestKey = Math.max(longestKey, key.length);
      }
      catch(err) {
        decodeError(key, err);
      }
    }
    for(const [key, finalVal] of Object.entries(values)) {
      try {
        const isEncoded = key.startsWith("__ds-") ? String(await GM.getValue(`__ds-${key.substring(5)}-enc`, "null")) !== "null" : false;
        const lengthStr = String(finalVal).length > 50 ? `(${String(finalVal).length} chars) ` : "";
        loggers.command.log(`  "${key}"${" ".repeat(longestKey - key.length)} -${isEncoded ? "-[decoded]-" : ""}> ${lengthStr}${finalVal}`);
      }
      catch(err) {
        decodeError(key, err);
      }
    }
  });

  // #region gm_storage_delete_all
  isAny && registerCmd("🗑️", "<$GH_EMOJI_URL:wastebasket>", "menu_command.gm_storage_delete_all", async () => {
    const keys = await GM.listValues();
    if(await showPrompt({ type: "confirm", message: t("menu_command.gm_storage_delete_all.confirm", { count: keys.length }), confirmBtnText: t("clear") })) {
      loggers.command.log(`Clearing ${keys.length} GM values:`);
      if(keys.length === 0)
        loggers.command.log("  No values found.");
      for(const key of keys) {
        await GM.deleteValue(key);
        loggers.command.log(`  Deleted ${key}`);
      }
    }
  });

  // #region list_selectorobserver_listeners
  isAny && registerCmd("👂", "<$GH_EMOJI_URL:ear>", "menu_command.list_selectorobserver_listeners", async () => {
    const lines = [] as string[];
    let listenersAmt = 0;
    for(const [obsName, obs] of Object.entries(globservers)) {
      const listeners = obs.getAllListeners();
      lines.push(`- "${obsName}" (${listeners.size} listeners):`);
      [...listeners].forEach(([k, v]) => {
        listenersAmt += v.length;
        lines.push(`    [${v.length}] ${k}`);
        v.forEach(({ all, continuous }, i) => {
          lines.push(`        ${v.length > 1 && i !== v.length - 1 ? "├" : "└"}> ${continuous ? "continuous" : "single-shot"}${all ? ", multiple" : ""}`);
        });
      });
    }
    loggers.command.log(`Showing currently active listeners for ${Object.keys(globservers).length} SelectorObserver instances with ${listenersAmt} total listeners:\n${lines.join("\n")}`);
  });

  // #region compress_or_decompress_text
  isAny && registerCmd("🗜️", "<$GH_EMOJI_URL:clamp>", "menu_command.compress_or_decompress_text", async () => {
    const showFinalPrompt = async (type: "compress" | "decompress", initial: string, result: string) => {
      await showPrompt({
        type: "alert",
        message: t(`menu_command.compress_or_decompress_text.alert.${type === "compress" ? "compressed" : "decompressed"}`, { initialLength: initial.length, resultLength: result.length, result }),
        extraButtons: [
          (dlg) => {
            const btn = createElement("button");
            btn.classList.add("bytm-btn");
            btn.textContent = btn.ariaLabel = t("copy");
            const copyResult = () => copyToClipboard(result);
            btn.addEventListener("click", copyResult);
            dlg.once("destroy", () => btn.removeEventListener("click", copyResult));
            return btn;
          },
        ],
        extraButtonsPosition: "before",
      });
    };

    const showErr = async (type: "compress" | "decompress", err: unknown) => {
      const errMsg = `Error while trying to ${type === "compress" ? "" : "de"}compress`;
      loggers.command.error(errMsg, err);
      await showPrompt({
        type: "alert",
        message: `${errMsg}:\n${err instanceof Error ? `${err.name}: ${err.message}` : String(err)}`,
      });
    };

    await showPrompt({
      type: "prompt",
      message: t("menu_command.compress_or_decompress_text.prompt"),
      textarea: true,
      confirmBtnEnabled: false,
      extraButtons: [
        (dlg) => {
          const btn = createElement("button");
          btn.textContent = btn.ariaLabel = t("compress");
          btn.addEventListener("click", async () => {
            const val = dlg.getInputValue();
            try {
              if(val && val.length > 0) {
                const result = await compress(val, compressionFormat);
                dlg.emitResolve(result);
                dlg.close();
                await showFinalPrompt("compress", val, result);
              }
            }
            catch(e) {
              dlg.close();
              showErr("compress", e);
            }
          });
          return btn;
        },
        (dlg) => {
          const btn = createElement("button");
          btn.classList.add("bytm-prompt-dialog-button");
          btn.textContent = btn.ariaLabel = t("decompress");
          btn.addEventListener("click", async () => {
            const val = dlg.getInputValue();
            try {
              if(val && val.length > 0) {
                const result = await decompress(val, compressionFormat);
                dlg.emitResolve(result);
                await showFinalPrompt("decompress", val, result);
                dlg.close();
              }
            }
            catch(e) {
              dlg.close();
              showErr("decompress", e);
            }
          });
          return btn;
        },
      ],
      extraButtonsPosition: "before",
    });
  });

  // #region export_config
  isAny && registerCmd("📤", "<$GH_EMOJI_URL:outbox_tray>", "menu_command.export_config", () => downloadData(false));

  // #region export_full
  isAny && registerCmd("💾", "<$GH_EMOJI_URL:floppy_disk>", "menu_command.export_full", () => downloadData(false, true));

  // #region import_full
  isAny && registerCmd("📥", "<$GH_EMOJI_URL:inbox_tray>", "menu_command.import_full", async () => {
    const input = await showPrompt({
      type: "prompt",
      message: t("menu_command.import_full.prompt"),
      confirmBtnText: t("import"),
      textarea: true,
    });
    if(input && input.length > 0) {
      await getDSSerializer(true).deserialize(input);
      if(await showPrompt({ type: "confirm", message: t("menu_command.import_full.confirm"), confirmBtnText: t("reload_now") }))
        await reloadTab();
    }
  });

  // #region toggle_dev_treatments
  isAny && registerCmd("🧪", "<$GH_EMOJI_URL:test_tube>", "menu_command.toggle_dev_treatments", async () => {
    const val = !await GM.getValue("bytm-dev-treatments", false);
    await GM.setValue("bytm-dev-treatments", val);
    if(await showPrompt({ type: "confirm", message: t(`menu_command.toggle_dev_treatments.confirm.${val ? "enabled" : "disabled"}`), confirmBtnText: t("reload_now"), denyBtnText: t("close") }))
      await reloadTab();
  });

  // #region get_dev_plugin_token
  isDev && registerCmd("🔑", "<$GH_EMOJI_URL:wrench>", "menu_command.get_dev_plugin_token", () =>
    showPrompt({
      type: "alert",
      message: devPluginToken ? t("menu_command.get_dev_plugin_token.alert.success", { devPluginToken }) : t("menu_command.get_dev_plugin_token.alert.error"),
      extraButtons: [
        (dlg) => {
          const btn = createElement("button");
          btn.textContent = btn.ariaLabel = t("copy");
          const onClick = async () => {
            devPluginToken && copyToClipboard(devPluginToken);
          };
          btn.addEventListener("click", onClick);
          dlg.once("destroy", () => btn.removeEventListener("click", onClick));
          return btn;
        },
      ],
      extraButtonsPosition: "before",
    }),
  );

  // #region unregister_all_plugins
  registerCmd("🧩", "<$GH_EMOJI_URL:jigsaw>", "menu_command.unregister_all_plugins", () => {
    unregisterPlugins(getRegisteredPlugins().map(([, { def }]) => def), true);
  });

  // #region throw_example_error
  isDev && registerCmd("💥", "<$GH_EMOJI_URL:boom>", "menu_command.throw_example_error", () => loggers.command.error("Test error thrown by user command:", new CustomError("ExampleError", "Test error")));

  // #region tmp_log_used_tr_keys
  // isDev && GM.registerMenuCommand("[TMP] Log used translation keys", async () => {
  //   const data = await GM.getValue("__ds-bytm-dev-used-tr-keys-dat", "{\"keys\":[]}");
  //   const obj = typeof data === "string" ? JSON.parse(data) as { keys: string[] } : data;

  //   const allTrKeys = Object.keys(await fetchLocaleJson("en-US"));

  //   // loggers.command.log(`${`${">".repeat(50)}\n`.repeat(3)}\nUsed translation keys (${obj.keys.length} of ${allTrKeys.length}):\n${obj.keys.map(k => `- ${k}`).join("\n")}`);

  //   const unusedKeys = [] as string[];

  //   for(const key of allTrKeys) {
  //     if(!obj.keys.includes(key) && key !== "meta")
  //       unusedKeys.push(key);
  //   }

  //   if(unusedKeys.length > 0)
  //     loggers.command.log(`${">".repeat(50)}\n>> Unused translation keys (${unusedKeys.length} of ${allTrKeys.length}):\n${unusedKeys.map(k => `- ${k}`).join("\n")}`);
  // });

  // #region collect_sessions
  isAny && registerCmd("🗂️", "<$GH_EMOJI_URL:card_index_dividers>", "menu_command.collect_sessions", () => {
    const sessions: [txID: string, pktData: BroadcastPacketDataMap["discoverSessionsReply"]][] = [
      [broadcastTxID, {
        sessionId: getSessionId(),
        buildNumber,
        version: scriptInfo.version,
        title: document.title,
        domain: getDomain(),
        initTime,
      }],
    ];

    const unsub = siteEvents.on("broadcast:discoverSessionsReply", ({ from, packet }) => {
      sessions.push([from, packet.data]);
    });

    loggers.command.log("Collecting session info from open tabs...");

    setTimeout(() => {
      const columns = ["#", "Self?", "Domain:", "Initialized:", "Session ID:", "TxID:", "Version:", "Build Number:", "Session Title:"];
      const columnAlign: TableColumnAlign[] = ["right", "left", "left", "right", "left", "left", "left", "left", "left"];

      const tableStyles = columns.reduce((a) => ([
        ...a,
        "color: #db3; font-weight: bold;",
        "color: revert; font-weight: revert;",
      ]), [] as string[]);

      const [prefix, ...prefixStyles] = loggers.command.getPrefix();

      console.log(`${prefix} Collected information from ${sessions.length} open ${autoPlural("tab", sessions)}:\n${
        createTable([
          columns,
          ...sessions.map(([txID, { sessionId, version, buildNumber, title, domain, initTime }], i) => {
            const initSince = secsToTimeStr(Math.floor((Date.now() - initTime) / 1000)).padStart(4, "0");
            return [
              i + 1,
              txID === broadcastTxID ? "Yes" : "No",
              domain,
              `${initSince} ago`,
              sessionId,
              txID,
              version,
              buildNumber,
              title,
            ].map(v => String(v));
          }),
        ], {
          columnAlign,
          applyCellStyle(i) {
            if(i === 0)
              return ["%c", "%c"];
          },
        })
      }`, ...prefixStyles, ...tableStyles);
      unsub();
    }, 300);

    emitBroadcast({
      type: "discoverSessions",
    });
  });

  // #region reload_all_tabs
  isAny && registerCmd("🔃", "<$GH_EMOJI_URL:arrows_clockwise>", "menu_command.reload_all_tabs", async () => {
    await showPrompt({
      type: "confirm",
      message: t("menu_command.reload_all_tabs.confirm", { scriptName: scriptInfo.name }),
      confirmBtnText: t("reload_now"),
    }) && await reloadAllTabs();
  });

  // #region get_performance_report
  registerCmd("⏱️", "<$GH_EMOJI_URL:stopwatch>", "menu_command.get_performance_report", () => {
    perfReport.resources.fetchAttempts = [...resourceFetches.entries()].reduce((a, [key, vals]) => ({ ...a, [key]: vals }), {} as Record<ResourceKey | "_", number>);

    const trKey = "menu_command.get_performance_report.file_name";
    let fileName = t(trKey, { scriptName: scriptInfo.name, dateTime: new Date().toISOString() });
    if(fileName === trKey)
      fileName = tl("en-US", trKey);
    downloadFile(fileName, JSON.stringify(perfReport, null, 2), "application/json");
  });

  // #region download_log_file
  registerCmd("📄", "<$GH_EMOJI_URL:page_facing_up>", "menu_command.download_log_file", () => {
    const trKey = "menu_command.download_log_file.file_name";
    let fileName = t(trKey, { scriptName: scriptInfo.name, dateTime: new Date().toISOString() });
    if(fileName === trKey)
      fileName = tl("en-US", trKey);
    downloadFile(fileName, serializeLogs(), "text/plain");
  });

  loggers.command.log("Registered dev menu commands");
}

// #region >> dev treatments
async function runDevTreatments() {
  if(mode !== "development" || !await GM.getValue("bytm-dev-treatments", false))
    return;

  loggers.init.log("Running dev treatments.");

  const allDataExImDlg = await getAllDataExImDialog();
  allDataExImDlg.open();

  // document.addEventListener("keydown", (e) => {
  //   if(hotkeyMatches(e, { ctrl: false, shift: true, alt: true, code: "KeyD" })) {
  //     // ...
  //   }
  // });
}

preInit();
