import { useState } from "react";

type Pkg = {
  id: string;
  label: string;
  price: string;
  tagline: string;
  deliverables: string[];
  crew: string;
  equipment: string[];
  turnaround: string;
  addons: string[];
};

const packages: Pkg[] = [
  {
    id: "event",
    label: "Event Production",
    price: "From $4,800",
    tagline: "Multi-camera coverage built for legacy and recap.",
    deliverables: [
      "1 cinematic recap film (90–180s)",
      "1 long-form coverage edit",
      "12 short-form vertical cuts",
      "Color graded master + social exports",
    ],
    crew: "4–6 person crew · Director, DP, 2nd Cam, Audio, Producer",
    equipment: ["2× Cinema bodies (FX6 / Komodo)", "Cine prime set", "Wireless audio package", "On-site monitoring"],
    turnaround: "10–14 business days",
    addons: ["Live streaming", "Drone coverage", "Same-day teaser", "Stills photographer"],
  },
  {
    id: "social",
    label: "Social Media Content",
    price: "From $3,200 / month",
    tagline: "A consistent monthly engine for the algorithm and the brand.",
    deliverables: [
      "12 short-form videos / month",
      "3 hero pieces (45–60s)",
      "Strategy, scripts and shot lists",
      "Captions, hooks and posting cadence",
    ],
    crew: "Producer, Director, Editor, Strategist",
    equipment: ["Mirrorless cinema rigs", "RGB lighting kit", "Gimbal + slider", "Mobile sound package"],
    turnaround: "Rolling weekly delivery",
    addons: ["Talent casting", "Paid media versioning", "Animation / motion graphics"],
  },
  {
    id: "product",
    label: "Product Shoots",
    price: "From $2,400",
    tagline: "Studio-grade product films and stills, lit with intent.",
    deliverables: [
      "1 hero product film (15–30s)",
      "6 social cutdowns",
      "12 high-resolution stills",
      "Retouching + color science",
    ],
    crew: "DP, Gaffer, Stylist, Retoucher",
    equipment: ["Macro probe lens", "Motion control slider", "Soft light + flag kit", "Tabletop studio"],
    turnaround: "7–10 business days",
    addons: ["3D / CGI compositing", "Liquid & smoke FX", "Lifestyle pairing"],
  },
  {
    id: "podcast",
    label: "Podcast Production",
    price: "From $1,800 / episode",
    tagline: "Cinematic studio look and broadcast-grade sound.",
    deliverables: [
      "Full-length episode (audio + video)",
      "8–12 short-form clips",
      "Audiogram and YouTube thumbnails",
      "Distribution-ready masters",
    ],
    crew: "Director, 3× Camera ops, Audio engineer",
    equipment: ["3-camera multicam", "Broadcast mics + mixer", "Cinema lighting build", "Studio or location"],
    turnaround: "5–7 business days",
    addons: ["Show branding", "Set design build", "Guest travel coordination"],
  },
  {
    id: "commercial",
    label: "Commercial Films",
    price: "From $12,000",
    tagline: "End-to-end commercials produced for broadcast and brand.",
    deliverables: [
      "1 hero commercial (30s–90s)",
      "Multiple cutdowns for paid + organic",
      "Treatment, casting and locations",
      "Sound design + original score",
    ],
    crew: "10–18 person crew across departments",
    equipment: ["ARRI / RED cinema package", "Master Prime lenses", "Grip + dolly / techno", "On-set DIT"],
    turnaround: "4–8 weeks",
    addons: ["VFX & compositing", "Celebrity talent", "International production"],
  },
];

export function Packages() {
  const [active, setActive] = useState(packages[0].id);
  const current = packages.find((p) => p.id === active)!;

  return (
    <div className="mt-16 md:mt-24 border border-border bg-[color:var(--surface)]">
      {/* Tabs */}
      <div className="flex flex-wrap border-b border-border">
        {packages.map((p) => {
          const isActive = p.id === active;
          return (
            <button
              key={p.id}
              onClick={() => setActive(p.id)}
              className={`relative flex-1 min-w-[160px] px-5 md:px-7 py-5 text-left text-[11px] uppercase tracking-[0.22em] transition-colors ${
                isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span className="block text-[10px] text-muted-foreground/70 mb-1">
                0{packages.indexOf(p) + 1}
              </span>
              {p.label}
              {isActive && (
                <span className="absolute left-0 bottom-0 h-px w-full bg-[color:var(--accent-red)]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Document body */}
      <div key={current.id} className="grid md:grid-cols-12 gap-y-12 p-8 md:p-14 animate-fade-up">
        <div className="md:col-span-5 md:pr-12 md:border-r border-border">
          <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            CINEMXPRO · Proposal
          </div>
          <h3 className="font-display text-5xl md:text-6xl mt-6 leading-[0.95]">
            {current.label}
          </h3>
          <p className="mt-6 text-muted-foreground text-pretty max-w-sm">{current.tagline}</p>
          <div className="mt-10 pt-8 border-t border-border">
            <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Investment</div>
            <div className="font-display text-4xl md:text-5xl mt-3 text-foreground">{current.price}</div>
            <div className="mt-2 text-xs text-muted-foreground">Scoped per project · all-inclusive</div>
          </div>
          <a
            href="#contact"
            className="mt-10 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] border-b border-[color:var(--accent-red)] pb-2 hover:text-[color:var(--accent-red)] transition-colors"
          >
            Request full quotation →
          </a>
        </div>

        <div className="md:col-span-7 md:pl-12 space-y-10">
          <Spec label="Deliverables">
            <ul className="space-y-3">
              {current.deliverables.map((d) => (
                <li key={d} className="flex gap-4 text-foreground/90">
                  <span className="text-[color:var(--accent-red)] mt-2 h-px w-4 bg-[color:var(--accent-red)] shrink-0" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </Spec>

          <div className="grid sm:grid-cols-2 gap-10">
            <Spec label="Crew">
              <p className="text-foreground/90 text-pretty">{current.crew}</p>
            </Spec>
            <Spec label="Turnaround">
              <p className="text-foreground/90">{current.turnaround}</p>
            </Spec>
          </div>

          <Spec label="Equipment included">
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2">
              {current.equipment.map((e) => (
                <div key={e} className="text-foreground/90 text-sm">— {e}</div>
              ))}
            </div>
          </Spec>

          <Spec label="Optional add-ons">
            <div className="flex flex-wrap gap-2">
              {current.addons.map((a) => (
                <span key={a} className="text-xs uppercase tracking-[0.18em] px-3 py-2 border border-border text-muted-foreground">
                  {a}
                </span>
              ))}
            </div>
          </Spec>
        </div>
      </div>
    </div>
  );
}

function Spec({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">
        {label}
      </div>
      {children}
    </div>
  );
}