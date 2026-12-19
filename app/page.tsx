"use client";

import { useEffect, useState } from "react";
import { CountUp, HeroLine, Reveal, SectionLabel } from "@/components/ui";

const NAV = [
  { id: "work", label: "Work index" },
  { id: "cases", label: "Case entries" },
  { id: "writing", label: "Writing" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

const WORK = [
  { year: "2026", name: "Ledger API", role: "Double entry engine, public repo", href: "https://github.com/gaffywakeel/ledger-api" },
  { year: "2026", name: "Mark Ollin Ltd", role: "Client website, live", href: "https://www.markollinltd.com" },
  { year: "2023 to now", name: "Fintech payments platform", role: "Flutter and Laravel, Naira and USDT payouts", href: "#cases" },
  { year: "2026", name: "Offline signature detection", role: "Siamese neural network, final year project", href: "#cases" },
  { year: "2026", name: "SNAGLINE #1129", role: "Open source, merged, CI green", href: "https://github.com/Under-Research-Labs/SNAGLINE/pull/1129" },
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
  const [active, setActive] = useState("work");
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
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

  return (
    <div className="mx-auto max-w-[1440px] lg:grid lg:grid-cols-[380px_1fr]">
      {/* Identity rail */}
      <aside className="border-b border-line bg-white px-6 py-10 sm:px-10 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:border-b-0 lg:border-r lg:px-12 lg:py-14">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-slate3">Abdulwakeel Abdulgafar</p>
        <p className="mt-4 font-serif text-3xl leading-tight">Software engineer<br />and product designer</p>
        <p className="mt-4 text-sm leading-6 text-slate2">
          Backend, fintech, Flutter, Laravel, Python and machine learning.
        </p>
        <p className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-xs text-ink">
          <span className="h-2 w-2 rounded-full bg-cobalt" aria-hidden />
          Remote, available worldwide
        </p>

        <nav aria-label="Sections" className="mt-10 hidden lg:block">
          <ol className="space-y-3">
            {NAV.map((item, i) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "true" : undefined}
                  className={`group flex items-center gap-3 font-mono text-sm transition-colors ${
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

        <div className="mt-10 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium lg:mt-auto">
          <a className="link-draw" href="https://github.com/gaffywakeel" target="_blank" rel="noreferrer">GitHub</a>
          <a className="link-draw" href="https://www.linkedin.com/in/gaffywakeel" target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="link-draw" href="https://x.com/gaffywakeel" target="_blank" rel="noreferrer">X</a>
          <a className="link-draw" href="mailto:abdulgafarwakeel@gmail.com">Email</a>
        </div>
      </aside>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden px-6 pb-16 pt-14 sm:px-10 lg:px-16 lg:pb-24 lg:pt-24">
          <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:grid lg:grid-cols-4">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="border-l border-line/50" />
            ))}
          </div>
          <div className="relative">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-slate3">
                Portfolio, selected work
              </p>
            </Reveal>
            <h1 className="mt-8 font-serif text-[54px] font-semibold leading-[0.98] tracking-tight sm:text-[84px] lg:text-[104px]">
              <HeroLine delay={0.05}>Software that</HeroLine>
              <HeroLine delay={0.16}>holds money</HeroLine>
              <HeroLine delay={0.27}>
                <span className="italic text-cobalt">honestly.</span>
              </HeroLine>
            </h1>
            <div className="mt-8 h-1 w-24 bg-cobalt" aria-hidden />
            <Reveal delay={0.35}>
              <p className="mt-8 max-w-xl text-lg leading-8 text-slate2">
                I build fintech apps, AI tools, and open source. Balanced entries, append only history,
                tests before claims. <span className="font-serif italic text-ink">Proof over promises.</span>
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a href="#work" className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-cobalt">
                  See the work
                </a>
                <a href="#contact" className="rounded-full border border-line bg-white px-6 py-3 text-sm font-semibold transition-colors hover:border-cobalt hover:text-cobalt">
                  Start a conversation
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Proof strip */}
        <section aria-label="Proof" className="border-y border-line bg-white px-6 py-10 sm:px-10 lg:px-16">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {[
              { v: 3, suffix: "", label: "Product lanes: backend, mobile, ML" },
              { v: 351, suffix: "", label: "Automated tests, fintech platform" },
              { v: 190, suffix: "+", label: "Wallet app commits" },
              { v: 1, suffix: "", label: "Merged open source PR, CI green", pad: 2 },
            ].map((item) => (
              <div key={item.label} className="border-l border-line pl-5">
                <p className="font-mono text-5xl font-medium tracking-tight lg:text-6xl">
                  <CountUp value={item.v} suffix={item.suffix} pad={item.pad ?? 0} />
                </p>
                <p className="mt-3 max-w-[180px] text-sm leading-5 text-slate2">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Work index */}
        <section id="work" className="scroll-mt-8 bg-stage px-6 py-16 text-white sm:px-10 lg:px-16 lg:py-24">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-mist">Work index</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">Selected work, in order.</h2>
          </Reveal>
          <div className="mt-12 border-t border-white/15">
            {WORK.map((row, i) => (
              <Reveal key={row.name} delay={i * 0.05}>
                <a
                  href={row.href}
                  target={row.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className={`group relative grid gap-2 border-b border-white/15 py-6 pl-4 pr-2 transition-colors duration-200 hover:bg-white/[0.06] sm:grid-cols-[130px_1fr_auto] sm:items-center sm:gap-6 ${
                    i === 0 ? "bg-cobalt/15" : ""
                  }`}
                >
                  {i === 0 && <span aria-hidden className="absolute left-0 top-0 h-full w-1 bg-sky2" />}
                  <span className="font-mono text-sm text-mist">{row.year}</span>
                  <span>
                    <span className="block text-xl font-semibold transition-transform duration-200 group-hover:translate-x-1">{row.name}</span>
                    <span className="mt-1 block text-sm text-mist">{row.role}</span>
                  </span>
                  <span aria-hidden className="hidden text-2xl text-sky2 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 sm:block">↗</span>
                </a>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Cases */}
        <section id="cases" className="scroll-mt-8 px-6 py-16 sm:px-10 lg:px-16 lg:py-24">
          <Reveal><SectionLabel index="01" title="Case entries" /></Reveal>
          <div className="mt-12 space-y-20">
            <Case
              date="Dec 2026"
              title="Ledger API"
              body="A double entry ledger engine in Python and FastAPI. Balanced entries only, mixed currency rejected, integer minor units, append only history with reversals, idempotency keys, balances derived from entries."
              tradeoff="Tradeoff: correctness over features. Persistence and deployment come after the core proves itself in tests."
              href="https://github.com/gaffywakeel/ledger-api"
              linkLabel="View repository"
              visual={
                <div className="rounded-2xl bg-stage p-6 font-mono text-sm leading-7 text-mist shadow-xl shadow-ink/10">
                  <p><span className="text-sky2">POST</span> /entries</p>
                  <p className="text-white">debit&nbsp;&nbsp;cash&nbsp;&nbsp;&nbsp;&nbsp;10000</p>
                  <p className="text-white">credit&nbsp;revenue&nbsp;10000</p>
                  <p className="mt-3 text-emerald-300">balanced, appended, idempotent</p>
                  <p>6 tests passed</p>
                </div>
              }
            />
            <Case
              date="2026"
              title="Mark Ollin Ltd"
              body="Designed and built the website for a structural diagnostics and NDT engineering firm. Interactive NDT before and after slider, structural health quiz, service pillars, and a conversion focused contact flow built on trust."
              tradeoff="Tradeoff: engineering credibility over decoration. Every section answers one client fear."
              href="https://www.markollinltd.com"
              linkLabel="Visit live site"
              visual={
                <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-xl shadow-ink/10">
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
                <div className="rounded-2xl border border-line bg-white p-6 shadow-xl shadow-ink/10">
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

        {/* Writing */}
        <section id="writing" className="scroll-mt-8 border-t border-line bg-white px-6 py-16 sm:px-10 lg:px-16 lg:py-24">
          <Reveal><SectionLabel index="02" title="Writing" /></Reveal>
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

        {/* Experience */}
        <section id="experience" className="scroll-mt-8 px-6 py-16 sm:px-10 lg:px-16 lg:py-24">
          <Reveal><SectionLabel index="03" title="Experience" /></Reveal>
          <div className="mt-10 space-y-0">
            {[
              ["2023 to now", "Freelance software developer", "Remote. Fintech, web and mobile products for clients."],
              ["2025", "Web developer, Electryte Solar", "Contract."],
              ["2022 to now", "Software developer and product designer, Smart Edge Hub", "Remote. Product design and engineering."],
              ["2021 to 2022", "Frontend developer, Smart Edge Hub", "Interfaces and product builds."],
              ["2022 to 2026", "B.Sc. Computer Science, Federal University Oye-Ekiti", "Final year. Machine learning research project."],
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
            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              {[
                ["Tests first", "Money code gets tests before features. Claims match evidence."],
                ["Plain writing", "Natural words, clear tradeoffs, no hype in reports or pull requests."],
                ["Ship in slices", "One working slice at a time, deployed, tested, then the next."],
              ].map(([title, note]) => (
                <div key={title} className="rounded-2xl border border-line bg-white p-6">
                  <p className="font-semibold">{title}</p>
                  <p className="mt-2 text-sm leading-6 text-slate2">{note}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-8 px-6 pb-16 sm:px-10 lg:px-16 lg:pb-24">
          <Reveal>
            <div className="rounded-3xl bg-ink px-8 py-14 text-white sm:px-12">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-mist">Contact</p>
              <h2 className="mt-5 max-w-2xl font-serif text-4xl leading-tight sm:text-5xl">
                Building something that has to be correct?
              </h2>
              <p className="mt-5 max-w-xl leading-7 text-mist">
                Backend, fintech, Flutter, or an AI tool with real evaluation. Remote, available worldwide.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <a href="mailto:abdulgafarwakeel@gmail.com" className="rounded-full bg-cobalt px-6 py-3 text-sm font-semibold transition-transform duration-200 hover:-translate-y-0.5">
                  abdulgafarwakeel@gmail.com
                </a>
                <a href="https://www.linkedin.com/in/gaffywakeel" target="_blank" rel="noreferrer" className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold transition-colors hover:border-sky2 hover:text-sky2">
                  LinkedIn
                </a>
              </div>
            </div>
          </Reveal>
          <footer className="mt-10 flex flex-wrap justify-between gap-3 font-mono text-xs text-slate3">
            <span>Abdulwakeel Abdulgafar</span>
            <span>Built with Next.js, no heavy 3D</span>
          </footer>
        </section>
      </main>
    </div>
  );
}

function Case({
  date,
  title,
  body,
  tradeoff,
  href,
  linkLabel,
  visual,
}: {
  date: string;
  title: string;
  body: string;
  tradeoff: string;
  href?: string;
  linkLabel?: string;
  visual: React.ReactNode;
}) {
  return (
    <Reveal>
      <article className="grid gap-8 lg:grid-cols-[120px_1fr_1fr] lg:gap-10">
        <p className="font-mono text-sm text-slate3">{date}</p>
        <div>
          <h3 className="font-serif text-3xl leading-tight">{title}</h3>
          <p className="mt-4 leading-7 text-slate2">{body}</p>
          <p className="mt-4 border-l-2 border-cobalt pl-4 text-sm leading-6 text-ink">{tradeoff}</p>
          {href && (
            <a href={href} target="_blank" rel="noreferrer" className="link-draw mt-5 inline-block text-sm font-semibold text-cobalt">
              {linkLabel} ↗
            </a>
          )}
        </div>
        <div>{visual}</div>
      </article>
    </Reveal>
  );
}
