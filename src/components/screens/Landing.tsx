import { useEffect, useState } from "react";
import { useFlow } from "../../state/flow";
import Button from "../ui/Button";
import PldtLogo, { PldtMark } from "../ui/PldtLogo";
import { CameraIcon, ChevronRightIcon, ScanCornersIcon, WifiIcon } from "../ui/Icons";
import { connectionRepo } from "../../store/repository";
import { connectionLabel, type Connection } from "../../store/connection";
import { VALIDITY_LABEL, type Validity } from "../../data/catalog";
import { formatPHP } from "../../lib/format";

function ModemHero() {
  return (
    <div className="relative">
      <div className="absolute -inset-10 rounded-full bg-pldt-blue/10 blur-2xl" />
      <div className="relative mx-auto flex h-56 w-44 flex-col items-center rounded-[2rem] bg-gradient-to-b from-white to-[#eef3fb] shadow-2xl shadow-pldt-navy/15 ring-1 ring-black/5">
        <div className="mt-5 flex items-center gap-1">
          <PldtMark className="h-5 w-5" />
          <span className="text-[10px] font-extrabold text-pldt-navy">PLDT</span>
        </div>
        <span className="text-[7px] text-ink-soft">Home | Fiber</span>
        <div className="mt-5 grid h-20 w-20 animate-pulse place-items-center rounded-full bg-pldt-blue/10 ring-4 ring-pldt-blue/20">
          <div className="grid h-14 w-14 place-items-center rounded-full bg-white text-center shadow-inner ring-1 ring-pldt-blue/30">
            <div>
              <ScanCornersIcon className="mx-auto h-4 w-4 text-pldt-navy" />
              <div className="mt-0.5 text-[5px] font-bold leading-tight text-pldt-navy">
                SCAN TO
                <br />
                CONNECT
              </div>
            </div>
          </div>
        </div>
        <div className="mt-6 flex gap-2 text-pldt-navy/30">
          <WifiIcon className="h-3 w-3" />
          <WifiIcon className="h-3 w-3" />
          <WifiIcon className="h-3 w-3" />
        </div>
      </div>
    </div>
  );
}

function packSummary(c: Connection): string | null {
  if (!c.lastPack) return null;
  const label = VALIDITY_LABEL[c.lastPack.validityDays as Validity] ?? `${c.lastPack.validityDays} days`;
  return `${c.lastPack.speedMbps} Mbps · ${label} · ${formatPHP(c.lastPack.price)}`;
}

function NewConnectionCtas() {
  const { dispatch } = useFlow();
  return (
    <div className="space-y-3">
      <Button onClick={() => dispatch({ type: "GO", step: "scan" })}>
        <CameraIcon className="h-5 w-5" /> Scan Modem Number
      </Button>
      <Button variant="secondary" onClick={() => dispatch({ type: "GO", step: "fallback-entry" })}>
        Enter Manually
      </Button>
    </div>
  );
}

export default function Landing() {
  const { dispatch } = useFlow();
  const [conns, setConns] = useState<Connection[] | null>(null);

  useEffect(() => {
    connectionRepo
      .list()
      .then(setConns)
      .catch(() => setConns([]));
  }, []);

  const continueWith = (c: Connection) =>
    dispatch({ type: "START_FROM_CONNECTION", account: c.accountNumber, nickname: c.nickname });

  const hasConns = !!conns && conns.length > 0;

  // ── Returning user: MRU banner (+ compact list if >1), new-connection below. ──
  if (hasConns) {
    const [mru, ...rest] = conns!;
    const summary = packSummary(mru);
    return (
      <div
        className="flex min-h-screen flex-col bg-gradient-to-b from-[#e8f0ff] via-white to-white px-6"
        style={{ paddingTop: "max(env(safe-area-inset-top), 20px)" }}
      >
        <div className="pt-6">
          <PldtLogo subtitle="Home Fiber Prepaid" />
        </div>

        <div className="flex-1 pt-8">
          <h1 className="text-center text-2xl font-extrabold text-ink">Load Your Fiber Prepaid</h1>

          {/* MRU one-tap banner */}
          <button
            onClick={() => continueWith(mru)}
            className="mt-6 w-full rounded-2xl bg-gradient-to-br from-pldt-navy to-pldt-navy-deep p-5 text-left text-white shadow-lg shadow-pldt-navy/25 transition active:scale-[0.99]"
          >
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/15">
                <WifiIcon className="h-6 w-6" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-xs text-white/70">Continue with</div>
                <div className="truncate text-lg font-bold">{connectionLabel(mru)}</div>
                {summary && <div className="truncate text-xs text-white/70">Last: {summary}</div>}
              </div>
              <ChevronRightIcon className="h-5 w-5 shrink-0 text-white/80" />
            </div>
          </button>

          {/* compact favorites — only when more than one saved */}
          {rest.length > 0 && (
            <div className="mt-4">
              <div className="mb-2 text-xs font-semibold text-ink-soft">Your saved connections</div>
              <div className="space-y-2">
                {rest.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => continueWith(c)}
                    className="flex w-full items-center gap-3 rounded-xl border border-black/10 bg-white px-4 py-3 text-left transition active:scale-[0.99]"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-pldt-blue/10 text-pldt-navy">
                      <WifiIcon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-semibold text-ink">{connectionLabel(c)}</div>
                      <div className="text-xs text-ink-soft">{c.accountNumber}</div>
                    </div>
                    <ChevronRightIcon className="h-4 w-4 shrink-0 text-ink-soft" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* new-connection path */}
          <div className="mt-7">
            <div className="mb-3 flex items-center gap-3 text-xs text-ink-soft">
              <span className="h-px flex-1 bg-black/10" /> or load a new connection
              <span className="h-px flex-1 bg-black/10" />
            </div>
            <NewConnectionCtas />
          </div>
        </div>

        <p className="py-6 text-center text-xs text-ink-soft">
          Powered by <span className="font-bold text-pldt-navy">PLDT Home</span>
        </p>
      </div>
    );
  }

  // ── First run: hero landing. ──
  return (
    <div
      className="flex min-h-screen flex-col bg-gradient-to-b from-[#e8f0ff] via-white to-white px-6"
      style={{ paddingTop: "max(env(safe-area-inset-top), 20px)" }}
    >
      <div className="pt-6">
        <PldtLogo subtitle="Home Fiber Prepaid" />
      </div>

      <div className="flex flex-1 items-center justify-center py-6">
        <ModemHero />
      </div>

      <div className="pb-9">
        <h1 className="text-center text-[28px] font-extrabold leading-tight text-ink">
          Load Your Fiber Prepaid
        </h1>
        <p className="mt-2 text-center text-ink-soft">
          Scan your modem or enter your account number
        </p>
        <div className="mt-7">
          <NewConnectionCtas />
        </div>
        <p className="mt-6 text-center text-xs text-ink-soft">
          Powered by <span className="font-bold text-pldt-navy">PLDT Home</span>
        </p>
      </div>
    </div>
  );
}
