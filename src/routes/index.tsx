import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { Packages } from "@/components/Packages";
import { Faq } from "@/components/Faq";
import heroImg from "@/assets/hero.jpg";
import aboutImg from "@/assets/about.jpg";
import work1 from "@/assets/work-1.jpg";
import work2 from "@/assets/work-2.jpg";
import work3 from "@/assets/work-3.jpg";
import work4 from "@/assets/work-4.jpg";
import btsImg from "@/assets/bts.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CINEMXPRO — Cinematic Production Studio" },
      {
        name: "description",
        content:
          "CINEMXPRO is a premium production studio crafting commercials, brand films, product shoots, podcasts and digital campaigns.",
      },
      { property: "og:title", content: "CINEMXPRO — Cinematic Production Studio" },
      {
        property: "og:description",
        content: "We don't just produce videos. We create visual experiences.",
      },
      { property: "og:image", content: heroImg },
      { property: "og:url", content: "https://cinemxpro.com" },
      { name: "twitter:title", content: "CINEMXPRO — Cinematic Production Studio" },
      {
        name: "twitter:description",
        content: "We don't just produce videos. We create visual experiences.",
      },
      { name: "twitter:image", content: heroImg },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="bg-background text-foreground overflow-x-hidden">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Work />
        <Why />
        <PackagesSection />
        <Bts />
        <Testimonials />
        <FaqSection />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

/* ─────────────── HERO ─────────────── */
function Hero() {
  return (
    <section id="home" className="relative min-h-[100svh] w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Cinema camera on dolly track"
          className="h-full w-full object-cover animate-kenburns"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background" />
        <div className="absolute inset-0 vignette" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1600px] px-6 md:px-10 min-h-[100svh] flex flex-col justify-end pb-16 md:pb-24 pt-32">
        <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.32em] text-muted-foreground animate-fade-up">
          <span className="h-px w-10 bg-[color:var(--accent-red)]" />
          A Cinematic Production Studio
        </div>

        <h1
          className="font-display text-foreground mt-8 leading-[0.92] text-[clamp(2.75rem,9vw,9.5rem)] animate-reveal"
          style={{ animationDelay: "120ms" }}
        >
          WE DON'T JUST <br className="hidden md:block" />
          PRODUCE VIDEOS. <br />
          <span className="text-muted-foreground">
            WE CREATE <span className="text-foreground">VISUAL</span>
          </span>
          <span className="text-[color:var(--accent-red)]"> EXPERIENCES.</span>
        </h1>

        <div className="mt-12 grid md:grid-cols-12 gap-10 items-end">
          <p
            className="md:col-span-5 text-muted-foreground text-pretty max-w-md text-base md:text-lg animate-fade-up"
            style={{ animationDelay: "320ms" }}
          >
            Premium content production, commercial filmmaking, brand storytelling,
            podcast production and digital campaigns — crafted with intent.
          </p>

          <div
            className="md:col-span-7 flex flex-wrap gap-x-10 gap-y-4 md:justify-end animate-fade-up"
            style={{ animationDelay: "480ms" }}
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-4 text-sm uppercase tracking-[0.24em] text-foreground"
            >
              <span className="relative">
                View Showreel
                <span className="absolute -bottom-2 left-0 h-px w-full bg-foreground group-hover:bg-[color:var(--accent-red)] transition-colors" />
              </span>
              <span className="h-9 w-9 rounded-full border border-foreground/60 grid place-items-center group-hover:border-[color:var(--accent-red)] group-hover:text-[color:var(--accent-red)] transition-colors">
                ▶
              </span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-3 text-sm uppercase tracking-[0.24em] text-foreground/80 hover:text-foreground transition-colors"
            >
              Start a Project →
            </a>
          </div>
        </div>
      </div>

      {/* Bottom rail */}
      <div className="absolute z-10 bottom-0 left-0 right-0 border-t border-border bg-background/60 backdrop-blur-sm">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10 py-4 flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          <span>Est. 2024 · Worldwide</span>
          <span className="hidden md:inline">Reel 02 / Vol. I</span>
          <span className="text-foreground/80">Scroll ↓</span>
        </div>
      </div>
    </section>
  );
}

/* ─────────────── MARQUEE ─────────────── */
function Marquee() {
  const items = [
    "Commercials",
    "Brand Films",
    "Product Launches",
    "Documentary",
    "Podcasts",
    "Editorial",
    "Campaigns",
    "Live Production",
  ];
  const row = [...items, ...items];
  return (
    <section className="border-y border-border bg-[color:var(--surface)] overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap py-6">
        {row.map((t, i) => (
          <div key={i} className="flex items-center gap-12 px-8 font-display text-2xl md:text-3xl text-foreground/80">
            {t}
            <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--accent-red)]" />
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─────────────── ABOUT ─────────────── */
function About() {
  return (
    <section id="about" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 grid md:grid-cols-12 gap-12">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-32">
            <SectionLabel index="01" label="The Studio" />
            <div className="mt-8 relative aspect-[3/4] overflow-hidden">
              <img
                src={aboutImg}
                alt="Director reviewing a monitor on set"
                loading="lazy"
                className="h-full w-full object-cover grayscale-[0.2]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            </div>
          </div>
        </div>

        <div className="md:col-span-7 md:pt-10">
          <h2 className="font-display text-foreground leading-[0.95] text-[clamp(2.25rem,6vw,5.5rem)] text-balance">
            EVERY FRAME <br />
            SHOULD MEAN <br />
            <span className="text-[color:var(--accent-red)]">SOMETHING.</span>
          </h2>
          <p className="mt-10 max-w-xl text-lg text-muted-foreground text-pretty">
            CINEMXPRO is a creative partner for brands that take their image seriously.
            We design moving pictures with the discipline of cinema and the rhythm of the
            internet — work that earns attention instead of buying it.
          </p>
          <p className="mt-6 max-w-xl text-muted-foreground text-pretty">
            From the first treatment to the final master, our directors, cinematographers,
            editors and producers operate as one room. The result is a body of work that
            doesn't just look expensive — it feels considered.
          </p>

          <div className="mt-14 grid grid-cols-2 md:grid-cols-3 gap-8 border-t border-border pt-10">
            <Stat n="120+" label="Projects shipped" />
            <Stat n="40+" label="Brand partners" />
            <Stat n="9" label="Countries on call sheet" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <div className="font-display text-5xl md:text-6xl text-foreground">{n}</div>
      <div className="mt-2 text-[10px] uppercase tracking-[0.28em] text-muted-foreground">{label}</div>
    </div>
  );
}

/* ─────────────── SERVICES ─────────────── */
function Services() {
  const cats = [
    {
      head: "Content Production",
      items: ["Content Creation", "Social Media Video", "Brand Reels", "Digital Campaigns"],
    },
    {
      head: "Production Services",
      items: [
        "Product Photography",
        "Commercial Shoots",
        "Event Coverage",
        "Live Production",
        "Short-form Video",
      ],
    },
    {
      head: "Audio Visual Media",
      items: ["Podcast Production", "Interviews", "Talk Shows"],
    },
    {
      head: "Advertising & Film",
      items: ["Commercials", "Ad Films", "Brand Films", "Corporate Videos"],
    },
  ];

  return (
    <section id="services" className="relative py-28 md:py-40 bg-[color:var(--surface)]">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="grid md:grid-cols-12 gap-10 items-end">
          <div className="md:col-span-7">
            <SectionLabel index="02" label="Capabilities" />
            <h2 className="mt-6 font-display leading-[0.95] text-[clamp(2.25rem,6vw,5.5rem)] text-balance">
              CRAFTED ACROSS <br /> EVERY <span className="text-[color:var(--accent-red)]">FORMAT.</span>
            </h2>
          </div>
          <div className="md:col-span-5 md:text-right text-muted-foreground max-w-md md:ml-auto">
            A full creative and production studio under one roof — built so a campaign
            can move from idea to delivery without ever leaving the team.
          </div>
        </div>

        <div className="mt-20 divide-y divide-border border-y border-border">
          {cats.map((c, i) => (
            <div
              key={c.head}
              className="grid md:grid-cols-12 gap-6 py-10 md:py-14 group hover:bg-background transition-colors"
            >
              <div className="md:col-span-1 text-[10px] uppercase tracking-[0.3em] text-muted-foreground tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="md:col-span-5 font-display text-3xl md:text-5xl text-foreground group-hover:text-[color:var(--accent-red)] transition-colors">
                {c.head}
              </h3>
              <div className="md:col-span-6 flex flex-wrap gap-x-8 gap-y-3 text-muted-foreground md:text-foreground/80">
                {c.items.map((it) => (
                  <span key={it} className="text-base">
                    — {it}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────── WORK ─────────────── */
function Work() {
  const projects = [
    {
      img: work2,
      title: "Maison Noir — F/W Campaign",
      cat: "Brand Film",
      desc: "A 60-second editorial film built around silence and silhouette for a luxury fashion launch.",
      deliver: "Brand film · 6× cutdowns · Stills",
      outcome: "+212% campaign engagement",
      span: "md:col-span-7 md:row-span-2",
      ratio: "aspect-[16/11] md:aspect-auto md:h-full",
    },
    {
      img: work1,
      title: "Liarvé Eau de Parfum",
      cat: "Product Film",
      desc: "Studio film and stills directed for a debut fragrance — light, glass and absolute black.",
      deliver: "Hero film · 12 stills · Social cuts",
      outcome: "Sold out at launch",
      span: "md:col-span-5",
      ratio: "aspect-[4/5]",
    },
    {
      img: work3,
      title: "The Long Take — Podcast",
      cat: "Podcast",
      desc: "A cinematic conversation series produced end-to-end, from set design to distribution.",
      deliver: "12 episodes · 96 short cuts",
      outcome: "Top 50 culture podcast",
      span: "md:col-span-5",
      ratio: "aspect-[4/5]",
    },
    {
      img: work4,
      title: "Apex Motorworks",
      cat: "Commercial",
      desc: "A 90-second commercial spot for the launch of a halo vehicle. Broadcast and digital.",
      deliver: "TVC · Digital · OOH stills",
      outcome: "Aired across 14 markets",
      span: "md:col-span-7",
      ratio: "aspect-[16/11]",
    },
  ];

  return (
    <section id="work" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel index="03" label="Selected Work" />
            <h2 className="mt-6 font-display leading-[0.95] text-[clamp(2.25rem,6vw,5.5rem)] text-balance">
              CASE STUDIES, <br /> NOT CONTENT.
            </h2>
          </div>
          <div className="flex gap-3 flex-wrap">
            {["Commercials", "Brand Films", "Product", "Events", "Podcasts", "Social"].map(
              (t) => (
                <span
                  key={t}
                  className="text-[10px] uppercase tracking-[0.24em] border border-border px-3 py-2 text-muted-foreground"
                >
                  {t}
                </span>
              ),
            )}
          </div>
        </div>

        <div className="mt-16 grid md:grid-cols-12 gap-6 md:gap-8 md:auto-rows-fr">
          {projects.map((p, i) => (
            <article
              key={p.title}
              className={`group relative overflow-hidden bg-[color:var(--surface)] border border-border ${p.span}`}
            >
              <div className={`relative overflow-hidden ${p.ratio}`}>
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-90" />
                <div className="absolute top-5 left-5 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  / {String(i + 1).padStart(2, "0")} · {p.cat}
                </div>
              </div>
              <div className="p-6 md:p-8">
                <h3 className="font-display text-2xl md:text-3xl text-foreground">{p.title}</h3>
                <p className="mt-3 text-muted-foreground text-pretty max-w-md">{p.desc}</p>
                <div className="mt-6 grid grid-cols-2 gap-6 border-t border-border pt-5">
                  <Meta label="Deliverables" value={p.deliver} />
                  <Meta label="Outcome" value={p.outcome} accent />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Meta({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div>
      <div className="text-[9px] uppercase tracking-[0.3em] text-muted-foreground">{label}</div>
      <div className={`mt-2 text-sm ${accent ? "text-[color:var(--accent-red)]" : "text-foreground/90"}`}>
        {value}
      </div>
    </div>
  );
}

/* ─────────────── WHY ─────────────── */
function Why() {
  const points = [
    { t: "Story Before Production", d: "Every project begins with a clear narrative." },
    { t: "Commercial-Level Quality", d: "Professional equipment, lighting, audio and post." },
    { t: "Fast Turnaround", d: "Efficient workflows without sacrificing quality." },
    { t: "Creative Direction", d: "Ideas that elevate brands beyond content." },
    { t: "Social-First Thinking", d: "Built for modern audiences and platforms." },
    { t: "End-To-End Execution", d: "From concept to final delivery." },
  ];
  return (
    <section className="relative py-28 md:py-40 bg-[color:var(--surface)] border-y border-border">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <SectionLabel index="04" label="Why CINEMXPRO" />
        <h2 className="mt-6 font-display leading-[0.95] text-[clamp(2.25rem,6vw,5.5rem)] text-balance max-w-4xl">
          SIX REASONS WORK <br /> WITH US <span className="text-[color:var(--accent-red)]">LANDS.</span>
        </h2>

        <div className="mt-16 grid md:grid-cols-2 gap-x-16 gap-y-2 border-t border-border">
          {points.map((p, i) => (
            <div key={p.t} className="group grid grid-cols-12 gap-6 py-8 border-b border-border">
              <div className="col-span-2 md:col-span-1 font-display text-3xl md:text-4xl text-[color:var(--accent-red)]/80 group-hover:text-[color:var(--accent-red)] transition-colors">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="col-span-10 md:col-span-11">
                <h3 className="font-display text-2xl md:text-3xl text-foreground">{p.t}</h3>
                <p className="mt-2 text-muted-foreground text-pretty max-w-md">{p.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────── PACKAGES ─────────────── */
function PackagesSection() {
  return (
    <section id="packages" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="grid md:grid-cols-12 gap-10 items-end">
          <div className="md:col-span-7">
            <SectionLabel index="05" label="Packages" />
            <h2 className="mt-6 font-display leading-[0.95] text-[clamp(2.25rem,6vw,5.5rem)] text-balance">
              SCOPED LIKE A <br /> <span className="text-[color:var(--accent-red)]">PROPOSAL.</span>
            </h2>
          </div>
          <p className="md:col-span-5 text-muted-foreground max-w-md md:ml-auto md:text-right">
            Five starting points for the conversation. Every engagement is tailored — these
            are how most of our partners begin.
          </p>
        </div>
        <Packages />
      </div>
    </section>
  );
}

/* ─────────────── BTS ─────────────── */
function Bts() {
  return (
    <section className="relative h-[80vh] md:h-screen overflow-hidden">
      <img
        src={btsImg}
        alt="Behind the scenes — film crew on set"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background" />
      <div className="absolute inset-0 mx-auto max-w-[1600px] px-6 md:px-10 flex flex-col justify-end pb-16 md:pb-24">
        <SectionLabel index="06" label="Behind the Scenes" />
        <h2 className="mt-6 font-display leading-[0.95] text-[clamp(2.5rem,8vw,7rem)]">
          THE ROOM <br /> WHERE WORK <br />
          <span className="text-[color:var(--accent-red)]">GETS MADE.</span>
        </h2>
      </div>
    </section>
  );
}

/* ─────────────── TESTIMONIALS ─────────────── */
function Testimonials() {
  const quotes = [
    {
      q: "They didn't just shoot our launch. They directed how the world would see it.",
      n: "Helena Marchetti",
      r: "Creative Director · Maison Noir",
    },
    {
      q: "The most considered production team we've worked with. Every frame earned its place.",
      n: "Daniel Cho",
      r: "Head of Brand · Apex Motorworks",
    },
  ];
  return (
    <section className="relative py-28 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <SectionLabel index="07" label="Clients on the work" />
        <div className="mt-16 grid md:grid-cols-2 gap-16 md:gap-24">
          {quotes.map((q) => (
            <figure key={q.n} className="border-t border-border pt-10">
              <span className="font-display text-7xl text-[color:var(--accent-red)] leading-none">"</span>
              <blockquote className="mt-4 font-display text-3xl md:text-4xl text-foreground leading-[1.05] text-balance">
                {q.q}
              </blockquote>
              <figcaption className="mt-10 flex items-center gap-4 text-sm">
                <span className="h-px w-10 bg-[color:var(--accent-red)]" />
                <div>
                  <div className="text-foreground">{q.n}</div>
                  <div className="text-muted-foreground text-xs uppercase tracking-[0.2em] mt-1">
                    {q.r}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────── FAQ ─────────────── */
function FaqSection() {
  return (
    <section className="relative py-28 md:py-40 bg-[color:var(--surface)] border-y border-border">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <SectionLabel index="08" label="FAQ" />
            <h2 className="mt-6 font-display leading-[0.95] text-[clamp(2.25rem,5vw,4rem)]">
              QUESTIONS, <br /> ANSWERED.
            </h2>
          </div>
          <div className="md:col-span-8">
            <Faq />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────── CONTACT ─────────────── */
function Contact() {
  return (
    <section id="contact" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <SectionLabel index="09" label="Get in touch" />
        <h2 className="mt-8 font-display leading-[0.92] text-[clamp(2.5rem,9vw,9rem)] text-balance">
          LET'S CREATE <br /> SOMETHING <br />
          <span className="text-[color:var(--accent-red)]">WORTH WATCHING.</span>
        </h2>
        <p className="mt-8 max-w-xl text-muted-foreground text-lg text-pretty">
          Tell us about your project — timeline, budget, the idea you can't shake. We'll
          come back within one working day.
        </p>

        <div className="mt-16 grid md:grid-cols-12 gap-12">
          <form
            onSubmit={(e) => e.preventDefault()}
            className="md:col-span-7 space-y-8"
          >
            <Field label="Name" type="text" />
            <Field label="Email" type="email" />
            <Field label="Company" type="text" />
            <Field label="Project type" type="text" placeholder="Commercial, brand film, podcast…" />
            <div>
              <label className="block text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-3">
                Tell us about it
              </label>
              <textarea
                rows={5}
                className="w-full bg-transparent border-b border-border focus:border-[color:var(--accent-red)] outline-none py-3 text-foreground resize-none"
              />
            </div>
            <button
              type="submit"
              className="group inline-flex items-center gap-4 text-sm uppercase tracking-[0.24em] border-b border-[color:var(--accent-red)] pb-2 hover:text-[color:var(--accent-red)] transition-colors"
            >
              Send the brief
              <span className="h-px w-10 bg-[color:var(--accent-red)] transition-all group-hover:w-16" />
            </button>
          </form>

          <aside className="md:col-span-5 md:border-l md:border-border md:pl-12 space-y-10">
            <Contactline label="Email" value="hello@cinemxpro.com" href="mailto:hello@cinemxpro.com" />
            <Contactline label="WhatsApp" value="+1 (555) 014-2080" href="https://wa.me/15550142080" />
            <Contactline label="Instagram" value="@cinemxpro" href="https://instagram.com/cinemxpro" />
            <Contactline label="Studio" value="Los Angeles · Dubai · Remote worldwide" />
          </aside>
        </div>
      </div>
    </section>
  );
}

function Field({ label, type, placeholder }: { label: string; type: string; placeholder?: string }) {
  return (
    <div>
      <label className="block text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-3">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full bg-transparent border-b border-border focus:border-[color:var(--accent-red)] outline-none py-3 text-foreground placeholder:text-muted-foreground/50"
      />
    </div>
  );
}

function Contactline({ label, value, href }: { label: string; value: string; href?: string }) {
  const inner = (
    <>
      <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{label}</div>
      <div className="mt-2 font-display text-2xl text-foreground">{value}</div>
    </>
  );
  return href ? (
    <a href={href} className="block group hover:text-[color:var(--accent-red)] transition-colors">
      {inner}
    </a>
  ) : (
    <div>{inner}</div>
  );
}

/* ─────────────── FOOTER ─────────────── */
function Footer() {
  return (
    <footer className="border-t border-border bg-[color:var(--surface)]">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 py-16">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-6">
            <div className="font-display text-5xl md:text-7xl tracking-[0.08em]">
              CINEM<span className="text-[color:var(--accent-red)]">X</span>PRO
            </div>
            <p className="mt-6 max-w-md text-muted-foreground text-pretty">
              A cinematic production studio for brands that take their image seriously.
            </p>
          </div>
          <div className="md:col-span-2">
            <FooterCol head="Studio" links={["About", "Services", "Work"]} />
          </div>
          <div className="md:col-span-2">
            <FooterCol head="Engage" links={["Packages", "Contact", "FAQ"]} />
          </div>
          <div className="md:col-span-2">
            <FooterCol head="Social" links={["Instagram", "Vimeo", "YouTube"]} />
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-border flex flex-wrap items-center justify-between gap-4 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          <span>© {new Date().getFullYear()} CINEMXPRO · All rights reserved</span>
          <span>Cinematic production · Worldwide</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ head, links }: { head: string; links: string[] }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-5">
        {head}
      </div>
      <ul className="space-y-3">
        {links.map((l) => (
          <li key={l}>
            <a href="#" className="text-foreground/90 hover:text-[color:var(--accent-red)] transition-colors">
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ─────────────── SHARED ─────────────── */
function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
      <span className="font-display text-[color:var(--accent-red)] text-base tracking-normal">{index}</span>
      <span className="h-px w-10 bg-[color:var(--accent-red)]" />
      {label}
    </div>
  );
}
