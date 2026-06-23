import { useEffect, useRef, useState } from "react";
import { useFlow } from "../../state/flow";
import NavHeader from "../ui/NavHeader";
import Button from "../ui/Button";
import { ShieldLockIcon } from "../ui/Icons";

/** Mock OTP — accepts ANY 6 digits and auto-advances once six are entered. */
export default function Otp() {
  const { dispatch } = useFlow();
  const [code, setCode] = useState("");
  const [resendIn, setResendIn] = useState(45);
  const inputRef = useRef<HTMLInputElement>(null);
  const complete = code.length === 6;

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!complete) return;
    const t = setTimeout(() => dispatch({ type: "GO", step: "pay" }), 450);
    return () => clearTimeout(t);
  }, [complete, dispatch]);

  useEffect(() => {
    if (resendIn <= 0) return;
    const t = setTimeout(() => setResendIn((n) => n - 1), 1000);
    return () => clearTimeout(t);
  }, [resendIn]);

  return (
    <div className="min-h-screen bg-white">
      <NavHeader title="Verify Your Identity" onBack={() => dispatch({ type: "GO", step: "review" })} />

      <div className="px-6 pb-8 pt-8">
        <div className="flex justify-center">
          <span className="grid h-20 w-20 place-items-center rounded-full bg-pldt-blue/8 text-pldt-navy">
            <ShieldLockIcon className="h-10 w-10" />
          </span>
        </div>

        <p className="mt-6 text-center text-ink">
          Enter the 6-digit code sent to your
          <br />
          registered mobile number ending in <span className="font-bold text-pldt-blue">**56</span>
        </p>

        <div className="relative mt-7">
          <div className="flex justify-center gap-2.5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className={`grid h-14 w-12 place-items-center rounded-xl border-2 text-2xl font-bold text-ink ${
                  code[i] ? "border-pldt-navy" : "border-black/15"
                }`}
              >
                {code[i] ?? ""}
              </div>
            ))}
          </div>
          <input
            ref={inputRef}
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            className="absolute inset-0 h-full w-full cursor-default opacity-0"
            aria-label="6-digit verification code"
          />
        </div>

        <p className="mt-6 h-5 text-center text-sm text-ink-soft">
          {resendIn > 0 ? `Resend code in 0:${String(resendIn).padStart(2, "0")}` : ""}
        </p>
        <p className="mt-1 text-center text-sm text-ink-soft">
          Didn't receive the code?{" "}
          <button onClick={() => setResendIn(45)} className="font-semibold text-pldt-blue">
            Resend
          </button>
        </p>

        <div className="mt-8">
          <Button disabled={!complete} onClick={() => dispatch({ type: "GO", step: "pay" })}>
            Verify &amp; Continue
          </Button>
        </div>
      </div>
    </div>
  );
}
