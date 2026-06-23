import { useEffect, useState } from "react";
import { useFlow } from "../../state/flow";
import { resolveSerialToAccount, MOCK_ACCOUNT } from "../../data/catalog";
import Button from "../ui/Button";
import { ArrowLeftIcon, CheckIcon, ModemIcon, UserIcon } from "../ui/Icons";

export default function Autofill() {
  const { state, dispatch } = useFlow();
  const [resolving, setResolving] = useState(!state.account);

  useEffect(() => {
    if (state.account) return;
    const t = setTimeout(() => {
      dispatch({
        type: "SET_ACCOUNT",
        account: resolveSerialToAccount(state.serial ?? "") ?? MOCK_ACCOUNT,
      });
      setResolving(false);
    }, 900);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-pldt-navy">
      <div
        className="px-4 pb-2"
        style={{ paddingTop: "max(env(safe-area-inset-top), 16px)" }}
      >
        <button
          onClick={() => dispatch({ type: "GO", step: "landing" })}
          aria-label="Back"
          className="p-1 text-white"
        >
          <ArrowLeftIcon className="h-6 w-6" />
        </button>
      </div>

      <div className="min-h-[calc(100vh-60px)] rounded-t-[2rem] bg-white px-6 pt-8">
        <div className="flex justify-center">
          <span className="grid h-16 w-16 animate-pop place-items-center rounded-full bg-pldt-green/10">
            <span className="grid h-12 w-12 place-items-center rounded-full border-2 border-pldt-green text-pldt-green">
              <CheckIcon className="h-6 w-6" />
            </span>
          </span>
        </div>
        <h1 className="mt-5 text-center text-2xl font-extrabold text-ink">Account Identified</h1>
        <p className="mt-1.5 text-center text-ink-soft">
          Great! We've found your account details.
          <br />
          You can now continue.
        </p>

        <div className="mt-7 rounded-2xl border border-black/5 bg-mist/70 p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <ModemIcon className="h-6 w-6 shrink-0 text-pldt-navy" />
            <div>
              <div className="text-xs text-ink-soft">Modem Serial</div>
              <div className="text-lg font-bold tracking-wide text-ink">{state.serial}</div>
              <div className="text-[11px] text-ink-soft">Scanned</div>
            </div>
          </div>
          <div className="my-4 h-px bg-black/5" />
          <div className="flex items-center gap-3">
            <UserIcon className="h-6 w-6 shrink-0 text-pldt-navy" />
            <div className="flex-1">
              <div className="text-xs text-ink-soft">Account Number</div>
              {resolving ? (
                <div className="mt-1.5 flex items-center gap-2 text-ink-soft">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-pldt-navy/25 border-t-pldt-navy" />
                  Resolving…
                </div>
              ) : (
                <div className="mt-1.5 flex flex-wrap items-center gap-2">
                  <span className="rounded-lg border-2 border-pldt-green/50 bg-pldt-green/5 px-3 py-1 text-xl font-extrabold tracking-wider text-ink">
                    {state.account}
                  </span>
                  <span className="flex items-center gap-1 text-xs font-semibold text-pldt-green">
                    <CheckIcon className="h-3.5 w-3.5" /> Auto-filled
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 pb-8">
          <Button disabled={resolving} onClick={() => dispatch({ type: "GO", step: "select" })}>
            Continue to Load
          </Button>
          <button
            onClick={() => dispatch({ type: "GO", step: "scan" })}
            className="mt-4 w-full text-center text-sm font-semibold text-pldt-navy"
          >
            Not your account? Try again
          </button>
        </div>
      </div>
    </div>
  );
}
