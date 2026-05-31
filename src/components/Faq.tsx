import { useState } from "react";

const faqs = [
  {
    q: "What kind of projects does CINEMXPRO take on?",
    a: "Commercials, brand films, product launches, podcasts, event coverage and ongoing social content. If it lives on a screen and needs to look considered, we're a fit.",
  },
  {
    q: "How does the production process work?",
    a: "Every engagement starts with a creative call. We then build a treatment, lock scope, produce, shoot and deliver — keeping you involved at every milestone.",
  },
  {
    q: "Can you handle the full creative direction?",
    a: "Yes. Many of our clients come to us with a brand and a goal, not a script. Our team writes, art-directs, casts, shoots and finishes end-to-end.",
  },
  {
    q: "Do you work with brands outside your region?",
    a: "Frequently. We travel with our core team and partner with trusted local crews wherever production calls for it.",
  },
  {
    q: "How long until I see first deliverables?",
    a: "Short-form content turns around in 7–10 business days. Commercials and brand films run 4–8 weeks depending on scope.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mt-14 border-t border-border">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className="border-b border-border">
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full flex items-start justify-between gap-8 py-7 md:py-9 text-left group"
            >
              <div className="flex gap-6 md:gap-10 items-baseline">
                <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground tabular-nums">
                  0{i + 1}
                </span>
                <span className="font-display text-2xl md:text-3xl text-foreground group-hover:text-[color:var(--accent-red)] transition-colors">
                  {f.q}
                </span>
              </div>
              <span
                className={`mt-3 h-px w-6 md:w-10 bg-foreground/70 transition-transform duration-500 ${
                  isOpen ? "rotate-0" : "rotate-90"
                }`}
              />
            </button>
            <div
              className={`grid transition-all duration-500 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100 pb-8" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="md:ml-16 max-w-2xl text-muted-foreground text-pretty">{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}