/**
 * Server-canonical ConnectionRepository — STUB (the real seam).
 *
 * This is where a real backend goes. The rest of the app depends only on
 * `ConnectionRepository`, so wiring these methods (and flipping the one line in
 * repository.ts) is the entire change to become server-backed — no screen touched.
 *
 * Intended design: the server is the source of truth; the IndexedDB repo becomes a
 * write-through cache in front of this (read-cache, write-through, rehydrate-on-miss).
 */
import type { Connection, ConnectionPack, ConnectionRepository } from "./connection";

export class ServerConnectionRepository implements ConnectionRepository {
  constructor(private readonly baseUrl: string) {}

  async get(_id: string): Promise<Connection | undefined> {
    // return (await fetch(`${this.baseUrl}/connections/${_id}`)).json();
    throw new Error("ServerConnectionRepository is a stub — demo uses IndexedDB.");
  }

  async list(): Promise<Connection[]> {
    // return (await fetch(`${this.baseUrl}/connections`)).json();
    throw new Error("ServerConnectionRepository is a stub — demo uses IndexedDB.");
  }

  async save(_conn: Connection): Promise<void> {
    // await fetch(`${this.baseUrl}/connections/${_conn.id}`, { method: "PUT", body: JSON.stringify(_conn) });
    throw new Error("ServerConnectionRepository is a stub — demo uses IndexedDB.");
  }

  async remove(_id: string): Promise<void> {
    // await fetch(`${this.baseUrl}/connections/${_id}`, { method: "DELETE" });
    throw new Error("ServerConnectionRepository is a stub — demo uses IndexedDB.");
  }

  async markUsed(_id: string, _pack?: ConnectionPack): Promise<void> {
    // await fetch(`${this.baseUrl}/connections/${_id}/used`, { method: "POST", body: JSON.stringify(_pack) });
    throw new Error("ServerConnectionRepository is a stub — demo uses IndexedDB.");
  }
}
