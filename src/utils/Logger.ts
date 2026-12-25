import { clamp, DatedError, lightenColor, type LooseUnion } from "@sv443-network/userutils";
import { initDate, initTime, mode, scriptInfo } from "@/constants.ts";
import { LogLevel } from "@/types.ts";

/** Predefined log categories for better organization and filtering. Also allows any other string value. Prefer using PascalCase. */
export type LogCategory = LooseUnion<
  | "Uncategorized"
  | "AutoLike"
  | "Behavior"
  | "Broadcast"
  | "Command"
  | "ConfigMenu"
  | "Data"
  | "Debug"
  | "Dialog"
  | "Feature"
  | "Hotkey"
  | "Init"
  | "Input"
  | "Integration"
  | "Interface"
  | "Layout"
  | "Lyrics"
  | "Misc"
  | "Performance"
  | "Plugin"
  | "Observer"
  | "SiteEvent"
  | "SongLists"
  | "Translation"
  | "Volume"
  | "XHR"
>;

/** Severity levels for logs. */
export type LogSeverity = "debug" | "info" | "warn" | "error";

/** Tuple representing a single log line, as stored in {@linkcode Logger.logs}. */
export type LogLine = [category: string, type: string, time: number, ...args: unknown[]];

/** Options for the {@linkcode Logger} class. */
export type LoggerOptions = {
  /** Called when an error is logged via {@linkcode Logger.error}. */
  onError?: (...args: unknown[]) => void;
};

/** Mapping of predefined {@linkcode LogCategory} entries. */
export const loggerCategoryMapping = {
  uncategorized: "Uncategorized",
  autoLike:      "AutoLike",
  behavior:      "Behavior",
  broadcast:     "Broadcast",
  command:       "Command",
  configMenu:    "ConfigMenu",
  data:          "Data",
  debug:         "Debug",
  dialog:        "Dialog",
  feature:       "Feature",
  hotkey:        "Hotkey",
  init:          "Init",
  input:         "Input",
  integration:   "Integration",
  interface:     "Interface",
  layout:        "Layout",
  lyrics:        "Lyrics",
  misc:          "Misc",
  performance:   "Performance",
  plugin:        "Plugin",
  observer:      "Observer",
  siteEvent:     "SiteEvent",
  songLists:     "SongLists",
  translation:   "Translation",
  volume:        "Volume",
  xhr:           "XHR",
} as const satisfies Record<string, LogCategory>;

/** Mapping of logger categories to `rgb()` CSS color codes. Related categories share a hue family and all are dark enough for light text. */
const loggerCategoryColors = {
  Uncategorized: "rgb(17, 95, 158)",
  AutoLike:      "rgb(165, 35, 105)",
  Behavior:      "rgb(75, 105, 35)",
  Broadcast:     "rgb(50, 80, 140)",
  Command:       "rgb(45, 80, 90)",
  ConfigMenu:    "rgb(90, 50, 135)",
  Data:          "rgb(123, 86, 48)",
  Debug:         "rgb(105, 105, 0)",
  Dialog:        "rgb(125, 60, 165)",
  Feature:       "rgb(20, 110, 85)",
  Hotkey:        "rgb(0, 85, 105)",
  Init:          "rgb(35, 120, 50)",
  Input:         "rgb(0, 110, 120)",
  Integration:   "rgb(105, 55, 95)",
  Interface:     "rgb(70, 70, 170)",
  Layout:        "rgb(100, 70, 175)",
  Lyrics:        "rgb(140, 45, 150)",
  Misc:          "rgb(80, 80, 85)",
  Performance:   "rgb(138, 119, 13)",
  Plugin:        "rgb(130, 45, 120)",
  Observer:      "rgb(65, 80, 115)",
  SiteEvent:     "rgb(85, 90, 135)",
  SongLists:     "rgb(155, 50, 80)",
  Translation:   "rgb(30, 105, 140)",
  Volume:        "rgb(177, 80, 0)",
  XHR:           "rgb(124, 53, 23)",
} as const satisfies { [key in LogCategory]: `rgb(${string},${string},${string})` };

/** Whether the given value is a `BytmDialog`, checked without importing the component */
function isBytmDialog(val: unknown): val is { id: string, isOpen: () => boolean } {
  return typeof val === "object" && val !== null
    && (val as { [Symbol.toStringTag]?: string })[Symbol.toStringTag] === "BytmDialog";
}

/**
 * Class used for all kinds of ephemeral logging. Log data does *not* persist across sessions.  
 * Each log has a category, severity, timestamp, and arguments, so that they can be filtered, serialized and displayed neatly.  
 *   
 * All instances share a single static log store accessible via {@linkcode Logger.logs}.  
 * Custom logging infrastructure should push new log lines using the static method {@linkcode Logger.pushLog()}, so that a BYTM log download will include the custom logs as well.
 */
export class Logger {
  public readonly category: LogCategory;

  /** Current log level applied across all Logger instances. */
  public static curLogLevel: LogLevel = LogLevel.Info;

  /** Shared log history across all Logger instances. */
  public static readonly logs: LogLine[] = [
    ["Misc", "LOG", Date.now(), `Init time: unix=${initTime}, iso=${initDate.toISOString()}, utc=${initDate.toUTCString()}, en-US=${initDate.toLocaleString("en-US")}`],
  ];

  /** Total log lines ever pushed (including truncated ones). */
  public static logLines = 0;

  /** Max number of log lines kept in the {@linkcode Logger.logs} memory. */
  public static readonly maxLogLines = 2_500;

  /** Common prefix for each console line. Allows easy filtering of log lines. */
  public readonly conPrefix: string;

  /** Common prefix for each console line of type DEBUG (using the method {@linkcode Logger.dbg()}). Allows easy filtering of debug info. */
  public readonly conPrefixDbg: string;

  /** Common prefix for each console line, including `%c` style insertion marks. Allows easy filtering of log lines. */
  public readonly conPrefixStyled: string;

  /** Common prefix for each console line of type DEBUG (using the method {@linkcode Logger.dbg()}), including `%c` style insertion marks. Allows easy filtering of debug info. */
  public readonly conPrefixDbgStyled: string;

  /** Callback that gets called when the {@linkcode Logger.error()} method is called. This is used for showing a toast notification for each error. */
  private readonly onError: ((...args: unknown[]) => void) | null;

  /**
   * Class used for all kinds of logging.  
   * Each log has a category, severity, timestamp, and arguments, so that they can be filtered and displayed neatly.  
   * All instances share a single static log store accessible via {@linkcode Logger.logs}.
   */
  constructor(category: LogCategory, options?: LoggerOptions) {
    this.category = category;
    this.conPrefixStyled = `%c[${scriptInfo.name}]%c %c[${category}]%c`;
    this.conPrefixDbgStyled = `%c[${scriptInfo.name}]%c %c[${category}]%c %c[#DEBUG#]%c`;
    this.conPrefix = this.conPrefixStyled.replace(/%c/gm, "");
    this.conPrefixDbg = this.conPrefixDbgStyled.replace(/%c/gm, "");
    this.onError = options?.onError ?? null;
  }

  //#region static helpers

  /**
   * Pushes a new line to the globally shared log memory (the {@linkcode Logger.logs} array).  
   * Also increases the log line counter {@linkcode Logger.logLines} and truncates logs if they are above {@linkcode Logger.maxLogLines}.  
   * When adding custom logging systems, this method should be used to make BetterYTM aware of the custom logs.
   */
  public static pushLog(category: string, type: string, time?: number, ...args: unknown[]) {
    Logger.logs.push([category, type, time ?? Date.now(), ...args]);
    Logger.logLines++;
    if(Logger.logs.length > Logger.maxLogLines)
      Logger.logs.shift();
  }

  /** Converts a value to a string for log serialization. */
  public static serializeLogVal(val: unknown, primaryScope = true): string {
    if(typeof val === "undefined")
      return primaryScope ? "[undefined]" : "(undefined)";
    if(val === null)
      return primaryScope ? "[null]" : "(null)";
    if(Array.isArray(val))
      return `[Array (${val.length}) <${val.map((v) => Logger.serializeLogVal(v, false)).join(", ")}>]`;
    if(val instanceof Element)
      return Logger.serializeElement(val);
    if(typeof val === "function")
      return val.name ? `[Function <${val.name}()>]` : "[anonymous function()]";
    if(val instanceof DatedError)
      return `[${val.name} (@ ${val.date.toISOString()}): ${val.message}]`;
    if(val instanceof Error)
      return `[${val.name}: ${val.message}]`;
    if(val instanceof Date)
      return `[Date (@ ${val.toISOString()})]`;
    if(val instanceof Response)
      return `[Response ${val.status} (${val.url})]`;
    if(val instanceof Map)
      return `[Map (${val.size}) <${Array.from(val.entries()).map(([k, v]) => `${Logger.serializeLogVal(k, false)} => ${Logger.serializeLogVal(v, false)}`).join(", ")}>]`;
    if(val instanceof Set)
      return `[Set (${val.size}) <${Array.from(val.values()).map(v => Logger.serializeLogVal(v, false)).join(", ")}>]`;
    if(val instanceof Blob)
      return `[Blob (${val.type}, ${val.size} bytes)]`;
    if(val instanceof File)
      return `[File (${val.name}, ${val.type}, ${val.size} bytes)]`;
    // duck-typed instead of `instanceof` so this module doesn't have to import the component
    if(isBytmDialog(val))
      return `[BytmDialog #${val.id}${val.isOpen() ? " (is open)" : ""}]`;
    if(typeof val === "object") {
      const unknownObj = `[Object <${val.constructor?.name ?? "(unknown)"}>]`;
      try {
        // objects that are impure or purified (no prototype chain) and can usually be serialized
        if(val.constructor?.name === "Object" || val.constructor === undefined)
          return JSON.stringify(val);
        return unknownObj;
      }
      catch {
        return "toString" in val ? val.toString() : unknownObj;
      }
    }
    return primaryScope ? `${val}` : `"${val}"`;
  }

  /** Extracts the log level from the last item of spread args, splicing it out if found. Returns `LogLevel.Debug` if no explicit level is given. */
  public static getLogLevel(args: unknown[]): LogLevel {
    const minLogLvl = 0, maxLogLvl = 1;
    const lastArg = args.at(-1);
    if(typeof lastArg === "number" && lastArg >= 0 && lastArg <= (Object.keys(LogLevel).length / 2) - 1)
      return clamp(
        args.splice(args.length - 1)[0] as number,
        minLogLvl,
        maxLogLvl,
      );
    return LogLevel.Debug;
  }

  /** Returns a string representation of all logs, formatted for downloading as a file. */
  public static serializeLogs(): string {
    const longestLogType = Math.max(...Logger.logs.map(([, type]) => type.length));
    const hintLines = Logger.logs.length >= Logger.maxLogLines
      ? `// Note: there were more than ${Logger.maxLogLines} lines, so the ${Logger.logLines - Logger.maxLogLines} oldest lines were truncated.\n\n`
      : "";

    const logEntries = [...Logger.logs].reverse();
    return hintLines + logEntries.reduce((acc, [category, type, time, ...args]) => {
      if(args.length === 0)
        return acc;

      const timestamp = new Date(time).toISOString().replace("T", " ; ").replace("Z", "");
      const typeTag = `[${type}]`.padEnd(longestLogType + 2, " ");

      const longestCategory = Math.max(...Object.values(loggerCategoryMapping).map((v) => v.length));
      const categoryTag = `[${category}]`.padEnd(longestCategory + 2, " ");

      const hasLogLvl = Object.values(LogLevel).filter(v => typeof v === "number").includes(args.at(-1) as number);
      const filteredArgs = hasLogLvl ? args.slice(0, args.length - 1) : args;

      try {
        return `[${timestamp}] ${typeTag} ${categoryTag} ${filteredArgs.map(a => Logger.serializeLogVal(a)).join(" ")}\n${acc}`;
      }
      catch {
        return `[${timestamp}] ${typeTag} ${categoryTag} ${filteredArgs.map(a => (typeof a === "object" && a && "toString" in a) ? a.toString() : String(a)).join(" ")}\n${acc}`;
      }
    }, "");
  }

  /** Returns the `rgb()` CSS color code for the given log category. If no default color is defined, `Uncategorized` is used. */
  public static getCategoryColor(category: LogCategory): string {
    return loggerCategoryColors[category as keyof typeof loggerCategoryColors] ?? loggerCategoryColors.Uncategorized;
  }

  //#region serialize element

  /** Serializes an element in a way where it can actually be traced back on the page. */
  static serializeElement(val: Element) {
    const sibIdx = !val.parentElement ? "(root)" : [...val.parentElement!.childNodes].findIndex((el) => el === val);
    return `[Element <${val.tagName.toLowerCase()}${val.id ? ` id="${val.id}"` : ""}${val.className ? ` class="${val.className}"` : ""} sibling-idx="${sibIdx}"${val.childNodes.length > 0 ? ` children="${val.childNodes.length}"` : ""}>]`;
  }

  //#region getPrefix

  /**
   * Returns a tuple of the console prefix for log messages and, if enabled, an array of styles that should be spread into the console log call to make the prefix have a neat colorful background.
   * @param isDebug Whether to show the extra debug prefix.
   * @returns Returns a tuple that always has at least one entry (the prefix), and additional CSS style strings.
   */
  public getPrefix(isDebug = false): [prefix: string, ...styles: string[]] {
    const gradientBg = true;

    const commonStyle = "color: #f2f2f2; padding: 0px 1px; border-radius: 2px;";

    const borderLightenPercent = 65;
    const baseStyles = [
      mode === "production"
        ? `${commonStyle}border: 1px solid ${lightenColor("rgb(135, 31, 31)", borderLightenPercent)}; background: rgb(154, 31, 103); background: linear-gradient(90deg, rgb(154, 31, 103) 0%, rgb(135, 31, 31) 40%, rgb(165, 57, 36) 100%);`
        : `${commonStyle}border: 1px solid rgb(64, 145, 225); background: rgb(28, 143, 154); background: linear-gradient(90deg, rgb(28, 143, 154) 0%, rgb(33, 48, 158) 40%, rgb(72, 66, 178) 100%);`,
      `${commonStyle}background: revert; font-size: 0.5em;`,
      `${commonStyle}border: 1px solid ${lightenColor(Logger.getCategoryColor(this.category), borderLightenPercent)}; background: ${Logger.getCategoryColor(this.category)};`,
    ];

    const regularStyles = [
      ...baseStyles,
      `${commonStyle}background: revert; font-size: 0.5em;`,
    ];

    const dbgStyles = [
      ...baseStyles,
      `${commonStyle}background: revert; font-size: 0.5em;`,
      `${commonStyle}background: ${loggerCategoryColors.Debug};`,
      `${commonStyle}background: revert;`,
    ];

    return [
      isDebug
        ? (gradientBg ? this.conPrefixDbgStyled : this.conPrefixDbg)
        : (gradientBg ? this.conPrefixStyled : this.conPrefix),
      ...(gradientBg ? (isDebug ? dbgStyles : regularStyles) : []),
    ];
  }

  //#region instance methods

  /**
   * Logs all passed values to the console, as long as the log level is sufficient.  
   * @param args Last parameter is log level (0 = Debug, any other value = Info) - any number within `LogLevel` range as the last parameter will be stripped out! Convert it to a string if it shouldn't be.
   */
  public log(...args: unknown[]): void {
    Logger.pushLog(this.category, "LOG", Date.now(), ...args);
    if(Logger.curLogLevel <= Logger.getLogLevel(args)) {
      const [prefix, ...styles] = this.getPrefix();
      console.log(prefix, ...styles, ...args);
    }
  }

  /**
   * Logs all passed values to the console as info, as long as the log level is sufficient.  
   * @param args Last parameter is log level (0 = Debug, 1/undefined = Info) - any number within `LogLevel` range as the last parameter will be stripped out! Convert it to a string if it shouldn't be.
   */
  public info(...args: unknown[]): void {
    Logger.pushLog(this.category, "INFO", Date.now(), ...args);
    if(Logger.curLogLevel <= Logger.getLogLevel(args)) {
      const [prefix, ...styles] = this.getPrefix();
      console.info(prefix, ...styles, ...args);
    }
  }

  /** Logs all passed values to the console as a warning, no matter the log level. */
  public warn(...args: unknown[]): void {
    Logger.pushLog(this.category, "WARN", Date.now(), ...args);
    const [prefix, ...styles] = this.getPrefix();
    console.warn(prefix, ...styles, ...args);
  }

  /** Logs all passed values to the console as an error, no matter the log level. */
  public error(...args: unknown[]): void {
    Logger.pushLog(this.category, "ERROR", Date.now(), ...args);
    const [prefix, ...styles] = this.getPrefix();
    console.error(prefix, ...styles, ...args);
    try {
      this.onError?.(...args);
    }
    catch(e) {
      Logger.pushLog(this.category, "ERROR", Date.now(), "Error while showing error toast:", e);
      console.error(this.conPrefix, "Error while showing error toast:", e);
    }
  }

  /** Logs all passed values to the console as an error, no matter the log level. Doesn't show an error toast. */
  public errorNoToast(...args: unknown[]): void {
    Logger.pushLog(this.category, "ERROR", Date.now(), ...args);
    const [prefix, ...styles] = this.getPrefix(true);
    console.error(prefix, ...styles, ...args);
  }

  /** Logs all passed values to the console with a debug-specific prefix. */
  public dbg(...args: unknown[]): void {
    Logger.pushLog(this.category, "DBG", Date.now(), ...args);
    const [prefix, ...styles] = this.getPrefix(true);
    console.log(prefix, ...styles, ...args);
  }
}
