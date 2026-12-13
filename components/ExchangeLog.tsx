import { OriginBadge } from "@/components/OriginBadge.tsx";
import type { ExchangeEntry } from "@/lib/camdx/client.ts";
import type { Messages } from "@/lib/i18n/index.ts";

/** The privacy receipt in plain words: which ministries were asked, why, and what was kept. */
export function WhatWeAsked({ entries, t }: { entries: ExchangeEntry[]; t: Messages }) {
  const ministries = (["MISTI", "MOC", "MEF"] as const).filter((m) => entries.some((e) => e.ministry === m));
  return (
    <>
      <h1>{t.asked.title}</h1>
      <p className="sub">{t.asked.intro} <strong>{t.asked.noPersonalData}</strong></p>
      {ministries.map((m) => (
        <section key={m} className="card asked">
          <h2>{t.ministry[m]} ({m})</h2>
          <p><strong>{t.asked.why}</strong> {t.asked.ministry[m].why}</p>
          <p className="soft"><strong>{t.asked.kept}</strong> {t.asked.ministry[m].kept}</p>
        </section>
      ))}
      <p className="fine centre">{t.asked.dropped} {entries[0] && <OriginBadge origin={entries[0].origin} />}</p>
      <ExchangeLog entries={entries} t={t} />
    </>
  );
}

/** Every single request, for judges and the curious: route, purpose and fields kept. */
export const ExchangeLog = ({ entries, t }: { entries: ExchangeEntry[]; t: Messages }) => (
  <details className="card log">
    <summary>{t.asked.log} ({entries.length})</summary>
    <ol>
      {entries.map((e, i) => (
        <li key={i}>
          <strong>{e.ministry}</strong> <code>{e.route}</code> · {e.records} {t.asked.records}
          <p>{t.asked.purpose}: {e.purposes.join("; ")}</p>
          <p className="soft">{t.asked.fields}: {e.fields.join(", ")}</p>
        </li>
      ))}
    </ol>
  </details>
);
