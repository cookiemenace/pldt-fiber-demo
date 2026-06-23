import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { useFlow } from "../../state/flow";
import { priceFor, type Validity } from "../../data/catalog";
import { formatPHP } from "../../lib/format";
import NavHeader from "../ui/NavHeader";
import Button from "../ui/Button";
import { CardIcon, ClockIcon, QrIcon } from "../ui/Icons";

function Radio({ on }: { on: boolean }) {
  return (
    <span
      className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 ${
        on ? "border-pldt-navy" : "border-black/25"
      }`}
    >
      {on && <span className="h-2.5 w-2.5 rounded-full bg-pldt-navy" />}
    </span>
  );
}

export default function Pay() {
  const { state, dispatch } = useFlow();
  const validity = (state.validity ?? 30) as Validity;
  const price = priceFor(state.speed, validity);
  const [method, setMethod] = useState<"qr" | "card">("qr");
  const [qr, setQr] = useState("");
  const [secs, setSecs] = useState(15 * 60);

  useEffect(() => {
    // Dummy-encoded QR — visual only, settles nothing.
    QRCode.toDataURL(`pldt-fiber-prepaid://pay?acct=${state.account ?? ""}&amt=${price}`, {
      margin: 1,
      width: 320,
    })
      .then(setQr)
      .catch(() => setQr(""));
  }, [state.account, price]);

  useEffect(() => {
    if (secs <= 0) return;
    const t = setTimeout(() => setSecs((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [secs]);

  const mm = Math.floor(secs / 60);
  const ss = String(secs % 60).padStart(2, "0");

  return (
    <div className="min-h-screen bg-white">
      <NavHeader title={`Pay ${formatPHP(price)}`} onBack={() => dispatch({ type: "GO", step: "otp" })} />

      <div className="px-5 pb-8 pt-5">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-pldt-blue/10 text-pldt-navy">
            <QrIcon className="h-5 w-5" />
          </span>
          <div>
            <div className="font-bold text-ink">PLDT Fiber Prepaid</div>
            <div className="text-xs text-ink-soft">Prepaid Load</div>
          </div>
        </div>

        <h2 className="mt-5 font-bold text-ink">Select a payment method</h2>

        <button
          onClick={() => setMethod("qr")}
          className={`mt-3 w-full rounded-2xl border-2 p-4 text-left transition ${
            method === "qr" ? "border-pldt-navy bg-pldt-navy/[0.03]" : "border-black/10"
          }`}
        >
          <div className="flex items-center gap-3">
            <Radio on={method === "qr"} />
            <QrIcon className="h-5 w-5 shrink-0 text-pldt-navy" />
            <div className="flex-1">
              <div className="font-semibold text-ink">Scan QR Code</div>
              <div className="text-xs text-ink-soft">Pay using your e-wallet</div>
            </div>
            <span className="rounded-md bg-[#0a7cff] px-2 py-1 text-[10px] font-bold text-white">GCash</span>
            <span className="rounded-md bg-black px-2 py-1 text-[10px] font-bold text-[#28e07b]">maya</span>
          </div>
          {method === "qr" && (
            <div className="mt-4 flex flex-col items-center">
              {qr ? (
                <img src={qr} alt="Payment QR code" className="h-48 w-48 rounded-lg" />
              ) : (
                <div className="h-48 w-48 animate-pulse rounded-lg bg-mist" />
              )}
              <p className="mt-2 text-xs text-ink-soft">Scan with GCash or Maya to pay</p>
            </div>
          )}
        </button>

        <button
          onClick={() => setMethod("card")}
          className={`mt-3 w-full rounded-2xl border-2 p-4 text-left transition ${
            method === "card" ? "border-pldt-navy bg-pldt-navy/[0.03]" : "border-black/10"
          }`}
        >
          <div className="flex items-center gap-3">
            <Radio on={method === "card"} />
            <CardIcon className="h-5 w-5 shrink-0 text-pldt-navy" />
            <div className="flex-1">
              <div className="font-semibold text-ink">Debit / Credit Card</div>
              <div className="text-xs text-ink-soft">Visa, Mastercard accepted</div>
            </div>
            <span className="text-sm font-extrabold italic tracking-tight text-[#1a1f71]">VISA</span>
            <span className="flex">
              <span className="h-4 w-4 rounded-full bg-[#eb001b]" />
              <span className="-ml-1.5 h-4 w-4 rounded-full bg-[#f79e1b]/90" />
            </span>
          </div>
        </button>

        <p className="mt-5 flex items-center justify-center gap-1.5 text-sm text-ink-soft">
          <ClockIcon className="h-4 w-4" /> QR expires in{" "}
          <span className="font-bold text-pldt-blue">
            {mm}:{ss}
          </span>
        </p>

        <div className="mt-3">
          <Button onClick={() => dispatch({ type: "CONFIRM_SUCCESS" })}>I have completed payment</Button>
        </div>
      </div>
    </div>
  );
}
