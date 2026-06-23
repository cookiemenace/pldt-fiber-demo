/**
 * Two-tier scan. Tier 1 = real Tesseract.js OCR vs the live camera frame (or the bundled
 * label image when no camera). Tier 2 = a guaranteed net: after ~2.5s the scan COMPLETES
 * with the canned serial so the demo never visibly hangs on OCR. Everything here swallows
 * its own errors — the scan can only ever resolve, never reject.
 */
import { SERIAL_SEARCH, CANNED_SERIAL } from "../data/catalog";

export type ScanSource = "ocr" | "tier2";
export interface ScanResult {
  serial: string;
  source: ScanSource;
}

export const TIER2_MS = 2500;

/** Ask for the rear camera. Returns the stream, or null if denied/unavailable. */
export async function startCamera(): Promise<MediaStream | null> {
  try {
    if (!navigator.mediaDevices?.getUserMedia) return null;
    return await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 } },
      audio: false,
    });
  } catch {
    return null;
  }
}

/** Grab the current video frame into a canvas for OCR. */
export function captureFrame(video: HTMLVideoElement): HTMLCanvasElement | null {
  try {
    const w = video.videoWidth;
    const h = video.videoHeight;
    if (!w || !h) return null;
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.drawImage(video, 0, 0, w, h);
    return canvas;
  } catch {
    return null;
  }
}

/**
 * Run OCR once on an image source; return the matched serial (uppercased) or null.
 * Never throws. Tesseract is imported lazily so a slow/failed load can't block the net.
 */
export async function ocrImage(
  source: HTMLCanvasElement | HTMLImageElement | string
): Promise<string | null> {
  try {
    const Tesseract = (await import("tesseract.js")).default;
    const { data } = await Tesseract.recognize(source as never, "eng");
    const text = (data?.text ?? "").toUpperCase();
    // OCR can wedge spaces/newlines into the serial — try raw text, then despaced text.
    const m = text.match(SERIAL_SEARCH) || text.replace(/\s+/g, "").match(SERIAL_SEARCH);
    return m ? m[0].toUpperCase() : null;
  } catch {
    return null;
  }
}

export { CANNED_SERIAL };
