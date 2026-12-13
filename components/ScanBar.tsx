import Link from "next/link";
import { Icon } from "@/components/Icon.tsx";
import { messages, otherLang, type Lang } from "@/lib/i18n/index.ts";

/** The scan button that stays above the bottom nav. Put it last on a screen. */
export const ScanBar = ({ lang }: { lang: Lang }) => (
  <div className="scan-bar">
    <Link href="/scan" className="button button-navy">
      <Icon name="scan" size={19} stroke={2} />
      {messages(lang).scanCta}
      <small lang={otherLang(lang)}>{messages(otherLang(lang)).scanCta}</small>
    </Link>
  </div>
);
