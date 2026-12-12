"use client";

import AppShell from "@/components/AppShell";
import { kpis, assets, trend } from "@/lib/data";
import { Activity, AlertTriangle, ArrowUpRight, Box, CheckCircle2, CircleDollarSign, Clock3, Search, Wrench } from "lucide-react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const iconMap = { assets: Box, incident: Activity, risk: AlertTriangle, verify: CheckCircle2, repeat: Wrench, budget: CircleDollarSign };

export default function DashboardPage() {
  return <AppShell>
    <div className="p-4 md:p-6">
      <div className="flex items-center justify-between">
        <div><div className="flex items-center gap-2 text-xs text-[#94A3B8]"><span>Command Center</span><span>/</span><span className="text-[#38BDF8]">Live overview</span></div><h1 className="mt-2 text-2xl font-semibold">City Infrastructure Health</h1></div>
        <div className="flex gap-2"><button className="rounded-lg border border-[#26354A] px-3 py-2 text-xs text-[#94A3B8]">Last 30 days</button><button className="grid h-9 w-9 place-items-center rounded-lg border border-[#26354A] text-[#94A3B8]"><Search size={15}/></button></div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-6">
        {kpis.map((k) => { const Icon = iconMap[k.icon as keyof typeof iconMap]; return <div key={k.label} className="card p-4"><div className="flex items-center justify-between"><span className="text-xs text-[#94A3B8]">{k.label}</span><Icon size={16} style={{color:k.color}}/></div><div className="mt-3 text-2xl font-semibold">{k.value}</div><div className="mt-2 flex items-center gap-1 text-[10px] text-[#94A3B8]"><span style={{color:k.color}}>●</span>{k.change}</div></div>; })}
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-[1.5fr_.8fr]">
        <div className="card p-5"><div className="flex items-center justify-between"><div><h2 className="text-sm font-semibold">Infrastructure health trend</h2><p className="mt-1 text-xs text-[#94A3B8]">Incidents versus completed repairs</p></div><span className="rounded border border-[#22C55E]/20 bg-[#22C55E]/10 px-2 py-1 text-[10px] text-[#22C55E]">Synthetic demo</span></div>
          <div className="mt-5 h-[260px]"><ResponsiveContainer width="100%" height="100%"><AreaChart data={trend}><defs><linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#38BDF8" stopOpacity={.28}/><stop offset="95%" stopColor="#38BDF8" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="#26354A" strokeDasharray="3 3" vertical={false}/><XAxis dataKey="month" stroke="#64748B" tickLine={false} axisLine={false} fontSize={11}/><YAxis stroke="#64748B" tickLine={false} axisLine={false} fontSize={11}/><Tooltip contentStyle={{background:"#111B2D",border:"1px solid #26354A",borderRadius:"8px",fontSize:"12px"}}/><Area type="monotone" dataKey="incidents" stroke="#38BDF8" fill="url(#c)" strokeWidth={2}/><Area type="monotone" dataKey="repairs" stroke="#22C55E" fill="transparent" strokeWidth={2}/></AreaChart></ResponsiveContainer></div>
        </div>
        <div className="card p-5"><h2 className="text-sm font-semibold">Active incident distribution</h2><div className="mt-5 space-y-4">{[["Roads",14,"#38BDF8"],["Drainage",12,"#6366F1"],["Bridges",8,"#F59E0B"],["Water",7,"#22C55E"],["Streetlights",6,"#94A3B8"]].map(([name,value,color]) => <div key={name as string}><div className="mb-2 flex justify-between text-xs"><span className="text-[#94A3B8]">{name}</span><span>{value}</span></div><div className="h-1.5 rounded-full bg-[#26354A]"><div className="h-full rounded-full" style={{width:`${Number(value)*5}%`,background:String(color)}}/></div></div>)}</div></div>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-[1.35fr_.65fr]">
        <div className="card overflow-hidden"><div className="flex items-center justify-between border-b border-[#26354A] px-5 py-4"><div><h2 className="text-sm font-semibold">Critical assets</h2><p className="mt-1 text-xs text-[#94A3B8]">Requires operational review</p></div><button className="text-xs text-[#38BDF8]">View all</button></div>
          <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="text-[10px] uppercase tracking-wider text-[#94A3B8]"><tr><th className="px-5 py-3">Asset</th><th className="px-5 py-3">Category</th><th className="px-5 py-3">Condition</th><th className="px-5 py-3">Risk</th><th className="px-5 py-3"></th></tr></thead><tbody>{assets.map((a) => <tr key={a.id} className="border-t border-[#26354A]/70"><td className="px-5 py-3"><div className="font-medium">{a.name}</div><div className="mt-0.5 text-[10px] text-[#94A3B8]">{a.id}</div></td><td className="px-5 py-3 text-[#94A3B8]">{a.category}</td><td className="px-5 py-3">{a.condition}</td><td className="px-5 py-3"><span className={`rounded-full px-2 py-1 text-[10px] ${a.risk==="Critical"||a.risk==="High"?"bg-[#EF4444]/10 text-[#F87171]":"bg-[#F59E0B]/10 text-[#FBBF24]"}`}>{a.risk}</span></td><td className="px-5 py-3"><ArrowUpRight size={14} className="text-[#94A3B8]"/></td></tr>)}</tbody></table></div>
        </div>
        <div className="card p-5"><h2 className="text-sm font-semibold">AI-generated insights</h2><p className="mt-1 text-xs text-[#94A3B8]">Evidence-backed recommendations</p><div className="mt-4 space-y-3"><div className="rounded-lg border border-[#EF4444]/20 bg-[#EF4444]/5 p-3"><div className="flex items-center gap-2 text-xs font-medium text-[#F87171]"><AlertTriangle size={14}/>Immediate attention</div><p className="mt-2 text-xs leading-5 text-[#CBD5E1]">Central Drain D-12 shows recurrence across 3 recent incidents.</p></div><div className="rounded-lg border border-[#38BDF8]/20 bg-[#38BDF8]/5 p-3"><div className="flex items-center gap-2 text-xs font-medium text-[#7DD3FC]"><Clock3 size={14}/>Verification due</div><p className="mt-2 text-xs leading-5 text-[#CBD5E1]">9 repair interventions await authorized field review.</p></div></div></div>
      </div>
    </div>
  </AppShell>;
}
