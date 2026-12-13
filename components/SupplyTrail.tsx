import { OriginBadge } from "@/components/OriginBadge.tsx";
import type { Origin } from "@/lib/camdx/sources.ts";
import type { Product } from "@/lib/camdx/types.ts";
import type { Messages } from "@/lib/i18n/index.ts";
import { hopStatus, trailSteps, type Hop } from "@/lib/provenance.ts";

const MARK = { verified: "✓", unverified: "?", rejected: "✕" } as const;

/** "Where it came from": maker to shop, with the trade papers between them. */
export function SupplyTrail({ trail, product, origin, t }: { trail: Hop[]; product: Product; origin?: Origin; t: Messages }) {
  const { source, record } = t.answer;
  let partyNo = 0;
  return (
    <>
      <h1>{t.trail.title}</h1>
      <p className="sub">{product.product_name}</p>
      {trail.length === 0 ? <p className="card note">{t.trail.empty}</p> : (
        <ol className="trail">
          {trailSteps(trail, product).map((step, i) => {
            if (step.kind === "party") {
              return (
                <li key={i} data-mark={++partyNo}>
                  <span className="label">{t.trail.party[step.role]}</span>
                  <strong>{step.name}</strong>
                  <p className="source">{source}: MOC · {record} <code>{step.id}</code></p>
                </li>
              );
            }
            const { document: doc, buyerRole } = step;
            const status = hopStatus([doc]);
            return (
              <li key={i} data-mark={MARK[status]} className={`trail-${status}`}>
                <span className="label">{doc.document_type === "INVOICE" ? t.trail.soldTo[buyerRole] : t.trail.event[doc.document_type]}</span>
                <strong>{t.trail.document[doc.document_type]}, {t.date(doc.issued_on)}</strong>
                <span className={`pill pill-${status}`}>{t.trail.status[status]}</span>
                <p className="source">{source}: MEF · {record} <code>{doc.id}</code></p>
              </li>
            );
          })}
        </ol>
      )}
      <p className="card note">{t.trail.noteBefore} <strong className="danger">{t.trail.noteStrong}</strong></p>
      <p className="fine">{t.trail.noPrices} {origin && <OriginBadge origin={origin} />}</p>
    </>
  );
}
