import { fileURLToPath } from "node:url";
import path from "node:path";
import fs from "node:fs";

const envPath: Function = (file: string): string =>
  path.resolve(path.dirname(fileURLToPath(import.meta.url)), `../../${file}`);

let env: Record<string, string> = {};

export function load(file: string): Record<string, string> {
  let pathFile: string = envPath(file);
  if (fs.existsSync(pathFile)) {
    const lines = fs
      .readFileSync(pathFile, "utf-8")
      .split(/\r?\n/) // split by lines
      .filter(Boolean) // remove empty lines
      .filter((line: string) => !line.trim().startsWith("#")) // skip comments
      .map((line: string) => line.split("="));

    for (let [key, ...rest] of lines) {
      if (!key) continue;
      const cleanKey = key.trim(); //error
      const value = rest.join("=").trim();
      if (cleanKey) env[cleanKey] = value;
    }

    // console.log(`File on ${path} loaded successfully.`);
  } else {
    console.warn(`No .env file found at ${pathFile}`);
  }
  return env;
}

export function setKey<T extends string>(key: T): T | undefined {
  if (!(key in env)) {
    console.warn(`Missing env key: ${key}`);
    return undefined;
  }
  process.env[key] = env[key]; //injection of keys in process.env
  return key;
}

// ✅ Modern, optimized version
export function setKeys<T extends string>(
  ...keys: T[]
): Record<T, string | undefined> {
  const result = {} as Record<T, string | undefined>;

  for (const key of keys) {
    if (!process.env[key]) {
      console.warn(`Missing env key: ${key}`);
      result[key] = undefined;
    } else {
      result[key] = process.env[key];
    }
  }

  return result;
}
