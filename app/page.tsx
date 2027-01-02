"use client";

import { useEffect, useMemo, useState } from "react";
import { CountUp, HeroLine, Reveal, SectionLabel } from "@/components/ui";

const NAV = [
  { id: "services", label: "Services" },
  { id: "work", label: "Work" },
  { id: "cases", label: "Case entries" },
  { id: "writing", label: "Writing" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

const SERVICES = [
  {
    n: "01",
    title: "Flutter mobile apps",
    body: "Wallet, escrow, KYC, payments, statements and everyday product flows. Secure storage, clear states, careful errors.",
    stack: ["Flutter", "Dart", "Riverpod", "GetX", "Firebase"],
    proof: "Fintech wallet, 190+ commits",
    href: "#cases",
  },
  {
    n: "02",
    title: "Laravel backends",
    body: "APIs, admin systems, payment flows and audit trails for products that cannot afford quiet mistakes.",
    stack: ["Laravel", "PHP", "MySQL", "REST APIs", "Queues"],
    proof: "Payments platform, 351 tests",
    href: "#cases",
  },
  {
    n: "03",
    title: "Next.js and Supabase",
    body: "Fast websites and web apps with auth, database, storage, dashboards and tools people actually finish using.",
    stack: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind"],
    proof: "Finance Reality, live product",
    href: "https://financereality.vercel.app",
  },
  {
    n: "04",
    title: "Interactive 3D websites",
    body: "Product configurators and showcase sites where 3D helps a buying choice, with price or booking one tap away.",
    stack: ["Three.js", "WebGL", "React Three Fiber", "Next.js"],
    proof: "Shelf Studio, Floor Finder and Ember & Oak, live",
    href: "https://shelf-studio-3d.vercel.app",
  },
  {
    n: "05",
    title: "Backend systems and APIs",
    body: "Ledgers, signed webhooks, retries, replay, idempotency and dead letter handling. Boring where it must be.",
    stack: ["Python", "FastAPI", "SQLite", "Webhooks", "Testing"],
    proof: "Ledger API and Webhook engine, public",
    href: "https://github.com/gaffywakeel/webhook-delivery-engine",
  },
  {
    n: "06",
    title: "Applied machine learning",
    body: "Document and signature checks, Python models and honest evaluation with false acceptance and rejection rates.",
    stack: ["Python", "TensorFlow", "Keras", "scikit-learn", "Flask"],
    proof: "Offline signature detection",
    href: "#cases",
  },
  {
    n: "07",
    title: "UI, UX and product design",
    body: "Designer and developer in one. Clear flows, professional colour, responsive layouts, motion with a job.",
    stack: ["Figma", "Product design", "Design systems", "Prototyping"],
    proof: "Mark Ollin and Finance Reality UI",
    href: "https://www.markollinltd.com",
  },
  {
    n: "08",
    title: "Motion and animated explainers",
    body: "Data, business and technical ideas turned into clear animated videos people can follow in seconds.",
    stack: ["Motion graphics", "Data visualisation", "2D animation", "Storyboards"],
    proof: "World Cogs on YouTube",
    href: "https://www.youtube.com/@worldcogs",
  },
];

type Category = "All" | "Mobile" | "Web" | "3D" | "Backend" | "ML" | "Design and motion";
const FILTERS: Category[] = ["All", "Mobile", "Web", "3D", "Backend", "ML", "Design and motion"];

const WORK: {
  name: string;
  role: string;
  href: string;
  cats: Category[];
  tag: string;
  accent: string;
  glyph: string;
}[] = [
  { name: "Shelf Studio 3D", role: "Full room 3D furniture configurator, live price, mobile sheet, saved designs", href: "https://shelf-studio-3d.vercel.app", cats: ["3D", "Web", "Design and motion"], tag: "3D website", accent: "bg-[#173F35]", glyph: "3D" },
  { name: "Floor Finder 3D", role: "3D apartment selector, open any floor, live availability, compare, guided picks, mobile sheet", href: "https://floor-finder-3d.vercel.app", cats: ["3D", "Web", "Design and motion"], tag: "3D website", accent: "bg-[#101826]", glyph: "FF" },
  { name: "Ember & Oak 3D", role: "3D restaurant tour with table booking, camera flies to your table, tasting estimate, waitlist, calendar download, mobile sheet", href: "https://ember-oak-3d.vercel.app", cats: ["3D", "Web", "Design and motion"], tag: "3D website", accent: "bg-[#2A1C11]", glyph: "E&O" },
  { name: "Quit Sugar", role: "Flutter habit app, 60 second craving SOS, streak ring, melting cube mascot, share cards, on-device, 21 tests", href: "#cases", cats: ["Mobile", "Design and motion"], tag: "Flutter app", accent: "bg-[#0B3D2E]", glyph: "QS" },
  { name: "Cove Wallet", role: "Flutter testnet crypto wallet demo, send and receive test coins, swap fee, admin dashboard, Node backend", href: "#cases", cats: ["Mobile", "Backend"], tag: "Flutter app", accent: "bg-[#062A3A]", glyph: "CW" },
  { name: "Finance Reality", role: "20 calculators, 6 tax tools, Simple Mode, saved plans, share graphics, PWA", href: "https://financereality.vercel.app", cats: ["Web", "Design and motion"], tag: "Next.js product", accent: "bg-cobalt", glyph: "FR" },
  { name: "Ledger API", role: "Double entry engine, live demo, docs, append only history, idempotency, statement CSV export, key revocation, self check, description search, statement date ranges and entries CSV audit export, 84 tests", href: "https://ledger-api-gaffywakeel.onrender.com", cats: ["Backend"], tag: "Python API", accent: "bg-ink", glyph: "LA" },
  { name: "Webhook Delivery Engine", role: "Signed webhooks, retries, replay, dead letters, SSRF guards, secret rotation, endpoint test ping, Retry-After handling, delivery cancel, bulk dead letter replay and per endpoint stats, 159 tests", href: "https://github.com/gaffywakeel/webhook-delivery-engine", cats: ["Backend"], tag: "Open source", accent: "bg-[#5B3A8E]", glyph: "WH" },
  { name: "Fintech payments platform", role: "Flutter and Laravel, wallet, KYC, escrow, Naira and USDT payouts, 351 tests", href: "#cases", cats: ["Mobile", "Backend"], tag: "Client product", accent: "bg-[#0E6B5C]", glyph: "FP" },
  { name: "Mark Ollin Ltd", role: "Client website for structural diagnostics, NDT slider, health quiz, blog", href: "https://www.markollinltd.com", cats: ["Web", "Design and motion"], tag: "Client website", accent: "bg-[#8A5A12]", glyph: "MO" },
  { name: "Offline signature detection", role: "Siamese neural network, offline verdict with similarity score, FAR and FRR", href: "#cases", cats: ["ML"], tag: "Machine learning", accent: "bg-[#7A2E4D]", glyph: "ML" },
  { name: "World Cogs", role: "Animated economics and business explainers, data stories, motion graphics", href: "https://www.youtube.com/@worldcogs", cats: ["Design and motion"], tag: "Motion", accent: "bg-[#123B63]", glyph: "WC" },
  { name: "Open source", role: "16 merged PRs across 5 outside projects, tests, reviews and CI checked", href: "https://github.com/gaffywakeel", cats: ["Backend", "Web"], tag: "Merged PRs", accent: "bg-[#334155]", glyph: "OS" },
];

const WRITING = [
  {
    title: "Signs Your Building Needs a Structural Assessment",
    href: "https://www.markollinltd.com/blog/signs-your-building-needs-a-structural-assessment-a-practical-crack-and-warning-sign-guide",
    note: "Mark Ollin Ltd, Dec 2026",
  },
  {
    title: "How Much Does a Structural Integrity Test Cost in Lagos?",
    href: "https://www.markollinltd.com/blog/how-much-does-a-structural-integrity-test-cost-in-lagos-factors-inclusions-and-honest-ranges",
    note: "Mark Ollin Ltd, Dec 2026",
  },
  {
    title: "LASBCA Fitness Certificate and Structural Integrity Test in Lagos",
    href: "https://www.markollinltd.com/blog/lasbca-fitness-certificate-and-structural-integrity-test-in-lagos-what-building-owners-need",
    note: "Mark Ollin Ltd, Dec 2026",
  },
];

function useActiveSection() {
  const [active, setActive] = useState("services");
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-35% 0px -55% 0px" }
    );
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);
  return active;
}

export default function Home() {
  const active = useActiveSection();
  const [filter, setFilter] = useState<Category>("All");
  const shown = useMemo(
    () => (filter === "All" ? WORK : WORK.filter((w) => w.cats.includes(filter))),
    [filter]
  );

  return (
    <div className="mx-auto max-w-[1440px] lg:grid lg:grid-cols-[360px_1fr]">
      <aside className="border-b border-line bg-white px-6 py-8 sm:px-10 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:border-b-0 lg:border-r lg:px-11 lg:py-12">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-slate3">Abdulwakeel Abdulgafar</p>
        <p className="mt-4 font-serif text-3xl leading-tight">Software engineer<br />and product designer</p>
        <p className="mt-4 text-sm leading-6 text-slate2">
          Mobile apps, web products, backend systems, 3D sites, ML, design and motion.
        </p>
        <p className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-xs text-ink">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cobalt opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-cobalt" />
          </span>
          Remote, available worldwide
        </p>

        <nav aria-label="Sections" className="mt-9 hidden lg:block">
          <ol className="space-y-3">
            {NAV.map((item, i) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "true" : undefined}
                  className={`group flex min-h-[28px] items-center gap-3 font-mono text-sm transition-colors ${
                    active === item.id ? "text-cobalt" : "text-slate2 hover:text-ink"
                  }`}
                >
                  <span className={`h-px transition-all duration-300 ${active === item.id ? "w-10 bg-cobalt" : "w-5 bg-line group-hover:w-8"}`} />
                  0{i + 1} {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium lg:mt-auto">
          <a className="link-draw py-1" href="https://github.com/gaffywakeel" target="_blank" rel="noreferrer">GitHub</a>
          <a className="link-draw py-1" href="https://www.linkedin.com/in/gaffywakeel" target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="link-draw py-1" href="https://x.com/gaffywakeel" target="_blank" rel="noreferrer">X</a>
          <a className="link-draw py-1" href="mailto:abdulgafarwakeel@gmail.com">Email</a>
        </div>
      </aside>

      <main className="min-w-0">
        <nav aria-label="Sections" className="sticky top-0 z-40 flex gap-2 overflow-x-auto border-b border-line bg-paper/95 px-4 py-3 backdrop-blur lg:hidden">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`shrink-0 rounded-full border px-4 py-2.5 text-sm font-semibold ${
                active === item.id ? "border-cobalt bg-cobalt text-white" : "border-line bg-white text-ink"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <section className="relative overflow-hidden px-6 pb-14 pt-12 sm:px-10 lg:px-16 lg:pb-20 lg:pt-20">
          <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:grid lg:grid-cols-4">
            {[0, 1, 2, 3].map((i) => <div key={i} className="border-l border-line/50" />)}
          </div>
          <div className="relative grid items-center gap-12 xl:grid-cols-[1.15fr_0.85fr]">
            <div>
              <Reveal>
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-slate3">Portfolio, selected work and services</p>
              </Reveal>
              <h1 className="mt-7 font-serif text-[46px] font-semibold leading-[1.02] tracking-tight sm:text-[72px] lg:text-[88px]">
                <HeroLine delay={0.05}>Apps, websites</HeroLine>
                <HeroLine delay={0.16}>and systems</HeroLine>
                <HeroLine delay={0.27}><span className="italic text-cobalt">people can trust.</span></HeroLine>
              </h1>
              <div className="mt-7 h-1 w-24 bg-cobalt" aria-hidden />
              <Reveal delay={0.35}>
                <p className="mt-7 max-w-xl text-lg leading-8 text-slate2">
                  Flutter and Laravel products, Next.js and Supabase web apps, interactive 3D sites,
                  backend APIs, applied ML, product design and animated explainers.
                  <span className="font-serif italic text-ink"> Proof over promises.</span>
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <a href="#services" className="inline-flex min-h-[48px] items-center rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-cobalt">
                    See all services
                  </a>
                  <a href="#work" className="inline-flex min-h-[48px] items-center rounded-full border border-line bg-white px-6 py-3 text-sm font-semibold transition-colors hover:border-cobalt hover:text-cobalt">
                    See the work
                  </a>
                  <a href="#contact" className="inline-flex min-h-[48px] items-center rounded-full px-2 py-3 text-sm font-semibold text-cobalt">
                    Start a conversation ↗
                  </a>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.25}>
              <div className="grid grid-cols-2 gap-3" aria-label="Service lanes">
                {[
                  ["Mobile", "Flutter apps", "bg-ink text-white"],
                  ["Web", "Next.js + Supabase", "bg-white"],
                  ["3D", "Configurators", "bg-[#173F35] text-white"],
                  ["Backend", "Laravel + APIs", "bg-white"],
                  ["ML", "Python models", "bg-white"],
                  ["Design + motion", "UI and explainers", "bg-cobalt text-white"],
                ].map(([k, v, cls], i) => (
                  <a
                    key={k}
                    href="#services"
                    className={`group min-h-[112px] rounded-3xl border border-line p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/10 ${cls} ${i % 2 ? "sm:translate-y-3" : ""}`}
                  >
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] opacity-70">{k}</span>
                    <span className="mt-3 block font-serif text-xl leading-tight">{v}</span>
                    <span aria-hidden className="mt-3 block text-lg transition-transform group-hover:translate-x-1">→</span>
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <div aria-hidden className="overflow-hidden border-y border-line bg-white py-3">
          <div className="ticker flex w-max gap-8 whitespace-nowrap font-mono text-xs uppercase tracking-[0.2em] text-slate2">
            {Array.from({ length: 2 }).map((_, dup) => (
              <span key={dup} className="flex gap-8">
                {["Flutter", "Laravel", "Next.js", "Supabase", "3D websites", "Python ML", "UI UX design", "Motion graphics", "APIs and webhooks"].map((s) => (
                  <span key={s}>{s} <span className="text-cobalt">•</span></span>
                ))}
              </span>
            ))}
          </div>
        </div>

        <section aria-label="Proof" className="border-b border-line bg-white px-6 py-10 sm:px-10 lg:px-16">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {[
              { v: 8, suffix: "", label: "Service lanes, one builder" },
              { v: 351, suffix: "", label: "Automated tests, payments platform" },
              { v: 16, suffix: "", label: "Merged open source PRs, 5 projects", pad: 2 },
              { v: 26, suffix: "", label: "Finance tools live, calculators and tax" },
            ].map((item) => (
              <div key={item.label} className="border-l border-line pl-5">
                <p className="font-mono text-5xl font-medium tracking-tight lg:text-6xl">
                  <CountUp value={item.v} suffix={item.suffix} pad={item.pad ?? 0} />
                </p>
                <p className="mt-3 max-w-[190px] text-sm leading-5 text-slate2">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="services" className="scroll-mt-20 px-6 py-16 sm:px-10 lg:scroll-mt-8 lg:px-16 lg:py-24">
          <Reveal>
            <SectionLabel index="01" title="Services" />
            <h2 className="mt-5 max-w-3xl font-serif text-4xl leading-tight sm:text-5xl">Everything I can build for you.</h2>
            <p className="mt-4 max-w-2xl leading-7 text-slate2">
              Fintech is one proof of correctness, not the whole story. Pick a lane, or bring a product
              that needs design, app, backend and launch video together.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={(i % 2) * 0.06}>
                <article className="group flex h-full flex-col rounded-3xl border border-line bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-cobalt/50 hover:shadow-xl hover:shadow-ink/10 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono text-sm text-cobalt">{s.n}</span>
                    <span aria-hidden className="text-xl text-slate3 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-cobalt">↗</span>
                  </div>
                  <h3 className="mt-5 font-serif text-2xl leading-tight">{s.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-slate2">{s.body}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {s.stack.map((t) => (
                      <span key={t} className="rounded-full bg-paper px-3 py-1 font-mono text-[11px] text-slate2">{t}</span>
                    ))}
                  </div>
                  <a
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="mt-6 inline-flex min-h-[44px] items-center border-t border-line pt-4 text-sm font-semibold text-cobalt"
                  >
                    Proof: {s.proof}
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-6">
            <p className="rounded-3xl border border-dashed border-cobalt/50 bg-cobalt/5 px-6 py-5 text-sm leading-6 text-slate2">
              <span className="font-semibold text-ink">Now building:</span> native mobile proof in Swift, Java, C# and C,
              reusing the Ledger API and Webhook engine. Flutter is the mobile service with shipped proof today,
              the rest joins this list when each app is built and tested.
            </p>
          </Reveal>
        </section>

        <section id="work" className="scroll-mt-20 bg-stage px-6 py-16 text-white sm:px-10 lg:scroll-mt-8 lg:px-16 lg:py-24">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-mist">Work index</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">Selected work, every lane.</h2>
          </Reveal>
          <div className="mt-9 flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Filter work">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={`min-h-[44px] shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition ${
                  filter === f ? "border-sky2 bg-sky2 text-ink" : "border-white/25 text-white hover:border-sky2"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <p className="mt-3 font-mono text-xs text-mist" aria-live="polite">
            Showing {shown.length} of {WORK.length} projects
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {shown.map((w) => (
              <a
                key={w.name}
                href={w.href}
                target={w.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex min-h-[220px] flex-col rounded-3xl border border-white/15 bg-white/[0.04] p-6 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.08]"
              >
                <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl font-mono text-sm font-bold text-white ${w.accent}`}>
                  {w.glyph}
                </span>
                <span className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-sky2">{w.tag}</span>
                <span className="mt-2 text-xl font-semibold leading-snug">{w.name}</span>
                <span className="mt-2 flex-1 text-sm leading-6 text-mist">{w.role}</span>
                <span className="mt-5 text-sm font-semibold text-sky2">Open proof <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span></span>
              </a>
            ))}
          </div>
        </section>

        <section id="cases" className="scroll-mt-20 px-6 py-16 sm:px-10 lg:scroll-mt-8 lg:px-16 lg:py-24">
          <Reveal><SectionLabel index="02" title="Case entries" /></Reveal>
          <div className="mt-12 space-y-20">
            <Case
              date="Dec 2026"
              title="Shelf Studio 3D"
              body="A full room 3D furniture configurator. Drag to walk around, change size, finish, layout, handles and lighting, watch the price update live, save designs and share a design link. Built mobile first with a bottom sheet so the room gets the screen."
              tradeoff="Lesson: 3D must help a buying choice. Price and quote stay one tap away, phone version stays simple."
              href="https://shelf-studio-3d.vercel.app"
              linkLabel="Try the live 3D demo"
              visual={
                <div className="overflow-hidden rounded-3xl bg-[#173F35] p-6 text-white shadow-xl shadow-ink/10">
                  <p className="font-mono text-xs uppercase tracking-widest text-emerald-200">Live 3D room</p>
                  <div className="mt-6 grid grid-cols-4 gap-2" aria-hidden>
                    {Array.from({ length: 12 }).map((_, i) => (
                      <div key={i} className={`h-14 rounded-lg ${i % 3 === 0 ? "bg-amber-200/90" : i % 3 === 1 ? "bg-white/25" : "bg-emerald-300/50"}`} />
                    ))}
                  </div>
                  <p className="mt-6 font-serif text-2xl">Design it. Price it. Share it.</p>
                  <p className="mt-2 text-sm text-emerald-100/80">shelf-studio-3d.vercel.app</p>
                </div>
              }
            />
            <Case
              date="Dec 2026"
              title="Floor Finder 3D"
              body="A full screen 3D apartment selector for 38 homes. Click a floor, then a unit, and see available, reserved and sold homes in clear colours. Day and dusk views, filters, side by side compare, favourites and share links, with a mobile bottom sheet so the building keeps the screen. Guided best value picks, search, spec sheet download. 18 tests, CI green."
              tradeoff="Lesson: picking a home starts with place, not a list. The building is the interface, details come after the tap."
              href="https://floor-finder-3d.vercel.app"
              linkLabel="Try the live 3D demo"
              visual={
                <div className="overflow-hidden rounded-3xl bg-[#2A1B12] p-6 text-white shadow-xl shadow-ink/10">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-mono text-xs uppercase tracking-widest text-amber-200">38 homes, one building</p>
                    <p className="rounded-full border border-white/25 px-3 py-1 font-mono text-[11px]">Day / Dusk</p>
                  </div>
                  <div className="mx-auto mt-6 max-w-[240px] space-y-2" aria-hidden>
                    {[
                      ["bg-emerald-300/90", "bg-white/25", "bg-amber-300/90", "bg-white/25"],
                      ["bg-white/25", "bg-emerald-300/90", "bg-white/25", "bg-rose-300/80"],
                      ["bg-amber-300/90", "bg-white/25", "bg-emerald-300/90", "bg-white/25"],
                      ["bg-white/25", "bg-rose-300/80", "bg-white/25", "bg-emerald-300/90"],
                      ["bg-emerald-300/90", "bg-amber-300/90", "bg-white/25", "bg-white/25"],
                    ].map((row, r) => (
                      <div key={r} className="grid grid-cols-4 gap-2">
                        {row.map((cls, c) => (
                          <div key={c} className={`h-9 rounded-md ${cls}`} />
                        ))}
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-widest text-amber-100/85">
                    <span><span className="mr-2 inline-block h-2 w-2 rounded-full bg-emerald-300" />Available</span>
                    <span><span className="mr-2 inline-block h-2 w-2 rounded-full bg-amber-300" />Reserved</span>
                    <span><span className="mr-2 inline-block h-2 w-2 rounded-full bg-rose-300" />Sold</span>
                  </div>
                  <p className="mt-5 font-serif text-2xl">Tap a floor. Pick a home.</p>
                  <p className="mt-2 text-sm text-amber-100/80">floor-finder-3d.vercel.app</p>
                </div>
              }
            />
            <Case
              date="Dec 2026"
              title="Ember & Oak 3D"
              body="A restaurant website built around the room itself. Walk the dining room in 3D, past the bar, the open kitchen and the fireplace, then tap the exact table you want and the camera flies to it under a light beacon. Embers drift through candlelight, the skyline glows through the windows, and day and evening moods change the whole room. Availability updates with date, time and party size, with a tasting menu estimate, occasion picks, a waitlist for taken tables, calendar download, guided tour, shareable table links and a mobile booking sheet. 10 tests, CI green."
              tradeoff="Lesson: booking should feel like arriving. Let people stand in the room and choose their seat before they commit."
              href="https://ember-oak-3d.vercel.app"
              linkLabel="Walk the room and book a table"
              visual={
                <div className="overflow-hidden rounded-3xl bg-[#171009] p-6 text-white shadow-xl shadow-ink/10">
                  <p className="font-mono text-xs uppercase tracking-widest text-amber-200">Wood fire kitchen</p>
                  <div className="mt-7 grid grid-cols-4 gap-3" aria-hidden>
                    {["W1","W2","M1","B1","M3","P1","W3","P2"].map((t,i)=>(
                      <div key={t} className={`grid h-16 place-items-center rounded-full border-2 font-mono text-xs ${i%3===2?"border-rose-300/70 text-rose-200":i%3===1?"border-amber-300/80 text-amber-200":"border-emerald-300/80 text-emerald-200"}`}>{t}</div>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-widest text-amber-100/85">
                    <span><span className="mr-2 inline-block h-2 w-2 rounded-full bg-emerald-300" />Free</span>
                    <span><span className="mr-2 inline-block h-2 w-2 rounded-full bg-amber-300" />Last one</span>
                    <span><span className="mr-2 inline-block h-2 w-2 rounded-full bg-rose-300" />Taken</span>
                  </div>
                  <p className="mt-5 font-serif text-2xl">Walk the room. Pick your table.</p>
                  <p className="mt-2 text-sm text-amber-100/80">ember-oak-3d.vercel.app</p>
                </div>
              }
            />
            <Case
              date="Dec 2026"
              title="Quit Sugar"
              body="A Flutter habit app built around one moment: the craving. Tap SOS and a 60 second breathing rescue walks you through it with one clear action at a time. A big streak ring, money saved, a sugar cube mascot that melts as your streak grows, a kind slip log that never wipes your progress, milestones, a savings goal and share cards with your real counts. Everything stays on the phone, no account."
              tradeoff="Lesson: design for the hardest 60 seconds, not the average day. One action per screen, no shame anywhere."
              visual={
                <div className="mx-auto max-w-[280px] rounded-[2rem] bg-[#0B3D2E] p-6 text-white shadow-xl shadow-ink/10">
                  <p className="font-mono text-xs uppercase tracking-widest text-emerald-300">Day 14</p>
                  <p className="mt-3 font-serif text-3xl leading-tight">Beat the craving in 60 seconds.</p>
                  <div className="mt-5 grid grid-cols-2 gap-2 text-center text-xs font-medium">
                    <span className="rounded-xl bg-white/10 py-3">$63 saved</span>
                    <span className="rounded-xl bg-white/10 py-3">12 beaten</span>
                  </div>
                  <p className="mt-4 rounded-2xl bg-[#FF6B4A] py-3 text-center text-sm font-bold">Craving SOS</p>
                </div>
              }
            />
            <Case
              date="Dec 2026"
              title="Cove Wallet"
              body="A testnet crypto wallet demo with its own design. Create a demo wallet, hold tBTC, tETH and tUSDT, send with a fee estimate and confirmation state, receive from a faucet, swap coins with a clear 0.8 percent fee, and watch that fee land in an admin dashboard with users, volume and a seven day fee chart. A small Node backend shows the API shape behind it. Test coins only, no real keys and no real money."
              tradeoff="Lesson: learn the money product on testnet first. Revenue, admin and safety are part of the design from day one."
              visual={
                <div className="mx-auto max-w-[280px] rounded-[2rem] bg-[#062A3A] p-6 text-white shadow-xl shadow-ink/10">
                  <p className="font-mono text-xs uppercase tracking-widest text-teal-300">Testnet demo</p>
                  <p className="mt-3 font-serif text-3xl leading-tight">Send test coins. Zero risk.</p>
                  <div className="mt-5 grid grid-cols-2 gap-2 text-center text-xs font-medium">
                    <span className="rounded-xl bg-white/10 py-3">tBTC, tETH, tUSDT</span>
                    <span className="rounded-xl bg-white/10 py-3">0.8% swap fee</span>
                  </div>
                  <p className="mt-4 rounded-2xl bg-[#22D3C5] py-3 text-center text-sm font-bold text-[#062A3A]">Admin dashboard inside</p>
                </div>
              }
            />
            <Case
              date="Dec 2026"
              title="Finance Reality"
              body="A global finance tools product. 20 calculators, 6 country tax calculators from official sources, Simple Mode with one plain question at a time, saved plans on device, clean share graphics and offline PWA support."
              tradeoff="Lesson: layman first. Answer first, hard details hidden, currency honest per country."
              href="https://financereality.vercel.app"
              linkLabel="Visit live product"
              visual={
                <div className="rounded-3xl bg-ink p-6 text-white shadow-xl shadow-ink/10">
                  <p className="font-mono text-xs uppercase tracking-widest text-sky2">See the real number</p>
                  <p className="mt-5 font-serif text-4xl leading-tight">$3,000 card.<br />$75 a month.</p>
                  <p className="mt-3 text-mist">Interest cost, in plain words, before you commit.</p>
                  <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/15" aria-hidden>
                    <div className="h-full w-2/3 rounded-full bg-sky2" />
                  </div>
                </div>
              }
            />
            <Case
              date="Dec 2026"
              title="Ledger API and Webhook engine"
              body="Two public backend systems. A double entry ledger with balanced entries, append only history, reversals, idempotency, API key scopes, pagination, trial balance totals and account and date filters, statement CSV export, key revocation, self check, description search, statement date ranges and entries CSV audit export, 84 tests, with a live demo, docs and landing page. A webhook engine with signing, retries, replay, dead letters, SSRF guards and endpoint secret rotation, endpoint test ping, Retry-After handling, delivery cancel, bulk dead letter replay and per endpoint stats, 159 tests."
              tradeoff="Tradeoff: correctness over features. Tests and honest limits before claims."
              href="https://ledger-api-gaffywakeel.onrender.com"
              linkLabel="Open live Ledger demo"
              visual={
                <div className="rounded-3xl bg-stage p-6 font-mono text-sm leading-7 text-mist shadow-xl shadow-ink/10">
                  <p><span className="text-sky2">POST</span> /entries</p>
                  <p className="text-white">debit&nbsp;&nbsp;cash&nbsp;&nbsp;&nbsp;&nbsp;10000</p>
                  <p className="text-white">credit&nbsp;revenue&nbsp;10000</p>
                  <p className="mt-3 text-emerald-300">balanced, appended, idempotent</p>
                  <p>webhooks signed, retried, replayable</p>
                </div>
              }
            />
            <Case
              date="2026"
              title="Mark Ollin Ltd"
              body="Designed and built the website for a structural diagnostics and NDT engineering firm. Interactive NDT before and after slider, structural health quiz, service pages, blog and a conversion focused contact flow built on trust."
              tradeoff="Tradeoff: engineering credibility over decoration. Every section answers one client fear."
              href="https://www.markollinltd.com"
              linkLabel="Visit live site"
              visual={
                <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-xl shadow-ink/10">
                  <div className="flex items-center gap-2 border-b border-line px-5 py-3">
                    <span className="h-2.5 w-2.5 rounded-full bg-line" /><span className="h-2.5 w-2.5 rounded-full bg-line" /><span className="h-2.5 w-2.5 rounded-full bg-cobalt" />
                    <span className="ml-3 font-mono text-xs text-slate3">markollinltd.com</span>
                  </div>
                  <div className="p-6">
                    <p className="font-serif text-2xl leading-tight">The diagnosis your structure deserves.</p>
                    <div className="relative mt-6 h-28 overflow-hidden rounded-xl bg-ink">
                      <div className="absolute inset-y-0 left-0 w-1/2 bg-slate3/60" />
                      <div className="absolute inset-y-0 left-1/2 w-1 -translate-x-1/2 bg-sky2" />
                      <span className="absolute bottom-3 left-3 font-mono text-xs text-white">Before</span>
                      <span className="absolute bottom-3 right-3 font-mono text-xs text-white">NDT scan</span>
                    </div>
                    <p className="mt-5 inline-block rounded-full bg-cobalt px-4 py-2 text-sm font-semibold text-white">Request inspection</p>
                  </div>
                </div>
              }
            />
            <Case
              date="2023 to now"
              title="Fintech payments platform"
              body="Flutter and Laravel fintech work handling Naira and USDT payouts. Append only ledger, exact decimals, separation of duties enforced in code, wallet with KYC, escrow, fingerprint payments, statements and referrals."
              tradeoff="Tradeoff: money movement stays boring and auditable, even when product pressure wants shortcuts."
              visual={
                <div className="mx-auto max-w-[280px] rounded-[2rem] border border-line bg-white p-5 shadow-xl shadow-ink/10">
                  <p className="font-mono text-xs uppercase tracking-widest text-slate3">Available balance</p>
                  <p className="mt-2 font-mono text-3xl font-medium tabular-nums">₦248,500</p>
                  <div className="mt-5 rounded-xl bg-paper p-4">
                    <p className="text-xs text-slate2">On hold, escrow</p>
                    <p className="mt-1 font-mono text-lg tabular-nums">₦40,000</p>
                    <p className="mt-1 text-xs text-slate3">Releases when both sides confirm</p>
                  </div>
                  <div className="mt-5 grid grid-cols-4 gap-2 text-center text-xs font-medium">
                    {["Send", "Request", "Airtime", "More"].map((a) => (
                      <span key={a} className="rounded-xl border border-line py-3">{a}</span>
                    ))}
                  </div>
                </div>
              }
            />
            <Case
              date="2026"
              title="Offline forged signature detection"
              body="Final year project. A Siamese neural network compares a reference signature with a questioned one, fully offline, and returns a verdict with a similarity score. Evaluated with false acceptance and false rejection rates."
              tradeoff="Tradeoff: honest evaluation over a headline number. Metrics publish only from one clean documented run."
              visual={
                <div className="rounded-3xl border border-line bg-white p-6 shadow-xl shadow-ink/10">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-xl bg-paper p-4">
                      <p className="font-mono text-xs uppercase tracking-widest text-slate3">Reference</p>
                      <svg viewBox="0 0 120 40" className="mt-4 w-full" aria-hidden><path d="M4 30 C 25 5, 40 38, 58 18 S 95 8, 116 24" fill="none" stroke="#0F1B2D" strokeWidth="2.5" strokeLinecap="round" /></svg>
                    </div>
                    <div className="rounded-xl bg-paper p-4">
                      <p className="font-mono text-xs uppercase tracking-widest text-slate3">Questioned</p>
                      <svg viewBox="0 0 120 40" className="mt-4 w-full" aria-hidden><path d="M4 26 C 28 10, 42 34, 60 20 S 92 12, 116 20" fill="none" stroke="#175CD3" strokeWidth="2.5" strokeLinecap="round" /></svg>
                    </div>
                  </div>
                  <p className="mt-5 font-mono text-sm">Similarity score <span className="font-semibold text-cobalt">reported with verdict</span></p>
                  <p className="mt-1 text-sm text-slate2">FAR and FRR from the same evaluation run.</p>
                </div>
              }
            />
          </div>
        </section>

        <section id="writing" className="scroll-mt-20 border-t border-line bg-white px-6 py-16 sm:px-10 lg:scroll-mt-8 lg:px-16 lg:py-24">
          <Reveal><SectionLabel index="03" title="Writing" /></Reveal>
          <div className="mt-10">
            {WRITING.map((post) => (
              <Reveal key={post.href}>
                <a href={post.href} target="_blank" rel="noreferrer" className="group block border-b border-line py-6">
                  <span className="font-mono text-xs uppercase tracking-widest text-slate3">{post.note}</span>
                  <span className="mt-2 block font-serif text-2xl leading-snug transition-colors group-hover:text-cobalt">{post.title}</span>
                </a>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="experience" className="scroll-mt-20 px-6 py-16 sm:px-10 lg:scroll-mt-8 lg:px-16 lg:py-24">
          <Reveal><SectionLabel index="04" title="Experience" /></Reveal>
          <div className="mt-10">
            {[
              ["2023 to now", "Freelance software developer", "Remote. Mobile, web, backend, 3D and ML products for clients."],
              ["2025", "Web developer, Electryte Solar", "Contract."],
              ["2022 to now", "Software developer and product designer, Smart Edge Hub", "Remote. Product design and engineering."],
              ["2021 to 2022", "Frontend developer, Smart Edge Hub", "Interfaces and product builds."],
              ["2022 to 2027", "B.Sc. Computer Science, Federal University Oye-Ekiti", "Final year, graduating Feb 2027. Machine learning research project."],
            ].map(([when, role, note]) => (
              <Reveal key={role}>
                <div className="grid gap-1 border-b border-line py-6 sm:grid-cols-[160px_1fr] sm:gap-6">
                  <p className="font-mono text-sm text-slate3">{when}</p>
                  <div>
                    <p className="font-semibold">{role}</p>
                    <p className="mt-1 text-sm text-slate2">{note}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14">
            <h3 className="font-serif text-3xl">How I work</h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                ["Proof first", "Live demos, public code, tests and honest limits. Claims match evidence."],
                ["Plain writing", "Natural words, clear tradeoffs, no hype in reports or pull requests."],
                ["Ship in slices", "One working slice at a time, deployed, tested, then the next."],
              ].map(([title, note]) => (
                <div key={title} className="rounded-3xl border border-line bg-white p-6">
                  <p className="font-semibold">{title}</p>
                  <p className="mt-2 text-sm leading-6 text-slate2">{note}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        <section id="contact" className="scroll-mt-20 px-6 pb-16 sm:px-10 lg:scroll-mt-8 lg:px-16 lg:pb-24">
          <Reveal>
            <div className="rounded-3xl bg-ink px-6 py-12 text-white sm:px-12 sm:py-14">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-mist">Contact</p>
              <h2 className="mt-5 max-w-2xl font-serif text-4xl leading-tight sm:text-5xl">
                Need an app, website, system or explainer?
              </h2>
              <p className="mt-5 max-w-xl leading-7 text-mist">
                Flutter, Laravel, Next.js, Supabase, 3D, backend APIs, ML, product design or motion.
                Remote, available worldwide. Tell me what you are building.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="mailto:abdulgafarwakeel@gmail.com" className="inline-flex min-h-[48px] items-center break-all rounded-full bg-cobalt px-6 py-3 text-sm font-semibold transition-transform duration-200 hover:-translate-y-0.5">
                  abdulgafarwakeel@gmail.com
                </a>
                <a href="https://www.linkedin.com/in/gaffywakeel" target="_blank" rel="noreferrer" className="inline-flex min-h-[48px] items-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold transition-colors hover:border-sky2 hover:text-sky2">
                  LinkedIn
                </a>
                <a href="https://github.com/gaffywakeel" target="_blank" rel="noreferrer" className="inline-flex min-h-[48px] items-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold transition-colors hover:border-sky2 hover:text-sky2">
                  GitHub
                </a>
              </div>
            </div>
          </Reveal>
          <footer className="mt-10 flex flex-wrap justify-between gap-3 font-mono text-xs text-slate3">
            <span>Abdulwakeel Abdulgafar</span>
            <span>gaffywakeel.vercel.app</span>
          </footer>
        </section>
      </main>
    </div>
  );
}

function Case({
  date, title, body, tradeoff, href, linkLabel, visual,
}: {
  date: string; title: string; body: string; tradeoff: string;
  href?: string; linkLabel?: string; visual: React.ReactNode;
}) {
  return (
    <Reveal>
      <article className="grid gap-8 lg:grid-cols-[110px_1fr_1fr] lg:gap-10">
        <p className="font-mono text-sm text-slate3">{date}</p>
        <div className="min-w-0">
          <h3 className="font-serif text-3xl leading-tight">{title}</h3>
          <p className="mt-4 leading-7 text-slate2">{body}</p>
          <p className="mt-4 border-l-2 border-cobalt pl-4 text-sm leading-6 text-ink">{tradeoff}</p>
          {href && (
            <a href={href} target="_blank" rel="noreferrer" className="link-draw mt-5 inline-flex min-h-[44px] items-center text-sm font-semibold text-cobalt">
              {linkLabel} ↗
            </a>
          )}
        </div>
        <div className="min-w-0">{visual}</div>
      </article>
    </Reveal>
  );
}
