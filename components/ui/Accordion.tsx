import { Plus } from "lucide-react";

export interface AccordionItemData {
  q: string;
  a: string;
}

/** Native <details>, so it opens before any script loads and needs none. */
export function Accordion({ items }: { items: AccordionItemData[] }) {
  return (
    <div className="border-t-2 border-navy">
      {items.map((item) => (
        <details key={item.q} className="group border-b border-navy/15">
          <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-semibold text-navy hover:text-teal-dark [&::-webkit-details-marker]:hidden">
            {item.q}
            <Plus
              className="h-5 w-5 shrink-0 transition-transform duration-200 group-open:rotate-45"
              aria-hidden="true"
            />
          </summary>
          <p className="max-w-[65ch] pb-6 text-body">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
