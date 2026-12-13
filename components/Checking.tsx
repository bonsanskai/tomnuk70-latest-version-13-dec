import type { Messages } from "@/lib/i18n/index.ts";

/** Shown while the ministries answer. */
export const Checking = ({ t }: { t: Messages }) => (
  <div role="status">
    <div className="checking"><span className="spinner" /><strong>{t.checking.title}</strong></div>
    <ul className="card rows">
      {(["MISTI", "MOC", "MEF"] as const).map((m) => (
        <li key={m} className="dot dot-warn checking-row">
          <span><strong>{t.ministry[m]}</strong><br />{t.checking.what[m]}</span>
          <span className="pill pill-unverified">{t.checking.status}</span>
        </li>
      ))}
    </ul>
    <div className="skeleton" aria-hidden><i /><i /><i /><i /></div>
  </div>
);
