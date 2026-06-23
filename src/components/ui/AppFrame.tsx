import type { ReactNode } from "react";

/** Centers a phone-width frame on desktop; full-bleed on a phone. */
export default function AppFrame({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen w-full justify-center bg-[#e9eef7]">
      <div className="relative w-full max-w-[480px] overflow-x-hidden bg-white">{children}</div>
    </div>
  );
}
