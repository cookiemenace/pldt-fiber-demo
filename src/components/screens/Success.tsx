import type { ReactNode } from "react";
import { useFlow } from "../../state/flow";
import { priceFor, VALIDITY_LABEL, type Validity } from "../../data/catalog";
import { computeExpiry, formatDate, formatPHP } from "../../lib/format";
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

export default function Success() {
  const { state, dispatch } = useFlow();
  const validity = (state.validity ?? 30) as Validity;
  const price = priceFor(state.speed, validity);
  const expiry = computeExpiry(validity);

  const share = async () => {
    try {
      await navigator.share?.({
        title: "PLDT Fiber Prepaid",
        text: `Loaded ${state.speed} Mbps / ${VALIDITY_LABEL[validity]} on account ${state.account}. ${formatPHP(
          price
        )}.`,
      });
    } catch {
      /* user dismissed / unsupported — no-op */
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
