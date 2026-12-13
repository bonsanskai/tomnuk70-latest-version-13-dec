import Link from "next/link";
import { Icon } from "@/components/Icon.tsx";
import { messages, otherLang } from "@/lib/i18n/index.ts";
import { currentLang } from "@/lib/i18n/server.ts";

/** Where the scanner lands when a QR is blurry or isn't a product code. */
export default async function InvalidQrPage() {
  const lang = await currentLang();
  const t = messages(lang);
  const text = t.invalidQr;
  return (
    <div className="unreadable">
      <span className="unreadable-icon"><Icon name="unreadable" size={57} /></span>
      <h1>{text.title}</h1>
      <p lang={otherLang(lang)}>{messages(otherLang(lang)).invalidQr.title}</p>
      <p className="sub">{text.reason}</p>
      <div className="actions">
        <Link href="/scan" className="button button-navy"><Icon name="scan" size={19} stroke={2} />{text.scanAgain}</Link>
        <Link href="/scan?mode=type" className="button">{text.typeCode}</Link>
        <Link href="/report" className="button button-danger">{text.report}</Link>
      </div>
      <p className="card note">{text.unlistedBefore} <strong className="danger">{t.verdict.avoid}</strong> {text.unlistedAfter}</p>
    </div>
  );
}
