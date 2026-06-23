/**
 * Connection memory — the model + repository contract.
 *
 * The app depends ONLY on `ConnectionRepository` (never on IndexedDB directly), so the
 * storage backing is a one-file swap (see repository.ts). The schema is deliberately
 * portable — see SCHEMA.md for how it maps onto a future PappiMe saved-gift-target.
 */

export interface ConnectionPack {
  speedMbps: number;
  validityDays: number;
  price: number;
}

export interface Connection {
  /** Stable surrogate id (not the account number). */
  id: string;
  /** The 10-digit load identifier. */
  accountNumber: string;
  /** Modem serial captured at scan time, if any. */
  modemSerial?: string;
  /** User-chosen label; falls back to the account number for display when absent. */
  nickname?: string;
  /** The most recent pack loaded onto this connection. */
  lastPack?: ConnectionPack;
  /** Epoch ms of the last successful load (drives MRU ordering). */
  lastLoadedAt: number;
  /** Epoch ms first remembered. */
  createdAt: number;
}

/**
 * Storage-agnostic contract. An implementation may be a local cache (IndexedDB) or a
 * server-canonical client (see serverRepo.ts). `list()` returns MRU-first.
 */
export interface ConnectionRepository {
  get(id: string): Promise<Connection | undefined>;
  list(): Promise<Connection[]>;
  save(conn: Connection): Promise<void>;
  remove(id: string): Promise<void>;
  markUsed(id: string, pack?: ConnectionPack): Promise<void>;
}

/** Display label for a connection (nickname, else the account number). */
export function connectionLabel(c: Connection): string {
  return c.nickname?.trim() || c.accountNumber;
}
