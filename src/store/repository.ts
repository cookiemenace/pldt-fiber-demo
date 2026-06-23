/**
 * THE SEAM — the single place that picks the storage backing.
 *
 * To go server-canonical, change the one line below to:
 *     export const connectionRepo: ConnectionRepository =
 *       new ServerConnectionRepository(import.meta.env.VITE_API_URL);
 * Nothing else in the app changes — every screen depends only on `ConnectionRepository`.
 * (The intended end state keeps the IndexedDB repo as a write-through cache in front of
 * the server, so an evicted local cache rehydrates from the server instead of losing data.)
 */
import type { Connection, ConnectionPack, ConnectionRepository } from "./connection";
import { IndexedDbConnectionRepository } from "./indexedDbRepo";
// import { ServerConnectionRepository } from "./serverRepo";

export const connectionRepo: ConnectionRepository = new IndexedDbConnectionRepository();

function genId(): string {
  const c = globalThis.crypto as Crypto | undefined;
  if (c?.randomUUID) return c.randomUUID();
  return `conn_${Date.now().toString(36)}_${Math.floor(Math.random() * 1e9).toString(36)}`;
}

/**
 * Record a successful load. Upserts by account number (re-loading the same account
 * updates the existing connection rather than duplicating it) and stamps it MRU.
 * This runs on every success — so the last connection is remembered automatically,
 * even if the user never taps the explicit "Save" prompt.
 */
export async function recordSuccessfulLoad(input: {
  accountNumber: string;
  modemSerial?: string;
  pack: ConnectionPack;
}): Promise<Connection> {
  const now = Date.now();
  const existing = (await connectionRepo.list()).find(
    (c) => c.accountNumber === input.accountNumber
  );
  if (existing) {
    const updated: Connection = {
      ...existing,
      modemSerial: input.modemSerial ?? existing.modemSerial,
      lastPack: input.pack,
      lastLoadedAt: now,
    };
    await connectionRepo.save(updated);
    return updated;
  }
  const created: Connection = {
    id: genId(),
    accountNumber: input.accountNumber,
    modemSerial: input.modemSerial,
    lastPack: input.pack,
    lastLoadedAt: now,
    createdAt: now,
  };
  await connectionRepo.save(created);
  return created;
}

/** Set/clear a connection's nickname (the explicit opt-in "Save" with a name). */
export async function setConnectionNickname(id: string, nickname: string): Promise<void> {
  const c = await connectionRepo.get(id);
  if (!c) return;
  await connectionRepo.save({ ...c, nickname: nickname.trim() || undefined });
}
