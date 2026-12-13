import { HeroArt } from "@/components/HeroArt.tsx";
import { Icon } from "@/components/Icon.tsx";
import { OriginBadge } from "@/components/OriginBadge.tsx";
import { ScanBar } from "@/components/ScanBar.tsx";
import { DATA_ORIGIN } from "@/lib/camdx/config.ts";
import { messages, otherLang } from "@/lib/i18n/index.ts";
import { currentLang } from "@/lib/i18n/server.ts";

const STEP_ICONS = ["scan", "ministry", "answer"] as const;

export default async function Home() {
  const lang = await currentLang();
  const t = messages(lang).home;
  return (
    <>
      <p className="kicker">{t.kicker}</p>
      <h1 className="headline">{t.title[0]}<br />{t.title[1]}</h1>
      <p className="sub">{t.intro}</p>
      <p className="sub" lang={otherLang(lang)}>{messages(otherLang(lang)).home.tagline}</p>
      <HeroArt />
      <p className="sources">{t.sourceBefore}<br /><strong>MISTI · MOC · MEF</strong>, {t.sourceAfter}</p>

      <h2>{t.howTitle}</h2>
      {t.how.map((step, i) => (
        <section key={step.title} className="card step">
          <span className="step-icon"><Icon name={STEP_ICONS[i]} size={23} stroke={2} /></span>
          <div>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
            {STEP_ICONS[i] === "answer" && (
              <div className="answers">
                {(["verified", "caution", "avoid"] as const).map((v) => <span key={v} className={`verdict-${v}`}>{t.shortVerdict[v]}</span>)}
              </div>
            )}
          </div>
        </section>
      ))}

      <h2>{t.faqTitle}</h2>
      {t.faq.map(({ q, a }) => (
        <details key={q} className="card faq" open>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
      <p className="fine centre">{t.demoBefore} <OriginBadge origin={DATA_ORIGIN} /> {t.demoAfter}</p>
      <ScanBar lang={lang} />
    </>
  );
}
