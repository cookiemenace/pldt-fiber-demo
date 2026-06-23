/**
 * IndexedDB-backed ConnectionRepository — the LOCAL CACHE layer.
 *
 * In the intended architecture the server is the source of truth and this is a
 * disposable rehydration cache (if the browser evicts it — Safari ITP, etc. — the data
 * is repopulated from the server, not lost). For the demo it stands alone. Every method
 * degrades safely (no throw) so a missing/blocked IndexedDB can never crash the app.
 */
import { openDB, type IDBPDatabase } from "idb";
import type { Connection, ConnectionPack, ConnectionRepository } from "./connection";

const DB_NAME = "pldt-fiber-demo";
const DB_VERSION = 1;
const STORE = "connections";

let dbPromise: Promise<IDBPDatabase> | null = null;

function db(): Promise<IDBPDatabase> {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(d) {
        if (!d.objectStoreNames.contains(STORE)) {
          const store = d.createObjectStore(STORE, { keyPath: "id" });
          store.createIndex("lastLoadedAt", "lastLoadedAt");
          store.createIndex("accountNumber", "accountNumber", { unique: false });
        }
      },
    });
  }
  return dbPromise;
}

export class IndexedDbConnectionRepository implements ConnectionRepository {
  async get(id: string): Promise<Connection | undefined> {
    try {
      return (await (await db()).get(STORE, id)) as Connection | undefined;
    } catch {
      return undefined;
    }
  }

  async list(): Promise<Connection[]> {
    try {
      const all = (await (await db()).getAll(STORE)) as Connection[];
      return all.sort((a, b) => b.lastLoadedAt - a.lastLoadedAt);
    } catch {
      return [];
    }
  }

  async save(conn: Connection): Promise<void> {
    try {
      await (await db()).put(STORE, conn);
    } catch {
      /* cache write best-effort */
    }
  }

  async remove(id: string): Promise<void> {
    try {
      await (await db()).delete(STORE, id);
    } catch {
      /* best-effort */
    }
  }

  async markUsed(id: string, pack?: ConnectionPack): Promise<void> {
    try {
      const d = await db();
      const c = (await d.get(STORE, id)) as Connection | undefined;
      if (!c) return;
      await d.put(STORE, { ...c, lastLoadedAt: Date.now(), lastPack: pack ?? c.lastPack });
    } catch {
      /* best-effort */
    }
  }
}
