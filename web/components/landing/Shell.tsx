"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { CrashMark, Logo } from "@/components/brand";
import { useWindowProgress } from "./progress";

const STEPS = [
  { n: "01", title: "It explores", text: "First it visits every page, form and button, and draws a map of your app. No setup and no code." },
  { n: "02", title: "It tries to break it", text: "Four AI testers go in: a hacker, an impatient user, a confused grandparent and a back-door tester. They type -5, double-click Pay and send empty forms." },
  { n: "03", title: "It only shows proof", text: "A problem only counts if it breaks twice, each time in a fresh browser. Every bug comes with a screenshot, the steps, and what it costs you in ₹." },
  { n: "04", title: "You fix it. It checks again.", text: "Copy the fix into your AI, press Check if fixed, and watch it turn green. Then you know it's safe to release." },
];

/** The landing page around a 3D scene: fixed canvas behind, five scroll steps in front. */
export default function LandingShell({ scene, concept }: { scene: ReactNode; concept: "city" | "xray" }) {
  useWindowProgress();
  const [webgl, setWebgl] = useState<boolean | null>(null);
  useEffect(() => {
    const ok = !!document.createElement("canvas").getContext("webgl2");
    const t = setTimeout(() => setWebgl(ok), 0);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="relative bg-bg text-ink">
      <div className="fixed inset-0 z-0">
        {webgl === false
          ? <div className="lab-grid h-full w-full bg-[radial-gradient(ellipse_at_70%_40%,#2a2300,transparent_60%)]" />
          : webgl && scene}
      </div>
      {/* keeps the words readable over the 3D */}
      <div className="pointer-events-none fixed inset-y-0 left-0 z-[1] w-[58%] bg-gradient-to-r from-bg via-bg/75 to-transparent" />

      <header className="fixed inset-x-0 top-0 z-20 flex items-center justify-between px-8 py-5">
        <Logo />
        <div className="flex items-center gap-2">
          <div className="mr-3 flex border border-line2 bg-bg/70 font-mono text-[10.5px] uppercase tracking-widest backdrop-blur">
            {(["city", "xray"] as const).map((c) => (
              <Link key={c} href={`/landing/${c}`} className={`px-3 py-1.5 ${concept === c ? "bg-hz text-black" : "text-dim hover:text-ink"}`}>
                {c === "city" ? "B · City" : "C · X-ray"}
              </Link>
            ))}
          </div>
          <Link href="/app" className="btn bg-bg/70 backdrop-blur">Open the lab</Link>
        </div>
      </header>

      <main className="relative z-10">
        <section className="flex min-h-screen items-center px-8 md:px-16">
          <div className="max-w-3xl">
            <div className="code"><span className="text-hz">■</span> Crash test lab for AI-built apps</div>
            <h1 className="mt-5 font-display text-[clamp(52px,7.4vw,112px)] font-extrabold uppercase leading-[0.86] tracking-tight">
              AI built your app.<br /><span className="text-hz">Our AI breaks it</span><br />before your users do.
            </h1>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink/75">
              Paste a link. AI testers explore your app, try to break it the way real people would, and show you only the bugs they can prove.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/app/missions/new" className="btn btn-hz px-6 py-3.5 text-[13px]"><CrashMark size={18} /> Test my app</Link>
              <Link href="/app" className="btn bg-bg/60 px-6 py-3.5 text-[13px] backdrop-blur">See a real test</Link>
            </div>
            <div className="code mt-16 flex items-center gap-2 text-faint"><span className="h-px w-10 bg-line2" /> scroll to watch it work</div>
          </div>
        </section>

        {STEPS.map((s, i) => (
          <section key={s.n} className="flex min-h-screen items-center px-8 md:px-16">
            <div className="max-w-lg">
              <div className="flex items-center gap-3">
                <span className="bg-hz px-2 py-0.5 font-mono text-[12px] font-semibold text-black">{s.n}</span>
                <span className="h-px w-16 bg-hz/50" />
              </div>
              <h2 className="mt-5 font-display text-[clamp(40px,5vw,76px)] font-extrabold uppercase leading-[0.9] tracking-tight">{s.title}</h2>
              <p className="mt-5 text-[17px] leading-relaxed text-ink/75">{s.text}</p>
              {i === STEPS.length - 1 && (
                <div className="mt-10 border border-line2 bg-bg/70 p-5 backdrop-blur">
                  <div className="code">On our demo shop</div>
                  <div className="mt-2 flex items-end gap-6">
                    <div className="reading text-6xl">12<span className="text-dim">/12</span></div>
                    <div className="pb-1 text-ink/75">hidden bugs caught,<br />zero false alarms</div>
                  </div>
                  <Link href="/app/missions/new" className="btn btn-hz mt-5 px-6 py-3.5 text-[13px]"><CrashMark size={18} /> Break my app</Link>
                </div>
              )}
            </div>
          </section>
        ))}
      </main>
      <div className="hazard relative z-10 h-2" />
    </div>
  );
}
