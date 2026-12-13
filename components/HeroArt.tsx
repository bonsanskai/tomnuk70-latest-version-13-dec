/** Home illustration from the user-flow canvas: two packs, one with a QR code, and a green tick. */
export const HeroArt = () => (
  <svg className="hero" viewBox="0 0 268 118" aria-hidden>
    <rect width="268" height="118" fill="var(--sand)" />
    <path d="M0 84Q100 40 268 78V118H0Z" fill="var(--amber-light)" />
    <path d="M0 104Q120 74 268 98V118H0Z" fill="var(--caution)" />
    <ellipse cx="134" cy="104" rx="84" ry="7" fill="var(--navy)" opacity=".1" />
    <g fill="var(--paper)" stroke="#c79a56"><rect x="66" y="40" width="50" height="62" rx="9" /><path d="M134 16h58l-6 88h-46Z" /></g>
    <rect x="78" y="22" width="26" height="20" rx="6" fill="#b77a29" />
    <rect x="150" y="36" width="26" height="26" rx="2" fill="#fff" stroke="var(--navy)" />
    <path fill="var(--navy)" d="M152 38h7v7h-7zM167 38h7v7h-7zM152 53h7v7h-7zM162 47h3v3h-3zM167 53h3v3h-3zM171 57h3v3h-3zM162 56h3v4h-3z" />
    <rect x="143" y="88" width="40" height="9" rx="3" fill="var(--caution)" />
    <circle cx="214" cy="34" r="17" fill="var(--verified)" />
    <path d="M206 34.5l5.5 5.5 9-10" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
