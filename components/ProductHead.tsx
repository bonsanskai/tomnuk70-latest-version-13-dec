import { Icon } from "@/components/Icon.tsx";
import { OriginBadge } from "@/components/OriginBadge.tsx";
import type { Origin } from "@/lib/camdx/sources.ts";

/** What is being checked: name, code, batch, and whether the record is simulated. */
export const ProductHead = ({ name, code, batch, origin }: { name?: string; code: string; batch?: string; origin?: Origin }) => (
  <div className="product">
    <span className="product-icon"><Icon name="pack" size={23} stroke={2} /></span>
    <div>
      <strong>{name ?? code}</strong>
      <p><code>{[name && code, batch].filter(Boolean).join(" · ")}</code> {origin && <OriginBadge origin={origin} />}</p>
    </div>
  </div>
);
