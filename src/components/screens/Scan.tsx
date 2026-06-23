import { useEffect, useRef, useState } from "react";
import { useFlow } from "../../state/flow";
import { startCamera, captureFrame, ocrImage, CANNED_SERIAL, TIER2_MS } from "../../lib/ocr";
import { ScanCornersIcon } from "../ui/Icons";
import labelImg from "../../assets/mock_modem_label.png";

/**
 * HERO screen. Races real Tesseract OCR (camera frame, or the bundled label if no camera)
 * against a guaranteed Tier-2 net at ~2.5s. Whichever resolves first advances to autofill;
 * the scan can never visibly hang.
 */
export default function Scan() {
  const { dispatch } = useFlow();
  const videoRef = useRef<HTMLVideoElement>(null);
  const labelRef = useRef<HTMLImageElement>(null);
  const [hasCamera, setHasCamera] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let stream: MediaStream | null = null;
    let loopTimer: number | undefined;
    let tier2Timer: number | undefined;

    const cleanup = () => {
      if (loopTimer) window.clearTimeout(loopTimer);
      if (tier2Timer) window.clearTimeout(tier2Timer);
      stream?.getTracks().forEach((t) => t.stop());
    };
    const finish = (serial: string, source: "ocr" | "tier2") => {
      if (cancelled) return;
      cancelled = true;
      cleanup();
      dispatch({ type: "SCANNED", serial, source });
    };

    // Tier-2 guaranteed net — the demo always completes the scan.
    tier2Timer = window.setTimeout(() => finish(CANNED_SERIAL, "tier2"), TIER2_MS);

    void (async () => {
      stream = await startCamera();
      const video = videoRef.current;
      if (stream && video) {
        video.srcObject = stream;
        try {
          await video.play();
        } catch {
          /* autoplay may be blocked; the label fallback + Tier-2 still cover it */
        }
        if (!cancelled) setHasCamera(true);
      }
      // Tier-1 real OCR loop.
      const tick = async () => {
        if (cancelled) return;
        let src: HTMLCanvasElement | HTMLImageElement | null = null;
        if (stream && video && video.readyState >= 2) src = captureFrame(video);
        else if (labelRef.current?.complete) src = labelRef.current;
        if (src) {
          const serial = await ocrImage(src);
          if (serial) return finish(serial, "ocr");
        }
        if (!cancelled) loopTimer = window.setTimeout(tick, 600);
      };
      void tick();
    })();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [dispatch]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-white">
      <img
        ref={labelRef}
        src={labelImg}
        alt="PLDT modem label"
        className={`absolute inset-0 h-full w-full object-cover transition-opacity ${
          hasCamera ? "opacity-0" : "opacity-100"
        }`}
      />
      <video
        ref={videoRef}
        playsInline
        muted
        className={`absolute inset-0 h-full w-full object-cover transition-opacity ${
          hasCamera ? "opacity-100" : "opacity-0"
        }`}
      />
      <div className="absolute inset-0 bg-black/25" />

      <div
        className="relative flex justify-center"
        style={{ paddingTop: "max(env(safe-area-inset-top), 40px)" }}
      >
        <div className="flex items-center gap-2 rounded-full bg-black/55 px-4 py-2 text-sm backdrop-blur">
          <ScanCornersIcon className="h-4 w-4" /> Point camera at modem label
        </div>
      </div>

      <div className="relative mx-auto mt-20 h-56 w-[80%]">
        <span className="absolute left-0 top-0 h-8 w-8 rounded-tl-lg border-l-4 border-t-4 border-pldt-blue" />
        <span className="absolute right-0 top-0 h-8 w-8 rounded-tr-lg border-r-4 border-t-4 border-pldt-blue" />
        <span className="absolute bottom-0 left-0 h-8 w-8 rounded-bl-lg border-b-4 border-l-4 border-pldt-blue" />
        <span className="absolute bottom-0 right-0 h-8 w-8 rounded-br-lg border-b-4 border-r-4 border-pldt-blue" />
        <div className="animate-scanline absolute left-3 right-3 h-[3px] rounded bg-pldt-blue shadow-[0_0_14px_3px_rgba(35,80,230,0.9)]" />
      </div>

      <div
        className="absolute inset-x-0 bottom-0 p-5"
        style={{ paddingBottom: "max(env(safe-area-inset-bottom), 22px)" }}
      >
        <div className="flex items-center gap-3 rounded-2xl bg-white/95 px-5 py-4 text-ink shadow-lg backdrop-blur">
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-pldt-navy/25 border-t-pldt-navy" />
          <span className="font-semibold">Scanning…</span>
        </div>
        <button
          onClick={() => dispatch({ type: "GO", step: "fallback-entry" })}
          className="mt-3 w-full text-center text-sm text-white/85 underline underline-offset-2"
        >
          Enter manually
        </button>
      </div>
    </div>
  );
}
