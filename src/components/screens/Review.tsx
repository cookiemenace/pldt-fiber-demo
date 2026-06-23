import { useState, type ReactNode } from "react";
import { useFlow } from "../../state/flow";
import { priceFor, VALIDITY_LABEL, type Validity } from "../../data/catalog";
import { computeExpiry, formatDate, formatPHP } from "../../lib/format";
import NavHeader from "../ui/NavHeader";
import Button from "../ui/Button";
import { CalendarIcon, CheckIcon, ClockIcon, InfoIcon, SpeedIcon, UserIcon } from "../ui/Icons";

function Row({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-4 py-3.5">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-pldt-blue/10 text-pldt-navy">
        {icon}
      </span>
      <div>
        <div className="text-xs text-ink-soft">{label}</div>
        <div className="text-base font-bold text-ink">{value}</div>
      </div>
    </div>
  );
}

export default function Review() {
  const { state, dispatch } = useFlow();
  const [agreed, setAgreed] = useState(false);
  const validity = (state.validity ?? 30) as Validity;
  const price = priceFor(state.speed, validity);
  const expiry = computeExpiry(validity);

  return (
    <div className="min-h-screen bg-mist">
      <NavHeader title="Review Your Order" onBack={() => dispatch({ type: "GO", step: "select" })} />

      <div className="px-5 pb-10 pt-5">
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <Row icon={<UserIcon className="h-5 w-5" />} label="Account Number" value={state.account ?? ""} />
          <div className="h-px bg-black/5" />
          <Row icon={<SpeedIcon className="h-5 w-5" />} label="Speed" value={`${state.speed} Mbps`} />
          <div className="h-px bg-black/5" />
          <Row icon={<CalendarIcon className="h-5 w-5" />} label="Validity" value={VALIDITY_LABEL[validity]} />
          <div className="h-px bg-black/5" />
          <Row icon={<ClockIcon className="h-5 w-5" />} label="Expires" value={formatDate(expiry)} />
          <div className="my-2 h-px bg-black/5" />
          <div className="flex items-center justify-between pt-2">
            <span className="text-ink-soft">Total</span>
            <span className="text-3xl font-extrabold text-pldt-blue">{formatPHP(price)}</span>
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2 rounded-xl bg-pldt-blue/8 p-3 text-sm text-ink-soft">
          <InfoIcon className="mt-0.5 h-5 w-5 shrink-0 text-pldt-navy" />
          Your internet will activate immediately after payment.
        </div>

        <button
          onClick={() => setAgreed((a) => !a)}
          className="mt-4 flex w-full items-center gap-2.5 text-left text-sm"
        >
          <span
            className={`grid h-5 w-5 shrink-0 place-items-center rounded border-2 ${
              agreed ? "border-pldt-navy bg-pldt-navy text-white" : "border-black/25 bg-white"
            }`}
          >
            {agreed && <CheckIcon className="h-3.5 w-3.5" />}
          </span>
          <span className="text-ink">
            I agree to the <span className="font-semibold text-pldt-blue">Terms and Conditions</span>
          </span>
        </button>

        <div className="mt-5">
          <Button disabled={!agreed} onClick={() => dispatch({ type: "GO", step: "otp" })}>
            Proceed to Payment
          </Button>
        </div>
      </div>
    </div>
  );
}
