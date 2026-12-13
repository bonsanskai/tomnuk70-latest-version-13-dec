import { ReportForm } from "@/components/ReportForm.tsx";
import { openExchange } from "@/lib/camdx/config.ts";
import { findProduct } from "@/lib/check.ts";
import { currentLang } from "@/lib/i18n/server.ts";

type Search = Promise<{ product?: string; batch?: string }>;

/** The name is a nicety: without it the form still works with the code alone. */
async function productName(code: string): Promise<string | undefined> {
  if (!code) return undefined;
  try {
    return (await findProduct(openExchange(), code))?.product_name;
  } catch (error) {
    console.error("Report: product name lookup failed.", error);
    return undefined;
  }
}

export default async function ReportPage({ searchParams }: { searchParams: Search }) {
  const { product = "", batch = "" } = await searchParams;
  const [lang, name] = await Promise.all([currentLang(), productName(product)]);
  return <ReportForm lang={lang} product={product} batch={batch} name={name} />;
}
