"use client";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import type { ReactNode } from "react";
import { Icon } from "@/components/Icon.tsx";
import { messages, otherLang, type Lang } from "@/lib/i18n/index.ts";
import { checkPath } from "@/lib/scan.ts";

const TABS = [
  { name: "home", href: "/" },
  { name: "shop", href: "/shop" },
  { name: "report", href: "/report" },
  { name: "privacy", href: "/privacy" },
] as const;
const NO_BACK = ["/", "/shop", "/privacy"];
const PART_OF_HOME = ["/check", "/invalid-qr"];

/** The header and bottom nav around every screen. */
export function AppShell({ lang, children }: { lang: Lang; children: ReactNode }) {
  const t = messages(lang);
  const pathname = usePathname();
  const params = useSearchParams();

  // Back from a report or an evidence screen returns to that product's answer; from anywhere else, home.
  const product = params.get("product");
  const cameFromAnswer = product && (pathname === "/report" || params.has("view"));
  const backHref = cameFromAnswer ? checkPath({ product, batch: params.get("batch") || undefined }) : "/";
  const activeTab = PART_OF_HOME.includes(pathname) ? "/" : pathname;

  return (
    <>
      <header className="top">
        {!NO_BACK.includes(pathname) && <Link href={backHref} className="back" aria-label={t.back}>←</Link>}
        <Link href="/" className="logo" lang="km">ទំនុក<span>70</span></Link>
        <a href={`/lang?to=${otherLang(lang)}`} className="lang">{t.switchLang}</a>
      </header>
      <main>{children}</main>
      <nav className="tabs">
        {TABS.map(({ name, href }) => (
          <Link key={name} href={href} aria-current={href === activeTab ? "page" : undefined}>
            <Icon name={name} size={23} />{t.nav[name]}
          </Link>
        ))}
      </nav>
    </>
  );
}
