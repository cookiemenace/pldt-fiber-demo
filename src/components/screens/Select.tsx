import { useFlow } from "../../state/flow";
import {
  SPEEDS,
  VALIDITIES,
  priceFor,
  perDay,
  VALIDITY_LABEL,
  VALIDITY_BADGE,
} from "../../data/catalog";
import { formatPHP } from "../../lib/format";
import NavHeader from "../ui/NavHeader";
import {
  CalendarIcon,
  ChevronRightIcon,
  DiamondIcon,
  ShieldLockIcon,
  SpeedIcon,
  StarIcon,
  UserIcon,
} from "../ui/Icons";

function Badge({ kind }: { kind: "Popular" | "Best Value" }) {
  const pop = kind === "Popular";
  return (
    <span
      className={`mt-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
        pop ? "bg-pldt-green/10 text-pldt-green" : "bg-pldt-blue/10 text-pldt-blue"
      }`}
    >
      {pop ? <StarIcon className="h-3 w-3" /> : <DiamondIcon className="h-3 w-3" />}
      {kind}
    </span>
  );
}

export default function Select() {
  const { state, dispatch } = useFlow();
  const speed = state.speed;
  const back = () =>
    dispatch({ type: "GO", step: state.scanSource === "manual" ? "fallback-entry" : "autofill" });

  return (
    <div className="min-h-screen bg-white">
      <NavHeader title="Choose Your Load" onBack={back} />

      <div className="px-5 pb-10">
        <div className="mt-4 flex items-center gap-2 rounded-xl bg-mist px-4 py-3 text-sm">
          <UserIcon className="h-5 w-5 text-pldt-navy" />
          <span className="text-ink-soft">Account:</span>
          <span className="font-bold text-ink">{state.account}</span>
          {state.nickname && (
            <span className="ml-auto rounded-full bg-pldt-navy/10 px-2 py-0.5 text-xs font-semibold text-pldt-navy">
              {state.nickname}
            </span>
          )}
        </div>

        <h2 className="mt-6 font-bold text-ink">Select Speed</h2>
        <div className="mt-3 grid grid-cols-3 gap-3">
          {SPEEDS.map((s) => {
            const active = s === speed;
            return (
              <button
                key={s}
                onClick={() => dispatch({ type: "SET_SPEED", speed: s })}
                className={`rounded-xl border-2 px-2 py-3 text-center transition ${
                  active
                    ? "border-pldt-navy bg-pldt-navy text-white"
                    : "border-black/10 bg-white text-ink"
                }`}
              >
                <SpeedIcon className={`mx-auto h-5 w-5 ${active ? "text-white" : "text-pldt-navy"}`} />
                <div className="mt-1 text-sm font-bold">{s} Mbps</div>
              </button>
            );
          })}
        </div>

        <h2 className="mt-6 font-bold text-ink">
          Select Validity <span className="font-normal text-ink-soft">(for {speed} Mbps)</span>
        </h2>
        <div className="mt-3 space-y-3">
          {VALIDITIES.map((v) => {
            const price = priceFor(speed, v);
            const badge = VALIDITY_BADGE[v];
            return (
              <button
                key={v}
                onClick={() => dispatch({ type: "CHOOSE_VALIDITY", validity: v })}
                className="flex w-full items-center gap-3 rounded-2xl border border-black/10 bg-white p-4 text-left shadow-sm transition hover:border-pldt-navy/40 active:scale-[0.99]"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-pldt-blue/10 text-pldt-navy">
                  <CalendarIcon className="h-6 w-6" />
                </span>
                <div className="flex-1">
                  <div className="text-lg font-bold text-ink">{VALIDITY_LABEL[v]}</div>
                  <div className="text-xs text-ink-soft">₱{perDay(price, v)}/day</div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-extrabold text-pldt-blue">{formatPHP(price)}</div>
                  {badge && <Badge kind={badge} />}
                </div>
                <ChevronRightIcon className="h-5 w-5 shrink-0 text-ink-soft" />
              </button>
            );
          })}
        </div>

        <p className="mt-6 flex items-center justify-center gap-1.5 text-center text-xs text-ink-soft">
          <ShieldLockIcon className="h-4 w-4" /> All PLDT Fiber Prepaid loads are non-refundable.
        </p>
        <p className="mt-1 text-center text-[11px] text-ink-soft">Prices are VAT-inclusive.</p>
      </div>
    </div>
  );
}
