import Link from "next/link";
import { ExchangeLog } from "@/components/ExchangeLog.tsx";
import { OriginBadge } from "@/components/OriginBadge.tsx";
import { ScanBar } from "@/components/ScanBar.tsx";
import { openExchange } from "@/lib/camdx/config.ts";
import { messages } from "@/lib/i18n/index.ts";
import { currentLang } from "@/lib/i18n/server.ts";
import { MAX_LINES, parseStockList, scanStock } from "@/lib/radar.ts";
import { checkPath } from "@/lib/scan.ts";
import { todayInCambodia } from "@/lib/today.ts";
import type { Verdict } from "@/lib/trust/verdict.ts";

const SAMPLE = `PROD-0001 BATCH-0001
PROD-0002 BATCH-0002
PROD-0002 BATCH-0003
PROD-0004 BATCH-0004
PROD-0005 BATCH-0005
PROD-0003
FAKE-9999`;

const DOT = { avoid: "block", caution: "warn", verified: "ok" } as const satisfies Record<Verdict, string>;

type Search = Promise<{ list?: string }>;

export default async function ShopPage({ searchParams }: { searchParams: Search }) {
  const [{ list = "" }, lang] = await Promise.all([searchParams, currentLang()]);
  const t = messages(lang);
  const exchange = openExchange();
  const rows = list ? await scanStock(exchange, parseStockList(list), todayInCambodia()) : [];
  const toRemove = rows.filter((r) => r.result.verdict === "avoid").length;

  return (
    <>
      <form action="/shop" className="form">
        <h1>{t.shop.title}</h1>
        <p className="sub">{t.shop.intro(MAX_LINES)}</p>
        <label>{t.shop.stock}<textarea name="list" rows={4} defaultValue={list} key={list} placeholder={SAMPLE} required /></label>
        <div className="split">
          <button type="submit" className="button button-navy">{t.shop.submit}</button>
          <Link href={`/shop?${new URLSearchParams({ list: SAMPLE })}`} className="button">{t.shop.sample}</Link>
        </div>
      </form>
      {rows.length > 0 && (
        <>
          <h2 className={toRemove ? "danger" : "safe"}>{t.shop.remove(toRemove)}</h2>
          <ul className="card rows">
            {rows.map(({ line, result: { verdict, evidence }, headline }) => (
              <li key={line.lineNo} className={`dot dot-${DOT[verdict]}`}>
                <Link href={checkPath(line)}>
                  <strong>{evidence.product?.product_name ?? line.product}</strong>
                  <strong className={`advice-${verdict}`}>
                    {t.shop.advice[verdict]} {verdict !== "verified" && t.findings[headline.code](headline.params ?? {})}
                  </strong>
                  <code>{[line.product, line.batch].filter(Boolean).join(" · ")}</code>
                </Link>
              </li>
            ))}
          </ul>
          <p className="fine">{exchange.log[0] && <OriginBadge origin={exchange.log[0].origin} />} {t.shop.stockNote}</p>
          <ExchangeLog entries={exchange.log} t={t} />
        </>
      )}
      <ScanBar lang={lang} />
    </>
  );
}
