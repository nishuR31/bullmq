import { fileURLToPath } from "node:url";
import path from "node:path";
import fs from "node:fs";

const envPath: Function = (file: string): string =>
  path.resolve(path.dirname(fileURLToPath(import.meta.url)), `../../${file}`);

let env: Record<string, string> = {};

export function load(file: string): Record<string, string> {
  let path: string = envPath(file);
  if (fs.existsSync(path)) {
    const lines = fs
      .readFileSync(path, "utf-8")
      .split(/\r?\n/) // split by lines
      .filter(Boolean) // remove empty lines
      .filter((line: string) => !line.trim().startsWith("#")) // skip comments
      .map((line: string) => line.split("="));

    for (const [key, ...rest] of lines) {
      const cleanKey = key.trim();
      const value = rest.join("=").trim();
      if (cleanKey) env[cleanKey] = value;
    }

    // console.log(`File on ${path} loaded successfully.`);
  } else {
    console.warn(`No .env file found at ${envPath}`);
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
