"use client";
import { useActionState } from "react";
import { submitReport } from "@/app/report/actions.ts";
import { Icon } from "@/components/Icon.tsx";
import { ScanBar } from "@/components/ScanBar.tsx";
import { messages, type Lang } from "@/lib/i18n/index.ts";
import { REPORT_REASONS } from "@/lib/report.ts";

/** `name` is set when the product is on record; then its code is shown, not typed. */
export function ReportForm({ lang, product, batch, name }: { lang: Lang; product: string; batch: string; name?: string }) {
  const [state, action, pending] = useActionState(submitReport, null);
  const t = messages(lang);
  const text = t.report;
  const outcome = state?.outcome;
  const f = state?.fields ?? { product, batch, reason: "", shop: "", phone: "", consent: false };

  if (outcome?.ok) {
    const { notice, consent, payload } = outcome.receipt;
    const rows = [
      [text.product, name ?? notice.product_ref],
      [text.sentProblem, text.reasons[notice.reason]],
      [text.sentTo, text.sentToValue],
      [text.sentPhone, consent ? text.phoneShared : text.phoneNotShared],
    ];
    return (
      <>
        <div className="sent">
          <span className="sent-icon"><Icon name="verified" size={39} stroke={2.6} /></span>
          <h1>{text.sentTitle}</h1>
          <span className="badge badge-simulated">{t.simulated}</span>
          <p className="sub">{text.sentNote}</p>
        </div>
        <dl className="card sent-rows">
          {rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
        <details className="card log">
          <summary>{text.payload}</summary>
          <pre>{JSON.stringify(payload, null, 2)}</pre>
        </details>
        <ScanBar lang={lang} />
      </>
    );
  }

  return (
    <form action={action} className="form" key={JSON.stringify(f)}>
      <h1>{text.title}</h1>
      <p className="sub">{text.intro}</p>
      {name && <input type="hidden" name="product" value={f.product} />}
      <label>
        {text.product}
        {name
          ? <output className="field">{[name, f.product, f.batch].filter(Boolean).join(" · ")}</output>
          : <input name="product" defaultValue={f.product} required placeholder="PROD-0003" autoCapitalize="characters" />}
      </label>
      <input type="hidden" name="batch" value={f.batch} />
      <label>{text.shop}<input name="shop" defaultValue={f.shop} required placeholder={text.shopHint} /></label>
      <fieldset>
        <legend>{text.reason}</legend>
        <div className="chips">
          {REPORT_REASONS.map((r) => (
            <label key={r}><input type="radio" name="reason" value={r} defaultChecked={f.reason === r} required className="sr-only" />{text.reasons[r]}</label>
          ))}
        </div>
      </fieldset>
      <label>{text.phone}<input name="phone" defaultValue={f.phone} inputMode="tel" placeholder={text.phoneHint} /></label>
      <label className="consent">
        <input type="checkbox" name="consent" defaultChecked={f.consent} />
        <span>{text.consent}<small>{text.consentNote}</small></span>
      </label>
      {outcome && !outcome.ok && <p className="danger" role="alert">{text.errors[outcome.error]}</p>}
      <button type="submit" className="button button-rust" disabled={pending}>{pending ? text.sending : text.send}</button>
    </form>
  );
}
