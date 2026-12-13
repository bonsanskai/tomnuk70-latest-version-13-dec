import { CheckForm } from "@/components/CheckForm.tsx";
import { Scanner } from "@/components/Scanner.tsx";
import { messages } from "@/lib/i18n/index.ts";
import { currentLang } from "@/lib/i18n/server.ts";

type Search = Promise<{ mode?: string }>;

/** /scan opens the camera; /scan?mode=type opens the form. */
export default async function ScanPage({ searchParams }: { searchParams: Search }) {
  const [{ mode }, lang] = await Promise.all([searchParams, currentLang()]);
  return <Scanner lang={lang} typing={mode === "type"}><CheckForm t={messages(lang)} /></Scanner>;
}
