/** What a scanned code asks us to check. */
export interface ScanTarget {
  product: string;
  batch?: string;
}

const CODE = /^[A-Z][A-Z0-9-]*-\d{4}$/;

/**
 * Reads a QR payload: either a Tomnuk70 check link (any host, so printed codes survive a domain change)
 * or a bare "PRODUCT-CODE [BATCH]" as a maker might print on a pack. Anything else is not ours.
 */
export function parseScan(payload: string): ScanTarget | null {
  const text = payload.trim();
  try {
    const url = new URL(text);
    const product = url.searchParams.get("product");
    return product ? { product, batch: url.searchParams.get("batch") || undefined } : null;
  } catch {
    const [product, batch] = text.toUpperCase().split(/[\s,;|]+/);
    if (!product || !CODE.test(product)) return null;
    return { product, batch: batch && CODE.test(batch) ? batch : undefined };
  }
}

export const checkPath = ({ product, batch }: ScanTarget) =>
  `/check?${new URLSearchParams({ product, ...(batch && { batch }) })}`;

/** The "We can't read this code" screen. */
export const INVALID_QR_PATH = "/invalid-qr";

/** Where a finished scan leads: the product's check, or the "can't read" screen if there was no QR or it isn't ours. */
export function scanDestination(payload: string | null): string {
  const target = payload ? parseScan(payload) : null;
  return target ? checkPath(target) : INVALID_QR_PATH;
}

/** What the live camera has seen so far without finding a product code. */
export interface ScanProgress {
  /** Frames with a readable QR that isn't a product code, such as a payment QR. */
  foreignReads: number;
  elapsedMs: number;
}

/** Whether the camera should stop and show the "can't read" screen instead of trying another frame. */
export function shouldGiveUp({ foreignReads, elapsedMs }: ScanProgress): boolean {
  // TODO(human): tune when the camera gives up. These defaults work: about 1 s on a wrong QR, or 20 s with no product code.
  return foreignReads >= 3 || elapsedMs >= 20_000;
}
