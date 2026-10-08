import { useId, useState, type ReactNode } from "react";

interface AccordionItemData {
  title: string;
  content: ReactNode;
}

export default function Accordion({ items, defaultOpen = -1 }: { items: AccordionItemData[]; defaultOpen?: number }) {
  const uid = useId();
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="divide-y divide-white/[0.07] rounded-lg border border-white/[0.07] bg-bg-2">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.title}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${uid}-panel-${i}`}
                id={`${uid}-btn-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-semibold text-ink transition-colors duration-fast hover:bg-white/[0.03]"
              >
                {item.title}
                <span aria-hidden="true" className={`text-accent transition-transform duration-base ${isOpen ? "rotate-45" : ""}`}>＋</span>
              </button>
            </h3>
            <div
              id={`${uid}-panel-${i}`}
              role="region"
              aria-labelledby={`${uid}-btn-${i}`}
              hidden={!isOpen}
              className="px-5 pb-5 text-sm leading-relaxed text-muted"
            >
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}
