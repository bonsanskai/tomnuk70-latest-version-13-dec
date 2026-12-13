import { ScanBar } from "@/components/ScanBar.tsx";
import { COLLECTIONS } from "@/lib/camdx/collections.ts";
import { messages } from "@/lib/i18n/index.ts";
import { currentLang } from "@/lib/i18n/server.ts";

export default async function PrivacyPage() {
  const lang = await currentLang();
  const t = messages(lang).privacy;
  return (
    <>
      <h1>{t.title}</h1>
      <p className="sub">{t.intro}</p>
      <ul className="card promises">{t.promises.map((p) => <li key={p} className="dot dot-ok">{p}</li>)}</ul>
      <h2 className="label-heading">{t.sourcesTitle}</h2>
      <dl className="card">
        {(["MISTI", "MOC", "MEF"] as const).map((m) => <div key={m}><dt>{m}</dt><dd>{t.sources[m]}</dd></div>)}
      </dl>
      <h2 className="label-heading">{t.reportTitle}</h2>
      <p className="sub">{t.reportText}</p>
      {/* Rendered from the catalogue the client enforces, so the policy cannot drift from the code. */}
      <details className="card log">
        <summary>{t.fieldsTitle}</summary>
        <ol>
          {Object.values(COLLECTIONS).map((c) => (
            <li key={c.path}><strong>{c.ministry}</strong> <code>{c.path}</code><p className="soft">{c.fields.join(", ")}</p></li>
          ))}
        </ol>
      </details>
      <ScanBar lang={lang} />
    </>
  );
}
