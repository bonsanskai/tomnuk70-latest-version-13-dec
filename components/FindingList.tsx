import type { Messages } from "@/lib/i18n/index.ts";
import { worstFirst, type Finding } from "@/lib/trust/verdict.ts";

/** One row per reason, most serious first, each naming the ministry record behind it. */
export const FindingList = ({ findings, t }: { findings: Finding[]; t: Messages }) => (
  <ul className="card rows">
    {worstFirst(findings).map((f, i) => (
      <li key={i} className={`dot dot-${f.severity}`}>
        {t.findings[f.code](f.params ?? {})}
        <p className="source">
          {t.answer.source}: {f.ministry}{f.recordId && <> · {t.answer.record} <code>{f.recordId}</code></>}
        </p>
      </li>
    ))}
  </ul>
);
