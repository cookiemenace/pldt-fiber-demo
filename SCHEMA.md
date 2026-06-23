# Connection schema & the PappiMe port

The connection-memory layer is intentionally portable. This documents the shape and how
it maps onto a future **PappiMe** "saved gift target" so the feature ports without rework.
(Documentation only — there are **no** PappiMe imports anywhere in this repo.)

## The model (`src/store/connection.ts`)

```ts
interface Connection {
  id: string;            // stable surrogate id
  accountNumber: string; // the 10-digit load identifier
  modemSerial?: string;  // captured at scan time
  nickname?: string;     // user label; falls back to accountNumber
  lastPack?: { speedMbps: number; validityDays: number; price: number };
  lastLoadedAt: number;  // epoch ms — MRU ordering
  createdAt: number;     // epoch ms
}
```

## The storage seam

```
ConnectionRepository (interface)        // the whole app depends on this only
 ├── IndexedDbConnectionRepository      // local cache (current backing)
 └── ServerConnectionRepository (stub)  // server-canonical — fill in to go live
repository.ts                           // ONE line picks the backing
```

Design intent: **server is the source of truth; IndexedDB is a disposable cache**. If the
browser evicts IndexedDB, the design expects rehydration from the server, not data loss.
Swapping backings is a one-file change because no screen reaches past the interface.

## Mapping to PappiMe

PappiMe is a gift-framed catalog/settlement platform. PLDT Fiber Prepaid is naturally a
**gift-framed catalog item** (a prepaid-WiFi gift), and a saved `Connection` is a
**saved gift target / recipient**:

| PLDT demo `Connection`        | PappiMe saved gift-target                         |
| ----------------------------- | ------------------------------------------------- |
| `accountNumber`               | recipient's settlement target (account/identifier) |
| `modemSerial`                 | capture-method metadata (how the target was found) |
| `nickname`                    | recipient label ("Lola's WiFi")                    |
| `lastPack {speed,validity,price}` | last gifted SKU + amount                        |
| `lastLoadedAt` / `createdAt`  | last-gifted-at / first-saved-at                    |

So "Load Your Fiber Prepaid" drops into PappiMe as a **prepaid-WiFi gifting surface**: the
catalog item is the fiber pack (settlementType e.g. `bill-bayad`/a fiber rail), and a saved
`Connection` is a recipient you can re-gift to. The repository interface maps to PappiMe's
server-backed store; the IndexedDB impl maps to its local cache/rehydrate layer.

**Compatibility is by design + documentation only** — never shared or imported code.
