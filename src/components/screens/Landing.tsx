import { useFlow } from "../../state/flow";
import Button from "../ui/Button";
import PldtLogo, { PldtMark } from "../ui/PldtLogo";
import { CameraIcon, ScanCornersIcon, WifiIcon } from "../ui/Icons";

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

export default function Landing() {
  const { dispatch } = useFlow();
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
        <div className="mt-7 space-y-3">
          <Button onClick={() => dispatch({ type: "GO", step: "scan" })}>
            <CameraIcon className="h-5 w-5" /> Scan Modem Number
          </Button>
          <Button variant="secondary" onClick={() => dispatch({ type: "GO", step: "fallback-entry" })}>
            Enter Manually
          </Button>
        </div>
        <p className="mt-6 text-center text-xs text-ink-soft">
          Powered by <span className="font-bold text-pldt-navy">PLDT Home</span>
        </p>
      </div>
    </div>
  );
}
