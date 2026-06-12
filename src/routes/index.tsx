import { createFileRoute } from "@tanstack/react-router";
import ecgStrip from "@/assets/ecg_strip.png.asset.json";
import interVsIntra from "@/assets/inter_vs_intra.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CardioScope — Honest ECG Arrhythmia Screening" },
      { name: "description", content: "Single-lead ECG arrhythmia screening built by two high-school sophomores — and an honest look at why most ECG-AI numbers are too good to be true." },
      { property: "og:title", content: "CardioScope — Honest ECG Arrhythmia Screening" },
      { property: "og:description", content: "Reads a single-lead ECG, finds every heartbeat, sorts it into clinical classes — and measures its own accuracy the honest way." },
      { property: "og:image", content: ecgStrip.url },
      { name: "twitter:image", content: ecgStrip.url },
    ],
  }),
  component: Index,
});

function EcgLine({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 120" className={className} preserveAspectRatio="none" aria-hidden>
      <path
        d="M0 60 L180 60 L210 60 L220 55 L230 65 L245 30 L260 90 L275 50 L290 60 L420 60 L450 60 L460 55 L470 65 L485 20 L500 100 L515 50 L530 60 L700 60 L730 60 L740 55 L750 65 L765 25 L780 95 L795 50 L810 60 L980 60 L1010 60 L1020 55 L1030 65 L1045 30 L1060 90 L1075 50 L1090 60 L1200 60"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="animate-ecg"
      />
    </svg>
  );
}

function Section({
  eyebrow,
  title,
  children,
  id,
}: {
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="border-t border-border/60 py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-6">
        {eyebrow && (
          <div className="mb-4 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-primary">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary animate-pulse-dot" />
            {eyebrow}
          </div>
        )}
        <h2 className="font-display text-4xl md:text-5xl font-semibold text-balance text-foreground">
          {title}
        </h2>
        <div className="mt-8 space-y-6 text-lg leading-relaxed text-muted-foreground">
          {children}
        </div>
      </div>
    </section>
  );
}

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Top bar */}
      <header className="sticky top-0 z-30 backdrop-blur bg-background/70 border-b border-border/60">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2 font-display text-lg font-semibold">
            <span className="inline-block h-2 w-2 rounded-full bg-primary animate-pulse-dot" />
            CardioScope
          </div>
          <nav className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
            <a href="#problem" className="hover:text-foreground transition">The problem</a>
            <a href="#solution" className="hover:text-foreground transition">Our solution</a>
            <a href="#thesis" className="hover:text-foreground transition">The thesis</a>
            <a href="#how" className="hover:text-foreground transition">How it works</a>
            <a href="#team" className="hover:text-foreground transition">Team</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-monitor">
        <div className="absolute inset-0 text-primary/30 pointer-events-none">
          <EcgLine className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-40 w-full" />
        </div>
        <div className="relative mx-auto max-w-5xl px-6 pt-24 pb-32 md:pt-32 md:pb-40">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/60 px-3 py-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            A high-school passion project · 2026
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-semibold leading-[1.05] text-balance">
            An ECG screen that is{" "}
            <span className="bg-gradient-pulse bg-clip-text text-transparent">honest</span>{" "}
            about how good it really is.
          </h1>
          <p className="mt-8 max-w-2xl text-xl text-muted-foreground leading-relaxed">
            CardioScope reads a single-lead ECG — the kind a $20 sensor or a
            smartwatch records — finds every heartbeat, and sorts each one into
            a clinical class. Then it does the thing almost no student project
            does: it measures its own accuracy the way real cardiologists would.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#problem"
              className="inline-flex items-center justify-center rounded-md bg-gradient-pulse px-6 py-3 text-base font-medium text-primary-foreground shadow-pulse transition hover:scale-[1.02]"
            >
              Start with the problem
            </a>
            <a
              href="#thesis"
              className="inline-flex items-center justify-center rounded-md border border-border bg-card/40 px-6 py-3 text-base font-medium text-foreground transition hover:bg-card"
            >
              Skip to our finding
            </a>
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            By <span className="text-foreground">Avaneesh Manikandan</span> &{" "}
            <span className="text-foreground">Devaj Vohra</span> — sophomores at Irvington High School.
          </p>
        </div>
      </section>

      {/* Who we are */}
      <Section eyebrow="Who we are" title="Two sophomores who wanted to actually build something real." id="team">
        <p>
          We're <span className="text-foreground font-medium">Avaneesh</span> (heading toward
          biomedical engineering) and <span className="text-foreground font-medium">Devaj</span>
          {" "}(heading toward data science). We both play cricket, we both got tired of school
          projects that stop at the slide deck, and we wanted to build something that a real
          engineer or doctor could look at and take seriously.
        </p>
        <p>
          CardioScope is that project — a working ECG screening pipeline written from scratch,
          and a careful, honest evaluation of how well it actually performs on patients it has
          never seen before.
        </p>
      </Section>

      {/* Problem */}
      <Section eyebrow="The problem" title="Atrial fibrillation is common, dangerous, and often invisible." id="problem">
        <p>
          The heart runs on electricity. When that electrical timing misfires, you get an{" "}
          <span className="text-foreground font-medium">arrhythmia</span>. The most common
          serious one is <span className="text-foreground font-medium">atrial fibrillation (AF)</span>.
        </p>
        <div className="grid gap-4 md:grid-cols-3 not-prose pt-2">
          {[
            { stat: "33M+", label: "people worldwide live with AF — 2.7M in the US alone." },
            { stat: "5×", label: "the risk of stroke for someone with untreated AF." },
            { stat: "1 in 3", label: "AF cases go undiagnosed because symptoms come and go." },
          ].map((s) => (
            <div key={s.stat} className="rounded-xl border border-border bg-card p-6">
              <div className="font-display text-4xl font-semibold text-primary">{s.stat}</div>
              <p className="mt-3 text-base text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
        <p>
          For about <span className="text-foreground font-medium">1 in 5</span> AF-related stroke
          patients, the stroke is the <em>first</em> sign they ever had AF. That is the gap we
          want to help close.
        </p>
      </Section>

      {/* Cause */}
      <Section eyebrow="The cause" title="A heartbeat has a shape. Arrhythmias bend that shape in tell-tale ways.">
        <p>
          Every normal beat draws the same little signature on an ECG — a small bump called
          the <span className="text-foreground font-medium">P wave</span>, a tall spike called the{" "}
          <span className="text-foreground font-medium">QRS complex</span>, and a recovery hump
          called the <span className="text-foreground font-medium">T wave</span>.
        </p>
        <div className="rounded-2xl border border-border bg-card overflow-hidden">
          <img src={ecgStrip.url} alt="Annotated ECG strip showing P, QRS, and T waves with detected R-peaks." className="w-full" />
          <div className="px-5 py-3 text-sm text-muted-foreground border-t border-border">
            A real ECG strip processed by CardioScope, with every R-peak (the tall spike) detected automatically.
          </div>
        </div>
        <p>
          When a beat fires early, comes from the wrong chamber, or skips a P wave, that
          signature changes. Doctors use those changes to identify arrhythmias — and so does
          CardioScope, beat by beat.
        </p>
      </Section>

      {/* Solution */}
      <Section eyebrow="Our solution" title="A pipeline that turns a noisy ECG into one of five clinical classes." id="solution">
        <p>
          We followed the <span className="text-foreground font-medium">AAMI EC57</span> standard
          — the official rulebook for evaluating arrhythmia detectors — which groups every
          heartbeat into five clinical categories:
        </p>
        <div className="grid gap-3 md:grid-cols-5 not-prose">
          {[
            { k: "N", t: "Normal" },
            { k: "S", t: "Supraventricular (early atrial)" },
            { k: "V", t: "Ventricular (PVC)" },
            { k: "F", t: "Fusion beat" },
            { k: "Q", t: "Paced / unknown" },
          ].map((c) => (
            <div key={c.k} className="rounded-lg border border-border bg-card p-4">
              <div className="font-display text-2xl font-semibold text-accent">{c.k}</div>
              <div className="mt-1 text-sm text-muted-foreground">{c.t}</div>
            </div>
          ))}
        </div>
        <p>
          CardioScope takes a raw ECG recording, cleans it, finds every heartbeat, and assigns
          each one to one of those five classes — automatically.
        </p>
      </Section>

      {/* Thesis — the headline */}
      <Section
        eyebrow="The thesis"
        title="Most ECG-AI projects report 99% accuracy. That number is almost always misleading."
        id="thesis"
      >
        <p>
          Search "ECG arrhythmia machine learning" and you'll find dozens of projects bragging
          about <span className="text-foreground font-medium">99% accuracy</span>. There's a
          quiet trick behind most of them — and explaining it is the whole point of CardioScope.
        </p>
        <p>
          The trick is called <span className="text-foreground font-medium">intra-patient</span>
          {" "}evaluation. You take every heartbeat from every patient, shuffle them, and split
          into training and testing sets. The problem: the <em>same person's</em> heartbeats
          end up on both sides. The model isn't learning "what an abnormal beat looks like" —
          it's partly memorising <em>this specific person's</em> beats and then being graded on
          more beats from that same person. Of course it scores 99%.
        </p>
        <p>
          The honest way — defined by{" "}
          <span className="text-foreground font-medium">de Chazal et al. (2004)</span> and the
          AAMI standard — is called <span className="text-foreground font-medium">inter-patient</span>
          {" "}evaluation. You train on one group of patients and test on a completely different
          group. Now the model has to generalise to a heart it has never seen — which is the
          only thing that matters if you ever want to screen a real person.
        </p>

        <div className="rounded-2xl border border-border bg-card overflow-hidden">
          <img
            src={interVsIntra.url}
            alt="Bar chart comparing intra-patient and inter-patient accuracy, macro-F1, and S-class sensitivity."
            className="w-full"
          />
          <div className="px-5 py-3 text-sm text-muted-foreground border-t border-border">
            Same model, same data, two ways of grading it. The honest grading loses ~10 points of S-class sensitivity.
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 not-prose pt-2">
          <div className="rounded-xl border border-border bg-card p-6">
            <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Intra-patient (leaky)</div>
            <div className="mt-3 font-display text-3xl text-foreground">98.4% <span className="text-base font-normal text-muted-foreground">accuracy</span></div>
            <div className="mt-1 text-muted-foreground">Macro-F1 0.959 · S-sensitivity 81%</div>
            <p className="mt-4 text-sm text-muted-foreground">What most students report. The model has seen this person before.</p>
          </div>
          <div className="rounded-xl border border-primary/40 bg-card p-6 shadow-pulse">
            <div className="text-xs uppercase tracking-[0.2em] text-primary">Inter-patient (honest)</div>
            <div className="mt-3 font-display text-3xl text-foreground">96.0% <span className="text-base font-normal text-muted-foreground">accuracy</span></div>
            <div className="mt-1 text-muted-foreground">Macro-F1 0.901 · S-sensitivity 71%</div>
            <p className="mt-4 text-sm text-muted-foreground">What CardioScope reports. The model has never seen this patient.</p>
          </div>
        </div>

        <p>
          The accuracy barely moved — but the macro-F1 dropped, and the model lost almost
          <span className="text-foreground font-medium"> ten points </span>
          of sensitivity on the trickiest class. That gap is the truth almost no one talks about,
          and showing it cleanly is what CardioScope is for.
        </p>
      </Section>

      {/* How */}
      <Section eyebrow="How we did it" title="A classic biomedical signal-processing pipeline, written from scratch." id="how">
        <ol className="not-prose space-y-4">
          {[
            { n: "01", t: "Preprocess", d: "Band-pass filter (0.5–40 Hz, zero-phase) strips baseline drift and high-frequency noise, then normalises the signal." },
            { n: "02", t: "Detect every heartbeat", d: "A Pan–Tompkins (1985) detector finds every R-peak — the tall spike — with 97.4% sensitivity against ground truth." },
            { n: "03", t: "Segment & measure rhythm", d: "We cut a fixed window around each R-peak and measure the gaps between beats (RR intervals) to catch early or late beats." },
            { n: "04", t: "Turn each beat into 37 numbers", d: "Rhythm features + shape features — interpretable, so the model can explain why it flagged a beat." },
            { n: "05", t: "Classify with a Random Forest", d: "A balanced Random Forest sorts each beat into N / S / V / F / Q under both evaluation protocols." },
            { n: "06", t: "Evaluate the honest way", d: "Per-class sensitivity and F1 on patients the model has never seen — the only number that means anything in the real world." },
          ].map((s) => (
            <li key={s.n} className="flex gap-5 rounded-xl border border-border bg-card p-5">
              <div className="font-display text-2xl text-primary shrink-0">{s.n}</div>
              <div>
                <div className="font-display text-xl text-foreground">{s.t}</div>
                <p className="mt-1 text-muted-foreground">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
        <p>
          The whole pipeline runs end-to-end on the{" "}
          <span className="text-foreground font-medium">MIT-BIH Arrhythmia Database</span> from
          PhysioNet — the gold-standard benchmark dataset used in the published literature.
        </p>
      </Section>

      {/* Why useful */}
      <Section eyebrow="Why this is useful" title="Two audiences. One message: trust the number, or don't use the model.">
        <div className="grid gap-4 md:grid-cols-2 not-prose">
          <div className="rounded-xl border border-border bg-card p-6">
            <div className="font-display text-xl text-foreground">For students & builders</div>
            <p className="mt-2 text-muted-foreground">
              A clean, readable reference for what an honest ECG-AI project looks like — every
              module does one job, every parameter is sourced, every claim is reproducible from
              a single command.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6">
            <div className="font-display text-xl text-foreground">For everyone else</div>
            <p className="mt-2 text-muted-foreground">
              A reminder that "99% accurate" headlines about medical AI usually hide a different
              question: <em>accurate on whom?</em> If the model has never seen a heart like
              yours, that number doesn't apply to you.
            </p>
          </div>
        </div>
        <p className="text-sm italic">
          Screening &amp; awareness aid — not a medical device. CardioScope is a learning
          project, not a diagnosis.
        </p>
      </Section>

      {/* Footer */}
      <footer className="border-t border-border/60 py-12">
        <div className="mx-auto max-w-5xl px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="font-display text-lg font-semibold flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-primary animate-pulse-dot" />
              CardioScope
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              A passion project by Avaneesh Manikandan & Devaj Vohra — Irvington High School, 2026.
            </p>
          </div>
          <div className="text-sm text-muted-foreground">
            Built on MIT-BIH · AAMI EC57 · de Chazal et al. (2004)
          </div>
        </div>
      </footer>
    </main>
  );
}
