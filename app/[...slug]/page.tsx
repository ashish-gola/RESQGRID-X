import AppShell from "@/components/AppShell";
import { assets } from "@/lib/data";
import { ArrowRight, CheckCircle2, CloudRain, Search } from "lucide-react";
import { Suspense } from "react";

const titles: Record<string,string> = {
  infrastructure:"Infrastructure Explorer", incidents:"Incident Management", "failure-chain":"Failure Chain Intelligence",
  repair:"Repair Truth Engine", climate:"Climate Stress Simulator", budget:"Budget vs Impact Simulator",
  ai:"AI Intelligence Center", evidence:"Evidence & Audit Center", map:"Interactive City Map",
  users:"User Management", settings:"Settings", passport:"Infrastructure Asset Passport", reports:"Analytics & Reports"
};

export function generateStaticParams() {
  return Object.keys(titles).map((slug) => ({ slug: [slug] }));
}

export default function ModulePage({ params }: { params: Promise<{slug:string[]}> }) {
  return <Suspense fallback={<AppShell><div className="p-6 text-sm text-[#94A3B8]">Loading module...</div></AppShell>}><ModuleContent params={params}/></Suspense>;
}

async function ModuleContent({ params }: { params: Promise<{slug:string[]}> }) {
  const { slug } = await params;
  const key = slug[0] || "infrastructure";
  const title = titles[key] || "RESQGRID Module";

  return <AppShell><div className="p-4 md:p-6">
    <div className="flex items-center gap-2 text-xs text-[#94A3B8]"><span>Operations</span><span>/</span><span className="text-[#38BDF8]">{title}</span></div>
    <div className="mt-2 flex items-center justify-between"><h1 className="text-2xl font-semibold">{title}</h1><span className="rounded border border-[#38BDF8]/20 bg-[#38BDF8]/10 px-2 py-1 text-[10px] text-[#38BDF8]">SYNTHETIC DEMO</span></div>
    {key === "map" ? <MapView /> : key === "climate" ? <ClimateView /> : key === "budget" ? <BudgetView /> : key === "repair" ? <RepairView /> : key === "failure-chain" ? <FailureView /> : key === "ai" ? <AIView /> : <StandardView title={title} keyName={key}/>}
  </div></AppShell>;
}

function Stat({label,value}:{label:string;value:string}) {
  return <div className="card p-4"><div className="text-xs text-[#94A3B8]">{label}</div><div className="mt-2 text-2xl font-semibold">{value}</div></div>;
}

function StandardView({title,keyName}:{title:string;keyName:string}) {
  return <>
    <div className="mt-5 grid gap-3 sm:grid-cols-3"><Stat label={keyName==="users"?"Active users":"Records"} value={keyName==="users"?"18":"128"} /><Stat label="This month" value={keyName==="users"?"5 new":"32"} /><Stat label="Requires review" value="9"/></div>
    <div className="mt-4 grid gap-4 xl:grid-cols-[1.4fr_.6fr]">
      <div className="card overflow-hidden"><div className="flex h-14 items-center gap-3 border-b border-[#26354A] px-4"><div className="flex h-9 flex-1 items-center gap-2 rounded-lg border border-[#26354A] bg-[#080D18] px-3 text-xs text-[#94A3B8]"><Search size={14}/>Search {title.toLowerCase()}</div><button className="rounded-lg bg-[#38BDF8] px-3 py-2 text-xs font-semibold text-[#08111f]">Add new</button></div>
        <table className="w-full text-left text-sm"><thead className="text-[10px] uppercase text-[#94A3B8]"><tr><th className="px-4 py-3">Name</th><th className="px-4 py-3">Category</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Updated</th></tr></thead><tbody>{assets.map((a,i)=><tr key={a.id} className="border-t border-[#26354A]/70"><td className="px-4 py-3"><div>{a.name}</div><div className="text-[10px] text-[#94A3B8]">{a.id}</div></td><td className="px-4 py-3 text-[#94A3B8]">{a.category}</td><td className="px-4 py-3"><span className="rounded-full bg-[#22C55E]/10 px-2 py-1 text-[10px] text-[#22C55E]">{i%3===0?"Active":"Monitoring"}</span></td><td className="px-4 py-3 text-xs text-[#94A3B8]">{i+2}h ago</td></tr>)}</tbody></table>
      </div>
      <div className="card p-5"><h2 className="text-sm font-semibold">Activity</h2><div className="mt-4 space-y-4">{["Evidence uploaded","Inspection submitted","Risk status recalculated"].map((x,i)=><div key={x} className="flex gap-3"><div className="mt-1 h-2 w-2 rounded-full bg-[#38BDF8]"/><div><p className="text-xs">{x}</p><p className="mt-1 text-[10px] text-[#94A3B8]">{i+1} hour(s) ago</p></div></div>)}</div></div>
    </div>
  </>;
}

function MapView() {
  return <div className="mt-5 grid h-[650px] overflow-hidden rounded-xl border border-[#26354A] md:grid-cols-[1fr_300px]"><div className="grid-lines relative bg-[#0B1322]">{[[28,32],[51,44],[71,25],[62,68],[34,72],[78,54],[43,57]].map(([l,t],i)=><div key={i} className="absolute h-3 w-3 rounded-full border-2 border-[#38BDF8] bg-[#080D18] shadow-[0_0_12px_#38BDF8]" style={{left:`${l}%`,top:`${t}%`}}/>)}<div className="absolute inset-x-[8%] top-[48%] h-px rotate-12 bg-[#38BDF8]/25"/><div className="absolute bottom-4 left-4 rounded-lg border border-[#26354A] bg-[#111B2D]/95 p-3 text-xs"><b>Demo city map</b><p className="mt-1 text-[#94A3B8]">Coordinates are synthetic</p></div></div><div className="border-l border-[#26354A] bg-[#111B2D] p-5"><h2 className="text-sm font-semibold">Selected asset</h2><div className="mt-4 rounded-lg border border-[#26354A] p-4"><b className="text-sm">Central Drain D-12</b><p className="mt-1 text-xs text-[#94A3B8]">DR-0712 · Drainage</p><div className="mt-4 grid grid-cols-2 gap-2 text-xs"><span className="text-[#94A3B8]">Condition</span><b>Poor</b><span className="text-[#94A3B8]">Risk</span><b className="text-[#EF4444]">Critical</b></div></div></div></div>;
}

function ClimateView() {
  return <div className="mt-5 grid gap-4 lg:grid-cols-[350px_1fr]"><div className="card p-5"><h2 className="text-sm font-semibold">Scenario inputs</h2>{["Rainfall intensity","Temperature","Traffic load","Drainage condition","Asset condition"].map((x,i)=><label key={x} className="mt-5 block text-xs text-[#94A3B8]">{x}<input type="range" defaultValue={[78,45,68,42,55][i]} className="mt-2 w-full accent-[#38BDF8]"/></label>)}<button className="mt-6 flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#38BDF8] text-sm font-semibold text-[#08111f]"><CloudRain size={16}/>Run hypothetical scenario</button></div><div className="card p-5"><div className="flex justify-between"><h2 className="text-sm font-semibold">Extreme rainfall estimate</h2><span className="text-[10px] text-[#F59E0B]">HYPOTHETICAL</span></div><div className="mt-6 grid gap-4 sm:grid-cols-3"><Stat label="Projected vulnerability" value="72%"/><Stat label="Likely impact" value="High"/><Stat label="Confidence basis" value="Moderate"/></div><div className="mt-5 rounded-lg border border-[#F59E0B]/20 bg-[#F59E0B]/5 p-4 text-xs leading-6 text-[#CBD5E1]">Estimate uses rainfall, drainage condition and observed asset condition. It is not a certified engineering prediction.</div></div></div>;
}

function BudgetView() {
  return <div className="mt-5 grid gap-4 lg:grid-cols-[350px_1fr]"><div className="card p-5"><h2 className="text-sm font-semibold">Planning assumptions</h2><label className="mt-5 block text-xs text-[#94A3B8]">Available budget<input className="mt-2 h-10 w-full rounded-lg border border-[#26354A] bg-[#080D18] px-3" defaultValue="$4,800,000"/></label>{["Risk priority","Estimated cost","Coverage"].map(x=><label key={x} className="mt-4 block text-xs text-[#94A3B8]">{x}<input type="range" defaultValue="65" className="mt-2 w-full accent-[#38BDF8]"/></label>)}<button className="mt-6 h-10 w-full rounded-lg bg-[#38BDF8] text-sm font-semibold text-[#08111f]">Compare strategies</button></div><div className="card p-5"><h2 className="text-sm font-semibold">Maintenance strategy comparison</h2><div className="mt-5 space-y-3">{[["Risk-first","78%","$4.2M"],["Balanced","71%","$3.8M"],["Cost-efficient","64%","$2.9M"]].map(x=><div key={x[0]} className="grid grid-cols-[120px_1fr_70px] items-center gap-3 rounded-lg border border-[#26354A] p-3 text-xs"><b>{x[0]}</b><div className="h-2 rounded-full bg-[#26354A]"><div className="h-full rounded-full bg-[#38BDF8]" style={{width:x[1]}}/></div><span className="text-right text-[#94A3B8]">{x[2]}</span></div>)}</div></div></div>;
}

function RepairView() {
  return <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_320px]"><div className="card p-5"><div className="flex items-center justify-between"><h2 className="text-sm font-semibold">Repair intervention · RP-2024-118</h2><span className="rounded-full bg-[#F59E0B]/10 px-2 py-1 text-[10px] text-[#FBBF24]">Pending verification</span></div><div className="mt-5 grid gap-3 sm:grid-cols-2">{["Before repair","After repair"].map((x,i)=><div key={x} className="relative aspect-video overflow-hidden rounded-lg border border-[#26354A] bg-[#080D18]"><div className="absolute inset-0 bg-[linear-gradient(135deg,#26354A_25%,transparent_25%,transparent_75%,#26354A_75%)] bg-[size:32px_32px] opacity-40"/><div className="absolute bottom-3 left-3 rounded bg-[#080D18]/80 px-2 py-1 text-[10px]">{x}</div></div>)}</div><div className="mt-5 grid gap-3 sm:grid-cols-3"><Stat label="Contractor" value="CivicWorks"/><Stat label="Repair date" value="Jul 18"/><Stat label="Inspection" value="Submitted"/></div></div><div className="card p-5"><h2 className="text-sm font-semibold">Authorized verification</h2><textarea className="mt-4 h-28 w-full resize-none rounded-lg border border-[#26354A] bg-[#080D18] p-3 text-xs" placeholder="Verification comments"/><button className="mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#22C55E] text-sm font-semibold text-[#08111f]"><CheckCircle2 size={15}/>Verify repair</button><button className="mt-2 h-10 w-full rounded-lg border border-[#EF4444]/30 text-sm text-[#F87171]">Reject and reopen</button></div></div>;
}

function FailureView() {
  return <div className="mt-5 grid h-[580px] gap-4 lg:grid-cols-[1fr_300px]"><div className="card grid-lines relative"><div className="absolute left-[12%] top-[55%] rounded-lg border border-[#38BDF8]/30 bg-[#111B2D] px-4 py-3 text-xs">Blocked Drain</div><ArrowRight className="absolute left-[31%] top-[57%] text-[#94A3B8]" size={18}/><div className="absolute left-[38%] top-[55%] rounded-lg border border-[#6366F1]/30 bg-[#111B2D] px-4 py-3 text-xs">Waterlogging</div><ArrowRight className="absolute left-[57%] top-[57%] text-[#94A3B8]" size={18}/><div className="absolute left-[64%] top-[55%] rounded-lg border border-[#F59E0B]/30 bg-[#111B2D] px-4 py-3 text-xs">Road Deterioration</div><div className="absolute bottom-5 left-5 text-[10px] text-[#94A3B8]">Relationship hypothesis · Requires engineer approval</div></div><div className="card p-5"><h2 className="text-sm font-semibold">Evidence confidence</h2><div className="mt-5 text-3xl font-semibold">Moderate</div><p className="mt-2 text-xs leading-5 text-[#94A3B8]">Supporting records exist, but causality is not established.</p><button className="mt-6 h-10 w-full rounded-lg bg-[#38BDF8] text-sm font-semibold text-[#08111f]">Submit for approval</button></div></div>;
}

function AIView() {
  return <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_340px]"><div className="card p-5"><div className="flex items-center justify-between"><h2 className="text-sm font-semibold">Recommendation workspace</h2><span className="text-[10px] text-[#22C55E]">6 agents available</span></div><div className="mt-5 rounded-lg border border-[#26354A] p-4"><h3 className="text-sm font-semibold">Prioritize Drain D-12 for inspection</h3><p className="mt-2 text-xs leading-6 text-[#94A3B8]">The asset has repeated waterlogging records and three unresolved related incidents in the last 90 days.</p><div className="mt-4 flex gap-2"><span className="rounded bg-[#38BDF8]/10 px-2 py-1 text-[10px] text-[#38BDF8]">Asset evidence</span><span className="rounded bg-[#6366F1]/10 px-2 py-1 text-[10px] text-[#A5B4FC]">Pattern evidence</span></div></div></div><div className="card p-5"><h2 className="text-sm font-semibold">Human review</h2><div className="mt-5 space-y-3"><div className="rounded-lg border border-[#26354A] p-3 text-xs"><b>Recommendation</b><p className="mt-2 text-[#94A3B8]">Field inspection within 48 hours.</p></div><button className="h-10 w-full rounded-lg bg-[#22C55E] text-sm font-semibold text-[#08111f]">Approve</button></div></div></div>;
}
