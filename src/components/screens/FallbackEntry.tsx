import { useState } from "react";
import { useFlow } from "../../state/flow";
import { sanitizeDigits } from "../../lib/format";
import Button from "../ui/Button";
import NavHeader from "../ui/NavHeader";
import { ModemIcon } from "../ui/Icons";

const KEYS: { d: string; sub?: string }[] = [
  { d: "1" },
  { d: "2", sub: "ABC" },
  { d: "3", sub: "DEF" },
  { d: "4", sub: "GHI" },
  { d: "5", sub: "JKL" },
  { d: "6", sub: "MNO" },
  { d: "7", sub: "PQRS" },
  { d: "8", sub: "TUV" },
  { d: "9", sub: "WXYZ" },
];

export default function FallbackEntry() {
  const { dispatch } = useFlow();
  const [digits, setDigits] = useState("");
  const complete = digits.length === 10;

  const press = (d: string) => setDigits((s) => sanitizeDigits(s + d, 10));
  const back = () => setDigits((s) => s.slice(0, -1));
  const submit = () => {
    if (!complete) return;
    dispatch({ type: "SET_ACCOUNT", account: digits });
    dispatch({ type: "GO", step: "select" });
  };

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <NavHeader title="Enter Account Number" onBack={() => dispatch({ type: "GO", step: "landing" })} />

      <div className="flex flex-1 flex-col px-5 pb-6 pt-5">
        <div className="flex items-start gap-3">
          <ModemIcon className="mt-0.5 h-7 w-7 shrink-0 text-pldt-navy" />
          <p className="text-sm text-ink-soft">
            Find your 10-digit account number on your modem label or activation SMS
          </p>
        </div>

        <div className="mt-5 rounded-2xl border-2 border-pldt-navy/30 bg-white px-5 py-4">
          <div className="font-mono text-3xl tracking-[0.18em] text-ink">
            {digits}
            <span className="text-ink-soft/40">{"_".repeat(10 - digits.length)}</span>
            <span className="ml-0.5 animate-pulse text-pldt-navy">|</span>
          </div>
        </div>
        <p className="mt-2 text-xs text-ink-soft">Account number is 10 digits</p>

        <div className="mt-auto pt-6">
          <div className="grid grid-cols-3 gap-2.5">
            {KEYS.map((k) => (
              <button
                key={k.d}
                onClick={() => press(k.d)}
                className="rounded-xl bg-mist py-3 text-center transition active:bg-pldt-navy/10"
              >
                <div className="text-2xl font-semibold text-ink">{k.d}</div>
                {k.sub && <div className="text-[9px] font-medium tracking-widest text-ink-soft">{k.sub}</div>}
              </button>
            ))}
            <span />
            <button
              onClick={() => press("0")}
              className="rounded-xl bg-mist py-3 text-2xl font-semibold text-ink transition active:bg-pldt-navy/10"
            >
              0
            </button>
            <button
              onClick={back}
              aria-label="Backspace"
              className="rounded-xl bg-mist py-3 text-xl text-ink transition active:bg-pldt-navy/10"
            >
              ⌫
            </button>
          </div>

          <div className="mt-5">
            <Button disabled={!complete} onClick={submit}>
              Continue
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
