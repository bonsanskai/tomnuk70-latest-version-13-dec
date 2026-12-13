import { Icon } from "@/components/Icon.tsx";
import { messages, otherLang, type Lang } from "@/lib/i18n/index.ts";
import type { Verdict } from "@/lib/trust/verdict.ts";

/** The one clear answer, in both languages. */
export const VerdictCard = ({ verdict, lang }: { verdict: Verdict; lang: Lang }) => (
  <section className={`verdict verdict-${verdict}`} aria-live="polite">
    <span className="verdict-icon"><Icon name={verdict} size={22} stroke={2.6} /></span>
    <h1>{messages(lang).verdict[verdict]}</h1>
    <p lang={otherLang(lang)}>{messages(otherLang(lang)).verdict[verdict]}</p>
  </section>
);
