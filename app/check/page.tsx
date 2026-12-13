import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Checking } from "@/components/Checking.tsx";
import { WhatWeAsked } from "@/components/ExchangeLog.tsx";
import { FindingList } from "@/components/FindingList.tsx";
import { Icon } from "@/components/Icon.tsx";
import { ProductHead } from "@/components/ProductHead.tsx";
import { ScanBar } from "@/components/ScanBar.tsx";
import { SupplyTrail } from "@/components/SupplyTrail.tsx";
import { VerdictCard } from "@/components/VerdictCard.tsx";
import { openExchange } from "@/lib/camdx/config.ts";
import { CamdxError } from "@/lib/camdx/sources.ts";
import { checkProduct } from "@/lib/check.ts";
import { messages, type Lang } from "@/lib/i18n/index.ts";
import { currentLang } from "@/lib/i18n/server.ts";
import { traceSupply } from "@/lib/provenance.ts";
import { checkPath } from "@/lib/scan.ts";
import { todayInCambodia } from "@/lib/today.ts";

type Search = Promise<{ product?: string; batch?: string; view?: string }>;

/** /check shows the answer; &view=trail and &view=asked show the evidence behind it. */
export default async function CheckPage({ searchParams }: { searchParams: Search }) {
  const [{ product = "", batch = "", view }, lang] = await Promise.all([searchParams, currentLang()]);
  if (!product.trim()) redirect("/scan?mode=type");
  return (
    <>
      <Suspense key={`${product} ${batch}`} fallback={<Checking t={messages(lang)} />}>
        <Answer code={product} batch={batch} view={view} lang={lang} />
      </Suspense>
      <ScanBar lang={lang} />
    </>
  );
}

async function Answer({ code, batch, view, lang }: { code: string; batch: string; view?: string; lang: Lang }) {
  const t = messages(lang);
  const exchange = openExchange();
  try {
    const { verdict, findings, evidence } = await checkProduct(exchange, { product: code, batch: batch || undefined }, todayInCambodia());
    const { product } = evidence;
    const trail = view && product ? await traceSupply(exchange, product) : [];
    const origin = exchange.log[0]?.origin;

    if (view === "trail" && product) return <SupplyTrail trail={trail} product={product} origin={origin} t={t} />;
    if (view === "asked") return <WhatWeAsked entries={exchange.log} t={t} />;

    const here = checkPath({ product: code, batch });
    const askForBatch = product && !evidence.batch?.record && verdict !== "avoid";
    return (
      <>
        <ProductHead name={product?.product_name} code={code} batch={batch || (product ? t.answer.noBatch : undefined)} origin={origin} />
        <VerdictCard verdict={verdict} lang={lang} />
        {/* A missing batch number is asked for in the form below, so it isn't listed as a reason too. */}
        <FindingList findings={findings.filter((f) => f.code !== "batch.not_given")} t={t} />
        {askForBatch && (
          <form action="/check" className="form">
            <input type="hidden" name="product" value={code} />
            <label htmlFor="batch">{t.answer.batch}</label>
            <div className="split split-batch">
              <input id="batch" name="batch" defaultValue={batch} required placeholder="BATCH-0003" autoCapitalize="characters" autoComplete="off" />
              <button type="submit" className="button button-navy">{t.answer.check}</button>
            </div>
          </form>
        )}
        <div className="split">
          {product && <Link href={`${here}&view=trail`} className="button">{t.answer.trail}</Link>}
          <Link href={`${here}&view=asked`} className="button">{t.answer.asked}</Link>
        </div>
        {verdict === "avoid" && (
          <Link href={`/report?${new URLSearchParams({ product: code, batch })}`} className="button button-rust">
            <Icon name="report" size={19} stroke={2} />{t.answer.report}
          </Link>
        )}
      </>
    );
  } catch (error) {
    if (!(error instanceof CamdxError)) throw error;
    console.error("Check failed:", error);
    return (
      <section className="card note">
        <h1>{t.answer.errorTitle}</h1>
        <p>{t.answer.errorText}</p>
        <p className="source">CamDX {error.status}{error.correlationId && <> · <code>{error.correlationId}</code></>}</p>
      </section>
    );
  }
}
