"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ChangeEvent, type ReactNode } from "react";
import { Icon } from "@/components/Icon.tsx";
import { messages, otherLang, type Lang } from "@/lib/i18n/index.ts";
import { decodeQr } from "@/lib/qr-decode.ts";
import { parseScan, scanDestination, shouldGiveUp } from "@/lib/scan.ts";

const SCAN_INTERVAL_MS = 300;

/** The camera screen, or the typed-code form (children), under the same three tabs. Images never leave the device. */
export function Scanner({ lang, typing, children }: { lang: Lang; typing: boolean; children: ReactNode }) {
  const t = messages(lang).scan;
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);

  async function onPhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setMessage(t.reading);
    try {
      router.push(scanDestination(decodeQr(await createImageBitmap(file))));
    } catch {
      setMessage(t.photoError);
    }
  }

  const tabs = (
    <div className="scan-tabs">
      <Link href="/scan" replace aria-current={!typing || undefined}><Icon name="scan" size={17} stroke={2} />{t.tabCamera}</Link>
      <label>
        <input id="photo-input" type="file" accept="image/*,.heic,.heif" className="sr-only" onChange={onPhoto} />
        <Icon name="photo" size={17} stroke={2} />{t.tabUpload}
      </label>
      <Link href="/scan?mode=type" replace aria-current={typing || undefined}><Icon name="keyboard" size={17} stroke={2} />{t.tabType}</Link>
    </div>
  );
  const status = message && <p className="scan-message" role="status">{message}</p>;

  if (typing) return <>{tabs}{status}{children}</>;
  return (
    <section className="camera">
      <div className="camera-top">
        <Link href="/" aria-label={t.close}>✕</Link>
        <h1>{t.title}</h1>
      </div>
      {tabs}
      <Viewfinder lang={lang} />
      {status}
      <p className="camera-note">{t.private}</p>
    </section>
  );
}

/** Live camera. Runs while it is on screen: opens on mount, reads frames, and always releases the camera on unmount. */
function Viewfinder({ lang }: { lang: Lang }) {
  const t = messages(lang).scan;
  const router = useRouter();
  const video = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = video.current!;
    let stream: MediaStream | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let stopped = false;
    const stop = () => {
      stopped = true;
      clearTimeout(timer);
      stream?.getTracks().forEach((track) => track.stop());
    };

    async function start() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false });
        if (stopped) return stop();
        el.srcObject = stream;
        await el.play();
      } catch {
        if (!stopped) setFailed(true);
        return;
      }
      const startedAt = Date.now();
      let foreignReads = 0;
      const tick = () => {
        if (stopped) return;
        const payload = el.readyState >= 2 ? decodeQr(el) : null;
        const isOurs = payload ? parseScan(payload) !== null : false;
        if (payload && !isOurs) foreignReads++;
        if (isOurs || shouldGiveUp({ foreignReads, elapsedMs: Date.now() - startedAt })) {
          stop();
          return router.push(scanDestination(payload));
        }
        timer = setTimeout(tick, SCAN_INTERVAL_MS);
      };
      tick();
    }
    start();
    return stop;
  }, [router]);

  return (
    <div className="viewfinder">
      <video ref={video} playsInline muted />
      <p lang={otherLang(lang)}>{messages(otherLang(lang)).scan.point}</p>
      {!failed && (
        <div className="viewfinder-frame" aria-hidden>
          <svg viewBox="0 0 116 116"><path d="M2 26V2h24M90 2h24v24M114 90v24H90M26 114H2V90" /></svg>
        </div>
      )}
      <p role="status">{failed ? t.cameraError : t.point}</p>
    </div>
  );
}
