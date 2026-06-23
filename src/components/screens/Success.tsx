import { useEffect, useRef, useState, type ReactNode } from "react";
import { useFlow } from "../../state/flow";
import { priceFor, VALIDITY_LABEL, type Validity } from "../../data/catalog";
import { computeExpiry, formatDate, formatPHP } from "../../lib/format";
import { recordSuccessfulLoad, setConnectionNickname } from "../../store/repository";
import type { Connection } from "../../store/connection";
import Button from "../ui/Button";
import {
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  ReceiptIcon,
  ShareIcon,
  SpeedIcon,
  UserIcon,
} from "../ui/Icons";

const CONFETTI = [
  { l: "8%", c: "#e2231a", r: -20, t: "6%" },
  { l: "20%", c: "#f7c948", r: 30, t: "14%" },
  { l: "32%", c: "#2350e6", r: -10, t: "4%" },
  { l: "46%", c: "#18a05a", r: 18, t: "10%" },
  { l: "60%", c: "#e2231a", r: 40, t: "5%" },
  { l: "72%", c: "#2350e6", r: -28, t: "13%" },
  { l: "84%", c: "#f7c948", r: 12, t: "7%" },
  { l: "92%", c: "#18a05a", r: -16, t: "12%" },
  { l: "14%", c: "#2350e6", r: 24, t: "20%" },
  { l: "40%", c: "#f7c948", r: -34, t: "22%" },
  { l: "54%", c: "#e2231a", r: 16, t: "24%" },
  { l: "78%", c: "#18a05a", r: -22, t: "19%" },
];

function Confetti() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 h-44 overflow-hidden">
      {CONFETTI.map((p, i) => (
        <span
          key={i}
          className="absolute block h-2.5 w-2 rounded-[1px]"
          style={{ left: p.l, top: p.t, background: p.c, transform: `rotate(${p.r}deg)` }}
        />
      ))}
    </div>
  );
}

function SRow({ icon, label, value }: { icon: ReactNode; label: string; value: ReactNode }) {
  return (
    <div className="flex items-center gap-3.5 py-3">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-pldt-blue/10 text-pldt-navy">
        {icon}
      </span>
      <div>
        <div className="text-xs text-ink-soft">{label}</div>
        <div className="font-bold text-ink">{value}</div>
      </div>
    </div>
  );
}

const GHOSTS = ["Home WiFi", "Lola's Bahay", "Shop", "Inay's Fiber"];

/** Part B — opt-in "save this connection" with an optional, ghost-text-led nickname. */
function SaveConnection({ conn }: { conn: Connection | null }) {
  const [nickname, setNickname] = useState("");
  const [saved, setSaved] = useState(false);
  const [ghostIdx, setGhostIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setGhostIdx((i) => (i + 1) % GHOSTS.length), 2200);
    return () => clearInterval(t);
  }, []);

  if (saved || conn?.nickname) {
    return (
      <div className="mt-6 flex items-center gap-2 rounded-2xl bg-pldt-green/8 px-4 py-3 text-sm font-medium text-pldt-green">
        <CheckIcon className="h-4 w-4 shrink-0" />
        Saved{conn?.nickname ? ` as "${conn.nickname}"` : ""} — you'll see it on the home screen next time.
      </div>
    );
  }

  return (
    <div className="mt-6 rounded-2xl border border-black/10 bg-mist/60 p-4">
      <div className="font-semibold text-ink">Save this connection for next time?</div>
      <div className="mt-0.5 text-xs text-ink-soft">Give it a name so it's easy to find (optional).</div>
      <input
        value={nickname}
        onChange={(e) => setNickname(e.target.value.slice(0, 24))}
        placeholder={GHOSTS[ghostIdx]}
        className="mt-3 w-full rounded-xl border-2 border-black/10 bg-white px-4 py-3 text-ink outline-none transition focus:border-pldt-navy"
      />
      <button
        disabled={!conn}
        onClick={async () => {
          if (conn) await setConnectionNickname(conn.id, nickname);
          setSaved(true);
        }}
        className={`mt-3 w-full rounded-xl py-3 font-semibold text-white transition ${
          conn ? "bg-pldt-navy active:scale-[0.99]" : "bg-pldt-navy/40"
        }`}
      >
        Save connection
      </button>
    </div>
  );
}

export default function Success() {
  const { state, dispatch } = useFlow();
  const validity = (state.validity ?? 30) as Validity;
  const price = priceFor(state.speed, validity);
  const expiry = computeExpiry(validity);

  // Part C safety net — remember the last connection automatically, even if the user
  // never taps the explicit Save below.
  const recordedRef = useRef(false);
  const [conn, setConn] = useState<Connection | null>(null);
  useEffect(() => {
    if (recordedRef.current) return;
    recordedRef.current = true;
    recordSuccessfulLoad({
      accountNumber: state.account ?? "",
      modemSerial: state.serial,
      pack: { speedMbps: state.speed, validityDays: validity, price },
    })
      .then(setConn)
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const share = async () => {
    try {
      await navigator.share?.({
        title: "PLDT Fiber Prepaid",
        text: `Loaded ${state.speed} Mbps / ${VALIDITY_LABEL[validity]} on account ${state.account}. ${formatPHP(
          price
        )}.`,
      });
    } catch {
      /* dismissed / unsupported */
    }
  };

  return (
    <div
      className="relative min-h-screen bg-white px-6"
      style={{ paddingTop: "max(env(safe-area-inset-top), 24px)" }}
    >
      <Confetti />

      <div className="relative flex flex-col items-center pt-10">
        <span className="grid h-20 w-20 animate-pop place-items-center rounded-full bg-pldt-green text-white shadow-lg shadow-pldt-green/30">
          <CheckIcon className="h-10 w-10" />
        </span>
        <h1 className="mt-5 text-3xl font-extrabold text-pldt-blue">Payment Successful!</h1>
        <p className="mt-1 text-ink-soft">Your Fiber Prepaid is now active</p>
      </div>

      <div className="mt-7 rounded-2xl border border-black/5 bg-white p-5 shadow-md">
        <SRow icon={<UserIcon className="h-5 w-5" />} label="Account:" value={state.account} />
        <div className="h-px bg-black/5" />
        <SRow icon={<SpeedIcon className="h-5 w-5" />} label="Speed:" value={`${state.speed} Mbps Unlimited`} />
        <div className="h-px bg-black/5" />
        <SRow icon={<CalendarIcon className="h-5 w-5" />} label="Validity:" value={VALIDITY_LABEL[validity]} />
        <div className="h-px bg-black/5" />
        <SRow icon={<ClockIcon className="h-5 w-5" />} label="Active Until:" value={formatDate(expiry)} />
        <div className="h-px bg-black/5" />
        <SRow
          icon={<ReceiptIcon className="h-5 w-5" />}
          label="Transaction ID:"
          value={<span className="font-mono text-sm">{state.txnId}</span>}
        />
        <div className="h-px bg-black/5" />
        <div className="flex items-center gap-3.5 py-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-pldt-blue/10 text-lg font-extrabold text-pldt-navy">
            ₱
          </span>
          <div>
            <div className="text-xs text-ink-soft">Amount Paid:</div>
            <div className="text-xl font-extrabold text-pldt-blue">{formatPHP(price)}</div>
          </div>
        </div>
      </div>

      <SaveConnection conn={conn} />

      <div className="mt-6 space-y-3 pb-6">
        <Button onClick={() => dispatch({ type: "RESET" })}>Done</Button>
        <Button variant="secondary" onClick={share}>
          <ShareIcon className="h-5 w-5" /> Share Receipt
        </Button>
      </div>

      <p className="pb-8 text-center text-[11px] text-ink-soft">
        A confirmation SMS has been sent to your registered number.
      </p>
    </div>
  );
}
