import { exec } from "node:child_process";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join, relative, resolve } from "node:path";
import { styleText } from "node:util";
import { autoPlural, scheduleExit } from "@sv443-network/coreutils";
import "dotenv/config";

// #region types

type TaskResult = {
  name: string;
  error?: unknown | Error;
};

// #region globals

const { argv, env } = process;

const silent = env.DEV_SERVER_SILENT?.toLowerCase() === "true" || argv.includes("--silent") || argv.includes("-S");

// #region jsonSchemas

const jsonRootDirs = [
  "./src/",
  "./assets/",
].map(p => resolve(p));

async function jsonSchemas(): Promise<TaskResult> {
  let error: unknown | Error | undefined;

  const hash = await getLastCommitSha();

  !silent && console.log(styleText("gray", `Setting JSON schemas to hash "${hash}"...`));

  try {
    for(const jsonRootDir of jsonRootDirs) {
      const schemaFiles = await readdir(jsonRootDir, { recursive: true, encoding: "utf-8", withFileTypes: true });
      for(const file of schemaFiles) {
        if(!file.isFile() || !file.name.endsWith(".json") || file.name.endsWith(".schema.json"))
          continue;

        const absPath = join(file.parentPath, file.name);
        const relPath = relative(process.cwd(), absPath);

        try {
          const content = await readFile(absPath, { encoding: "utf8" });

          if(content.includes("\"$schema\":")) {
            const regex = new RegExp("https:\\/\\/raw\\.githubusercontent\\.com\\/(\\w+\\/\\w+)\\/(?:refs\\/[\\w.]+\\/)?[\\w.]+\\/assets\\/schemas\\/([\\w.]+)", "gm");
            const newContent = content.replace(regex,
              (_match, repo, fileName) => `https://raw.githubusercontent.com/${repo}/${hash}/assets/schemas/${fileName}`
            );
            await writeFile(absPath, newContent, { encoding: "utf8" });
            !silent && console.log(`  ${styleText("gray", `- ${relPath}`)}`);
          }
        }
        catch(err) {
          throw new Error(`Error while updating JSON schema at path "${relPath}":`, ...(err instanceof Error ? [{ cause: err }] as const : [] as const));
        }
      }
    }
  }
  catch(err) {
    error = err;
  }

  return {
    name: "jsonSchemas",
    error,
  };
}

// #region utils

export function getLastCommitSha(short = true): Promise<string> {
  return new Promise((res, rej) => {
    exec(`git rev-parse${short ? " --short" : ""} HEAD`, (err, stdout, stderr) => {
      if(err) {
        console.error(styleText("red", "\nError while checking for latest Git commit.\nPlease ensure you have Git installed and set up properly.\n"), stderr);
        return rej(err);
      }
      return res(String(stdout).replace(/\r?\n/gm, "").trim());
    });
  });
}

// #region run

async function run() {
  !silent && console.log();

  const results = await Promise.all([
    jsonSchemas(),
  ] satisfies Promise<TaskResult>[]);

  const longestName = results.reduce(
    (a, c) => !c.error && c.name.length > a
      ? c.name.length
      : a,
    0
  ) + 1;

  let exitCode = 0;
  const errors = new Map<string, Error>();

  const titleColor = results.find(r => Boolean(r.error)) ? "red" : "green";
  !silent && console.log(`\n${styleText(titleColor, "Housekeeping results:")}`);

  for(const result of results) {
    const success = !result.error;
    const taskName = `${styleText("underline", `${result.name}`)}${styleText("gray", ":")}${" ".repeat(longestName - result.name.length)}`;

    !silent && console.log(`  ${styleText("gray", "-")} ${taskName}${success ? styleText("green", "SUCCESS") : styleText("red", "FAILED")}`);

    if(!success) {
      const err = result.error instanceof Error
        ? result.error
        : new Error(typeof result.error === "string" ? result.error : `Unknown Task Error: ${result.error}`);
      errors.set(taskName, err);
      exitCode = 1;
    }
  }

  if(errors.size > 0) {
    console.error(`${!silent ? "\n" : ""}${styleText("red", `Encountered ${autoPlural("Error", errors)}:`)}`);
    for(const [taskName, error] of errors.entries())
      console.error(`${styleText("red", `[${taskName}]`)}`, error);
  }

  !silent && console.log();

  scheduleExit(exitCode);
}

run();
