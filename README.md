# PLDT Home Fiber Prepaid — Scan-to-Load Demo

A standalone, **mock-only** demo of a "Load Your Fiber Prepaid" consumer flow, built for the
PLDT COO executive demo. The hero interaction is **scan the modem label → auto-fill the
account number**.

> **No real systems.** No PLDT API, no GCash/Maya/card rails, no carrier network, no backend.
> Every value is fabricated; every "payment" and "settlement" is simulated. Plain Vite +
> React + Tailwind, 100% client-side. (Not a PWA — no service worker / offline / install.)

This project shares nothing with any other codebase: no production imports, secrets, or
domains. It is self-contained and disposable.

---

## Run it & reach it from your phone

```bash
pnpm install
pnpm dev
```

Vite prints two URLs:

```
  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.x.x:5173/   ← open THIS on your phone
```

- Put the **phone and the Mac on the same Wi-Fi**, then open the **Network** URL on the phone.
- The flow works fully over this plain `http` URL.

### About the camera (the live "point at the modem" moment)

iOS Safari only allows the camera in a **secure context** (HTTPS or `localhost`). So:

- **Plain `pnpm dev` on the phone (http):** the camera is blocked by iOS, so the scan screen
  shows the on-screen modem label and the **Tier-2 net** completes the scan after ~2.5s — it
  looks and behaves like a scan. (The genuine OCR read happens when a real camera sees the
  **printed scan target** — verified: Tesseract reads `HWTC4A7F2B91` off `scan-target.png`.)
- **Live camera on the phone:** run `pnpm dev:https` instead and open the **https** Network
  URL. Accept the one-time self-signed-cert warning; the real camera then works.
- **Live camera on the Mac:** open `http://localhost:5173` on the Mac (localhost is a secure
  context) and point the webcam at the printed scan target — real OCR fires.

Either way the scan **never visibly fails**: a guaranteed Tier-2 net completes it after ~2.5s.

---

## The printed scan target (for a real live scan)

`pnpm gen:scan-target` writes a clean, high-contrast, OCR-optimized label to:

- **`public/scan-target.pdf`** ← print this (A6 landscape, vector, crisp)
- **`public/scan-target.png`** ← on-screen reference

It shows the serial `HWTC4A7F2B91` in large monospace so Tesseract locks on fast. Point a
camera (Mac webcam at `localhost`, or phone via `dev:https`) at the print for the genuine
OCR moment.

---

## The flow (9 states)

`landing → scan → autofill → select → review → otp → pay → success`, plus `fallback-entry`
(manual account entry) as the alternate path from `landing`/`scan`. State names map 1:1 to the
mockup filenames in `design-reference/mockups/`.

- **Hero path:** scan → serial captured → resolves to the 10-digit account → pick speed ×
  validity (live price) → review (computed expiry) → 6-digit mock OTP (any code) → mock QR /
  card → success.
- **Fallback path:** "Enter Manually" → digit-by-digit account entry → same tail.

## Data

`src/data/catalog.ts` is the single source of truth: the 3×5 PHP price matrix, the canned
account `0298765432`, the canned serial `HWTC4A7F2B91`, vendor serial formats
(`HWTC`/`ZTEG`/`ALCL` + 8), and the mock serial→account resolution.

## Layout

```
src/
  data/catalog.ts        prices, identifiers, mock resolution
  lib/ocr.ts             two-tier scan (Tesseract + 2.5s Tier-2 net)
  lib/format.ts          expiry / PHP / digit helpers
  state/flow.tsx         the 9-state machine (reducer + context)
  components/screens/    one component per flow state
  components/ui/         logo, buttons, header, icons
  store/                 connection memory (repository seam) — see SCHEMA.md
scripts/gen-scan-target.mjs   print-target generator
design-reference/        the source mockups + research (not shipped in the app)
```

## Reference

Source design + research bundle: `pldt-demo-assets.zip` (mockups, modem label, research
JSON/summary). The two walkthrough MP4s in that bundle are a presentation fallback only and
are not used by this build.
