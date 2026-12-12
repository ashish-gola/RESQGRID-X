"use client";

import Link from "next/link";
import { ArrowRight, BrainCircuit, Layers3, Map, ShieldCheck, Activity, Wrench } from "lucide-react";

export default function LandingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080D18] text-[#F8FAFC]">
      <nav className="mx-auto flex h-20 max-w-[1180px] items-center px-6">
        <Link href="/" className="flex items-center gap-3"><div className="grid h-9 w-9 place-items-center rounded-lg border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-sm font-bold text-[#38BDF8]">RX</div><div><div className="text-sm font-bold tracking-[.16em]">RESQGRID</div><div className="text-[8px] tracking-[.35em] text-[#38BDF8]">INFRASTRUCTURE X</div></div></Link>
        <div className="ml-auto hidden items-center gap-8 text-sm text-[#94A3B8] md:flex"><a href="#platform" className="hover:text-white">Platform</a><a href="#modules" className="hover:text-white">Intelligence</a><a href="#architecture" className="hover:text-white">Architecture</a></div>
        <Link href="/login" className="ml-6 rounded-lg border border-[#26354A] px-4 py-2 text-sm hover:bg-white/[.04]">Sign in</Link>
        <Link href="/dashboard" className="ml-2 hidden rounded-lg bg-[#38BDF8] px-4 py-2 text-sm font-semibold text-[#08111f] sm:block">Explore platform</Link>
      </nav>

      <section className="grid-lines relative mx-auto grid min-h-[650px] max-w-[1180px] items-center px-6 lg:grid-cols-[1.05fr_.95fr]">
        <div className="relative z-10 py-20">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/20 bg-[#38BDF8]/5 px-3 py-1.5 text-xs text-[#7DD3FC]"><span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]"/> Urban infrastructure intelligence</div>
          <h1 className="max-w-[680px] text-5xl font-semibold leading-[1.06] tracking-[-.04em] md:text-7xl">Cities should remember every infrastructure failure.</h1>
          <p className="mt-7 max-w-[600px] text-lg leading-8 text-[#94A3B8]">Connect historical asset records, recurring failure intelligence, repair verification and predictive maintenance planning.</p>
          <div className="mt-9 flex flex-wrap gap-3"><Link href="/dashboard" className="flex items-center gap-2 rounded-lg bg-[#38BDF8] px-5 py-3 text-sm font-semibold text-[#08111f]">Explore platform <ArrowRight size={16}/></Link><a href="#platform" className="rounded-lg border border-[#26354A] px-5 py-3 text-sm">Discover intelligence</a></div>
          <div className="mt-12 flex gap-10 text-sm"><div><b className="block text-xl text-white">1,284</b><span className="text-[#94A3B8]">Assets mapped</span></div><div><b className="block text-xl text-white">94.2%</b><span className="text-[#94A3B8]">Evidence coverage</span></div><div><b className="block text-xl text-white">32</b><span className="text-[#94A3B8]">Recurring patterns</span></div></div>
        </div>

        <div className="relative hidden h-[520px] lg:block">
          <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rotate-[30deg] rounded-[44%] border border-[#38BDF8]/15 bg-[#38BDF8]/[.025]" />
          <div className="absolute left-1/2 top-1/2 h-[310px] w-[310px] -translate-x-1/2 -translate-y-1/2 rotate-[15deg] rounded-[38%] border border-[#6366F1]/20" />
          <div className="absolute left-1/2 top-1/2 h-[230px] w-[230px] -translate-x-1/2 -translate-y-1/2 rounded-[30%] border border-[#38BDF8]/30 bg-[#111B2D]/70 shadow-[0_0_80px_rgba(56,189,248,.12)]">
            <div className="absolute inset-8 rounded-[22%] border border-dashed border-[#94A3B8]/30"/>
            <div className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl border border-[#38BDF8]/40 bg-[#080D18] text-[#38BDF8]"><Layers3 size={34}/></div>
          </div>
          {[[18,25],[78,18],[82,72],[20,78],[58,88],[48,8]].map(([left,top], i) => <div key={i} className="absolute h-3 w-3 rounded-full border-2 border-[#38BDF8] bg-[#080D18] shadow-[0_0_16px_#38BDF8]" style={{left:`${left}%`,top:`${top}%`}}/>)}
        </div>
      </section>

      <section id="platform" className="border-y border-[#26354A] bg-[#0D1423]">
        <div className="mx-auto max-w-[1180px] px-6 py-16">
          <p className="text-xs font-semibold uppercase tracking-[.24em] text-[#38BDF8]">Infrastructure challenges</p>
          <h2 className="mt-3 max-w-xl text-3xl font-semibold">Fragmented records make recurring failures inevitable.</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[["01","Failure becomes invisible","Complaints close without institutional memory."],["02","Repairs go unverified","No consistent evidence of lasting effectiveness."],["03","Budgets chase urgency","Investment lacks transparent risk impact."]].map(([n,title,text]) => <div key={n} className="card p-6"><div className="text-xs text-[#38BDF8]">{n}</div><h3 className="mt-6 text-lg font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#94A3B8]">{text}</p></div>)}
          </div>
        </div>
      </section>

      <section id="modules" className="mx-auto max-w-[1180px] px-6 py-20">
        <div className="flex items-end justify-between"><div><p className="text-xs font-semibold uppercase tracking-[.24em] text-[#38BDF8]">Six core modules</p><h2 className="mt-3 text-3xl font-semibold">One connected intelligence system</h2></div></div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[["Memory Passport",BoxIcon,"Trace every asset, incident and repair."],["Failure Chains",Activity,"Investigate recurring patterns and relationships."],["Repair Truth",Wrench,"Verify outcomes with evidence and human review."],["Climate Stress",ShieldCheck,"Model hypothetical vulnerability scenarios."],["Budget Impact",BrainCircuit,"Compare interventions against available budgets."],["Evidence Engine",Map,"Audit recommendations and confidence logic."]].map(([title,Icon,text]) => { const I=Icon as typeof BoxIcon; return <div key={title as string} className="card group p-6 transition hover:-translate-y-1 hover:border-[#38BDF8]/40"><I size={22} className="text-[#38BDF8]"/><h3 className="mt-5 font-semibold">{title as string}</h3><p className="mt-2 text-sm leading-6 text-[#94A3B8]">{text as string}</p></div> })}
        </div>
      </section>

      <footer className="border-t border-[#26354A] px-6 py-8"><div className="mx-auto flex max-w-[1180px] items-center text-xs text-[#94A3B8]"><span>RESQGRID X — Synthetic demonstration platform</span><span className="ml-auto">Remember · Investigate · Verify · Prevent</span></div></footer>
    </main>
  );
}

function BoxIcon(props: {size?: number; className?: string}) { return <Layers3 {...props}/> }
