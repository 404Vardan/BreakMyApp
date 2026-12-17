import Link from "next/link";
import { CrashMark, Logo } from "@/components/brand";

// Home page: what BreakMyApp is, and the way into the lab.
export default function Home() {
  return (
    <div className="lab-grid relative flex min-h-screen flex-col">
      <div className="hazard h-2" />
      <header className="flex items-center justify-between px-8 py-5">
        <Logo />
        <Link href="/app" className="btn">Open the lab</Link>
      </header>
      <main className="flex flex-1 items-center px-8">
        <div className="max-w-6xl">
          <div className="code"><span className="text-hz">■</span> Crash test lab for AI-built apps</div>
          <h1 className="mt-4 font-display text-[clamp(56px,9vw,128px)] font-extrabold uppercase leading-[0.85] tracking-tight">
            AI built your app.<br /><span className="text-hz">Our AI breaks it</span><br />before your users do.
          </h1>
          <p className="mt-6 max-w-xl text-[17px] text-dim">
            Paste a link. BreakMyApp maps your app, sends in four test dummies, and only reports what breaks twice in fresh browsers,
            with the ₹ impact and a fix prompt for your AI.
          </p>
          <div className="mt-8 flex gap-3">
            <Link href="/app/missions/new" className="btn btn-hz px-6 py-3.5 text-[13px]"><CrashMark size={18} /> Break my app</Link>
            <Link href="/app" className="btn px-6 py-3.5 text-[13px]">See the last run</Link>
          </div>
        </div>
      </main>
      <div className="hazard h-2" />
    </div>
  );
}
