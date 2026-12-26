import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import type { StoreData, StudentRecord } from "./types.js";

const moduleDir = dirname(fileURLToPath(import.meta.url));
const dataDir =
  process.env.DATA_DIR?.trim() ||
  (process.env.VERCEL ? join("/tmp", "splinter-data") : join(moduleDir, "..", "data"));
const storePath = join(dataDir, "store.json");

function emptyStore(): StoreData {
  return { students: {} };
}

function ensureStore(): void {
  if (!existsSync(dataDir)) {
    mkdirSync(dataDir, { recursive: true });
  }
  if (!existsSync(storePath)) {
    writeFileSync(storePath, JSON.stringify(emptyStore(), null, 2), "utf8");
  }
}

export function readStore(): StoreData {
  ensureStore();
  const raw = readFileSync(storePath, "utf8");
  return JSON.parse(raw) as StoreData;
}

export function writeStore(store: StoreData): void {
  ensureStore();
  writeFileSync(storePath, JSON.stringify(store, null, 2), "utf8");
}

export function getStudent(id: string): StudentRecord | undefined {
  return readStore().students[id];
}

export function saveStudent(record: StudentRecord): StudentRecord {
  const store = readStore();
  store.students[record.profile.id] = record;
  writeStore(store);
  return record;
}