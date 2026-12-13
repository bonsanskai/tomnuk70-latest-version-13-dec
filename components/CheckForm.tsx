import type { Messages } from "@/lib/i18n/index.ts";

/** Plain GET form: the result is a shareable URL, which is also what a printed QR code encodes. */
export const CheckForm = ({ t }: { t: Messages }) => (
  <form action="/check" className="form">
    <h1>{t.scan.typeTitle}</h1>
    <p className="sub">{t.scan.typeIntro}</p>
    <label>{t.scan.product}<input name="product" required placeholder="PROD-0002" autoCapitalize="characters" autoComplete="off" /></label>
    <label>
      <span>{t.scan.batch} <small>{t.scan.batchHint}</small></span>
      <input name="batch" placeholder="BATCH-0003" autoCapitalize="characters" autoComplete="off" />
    </label>
    <button type="submit" className="button button-navy">{t.scan.submit}</button>
    <p className="card note"><strong>{t.scan.tabUpload}</strong> {t.scan.uploadNote}</p>
  </form>
);
