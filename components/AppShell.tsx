"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Activity, BarChart3, Bell, Box, ChevronDown, ChevronLeft, ChevronRight,
  CircleUserRound, CloudRain, Command, Gauge, Map, Menu, Search, Settings,
  ShieldCheck, SlidersHorizontal, Users, Wrench, X
} from "lucide-react";

const nav = [
  { label: "Command Center", href: "/dashboard", icon: Gauge },
  { label: "Infrastructure", href: "/infrastructure", icon: Box },
  { label: "Incidents", href: "/incidents", icon: Activity },
  { label: "Failure Intelligence", href: "/failure-chain", icon: SlidersHorizontal },
  { label: "Repair Truth", href: "/repair", icon: Wrench },
  { label: "Climate Simulator", href: "/climate", icon: CloudRain },
  { label: "Budget Impact", href: "/budget", icon: BarChart3 },
  { label: "AI Intelligence", href: "/ai", icon: ShieldCheck },
  { label: "Evidence & Audit", href: "/evidence", icon: Search },
  { label: "City Map", href: "/map", icon: Map },
];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#080D18] text-[#F8FAFC]">
      <aside className={`fixed inset-y-0 left-0 z-40 flex flex-col border-r border-[#26354A] bg-[#0D1423] transition-all ${collapsed ? "w-[76px]" : "w-[244px]"} ${mobileOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}>
        <div className="flex h-16 items-center border-b border-[#26354A] px-4">
          <Link href="/" className="flex items-center gap-3 overflow-hidden">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-sm font-bold text-[#38BDF8]">RX</div>
            {!collapsed && <div><div className="text-sm font-bold tracking-[.14em]">RESQGRID</div><div className="text-[9px] tracking-[.28em] text-[#38BDF8]">X INTELLIGENCE</div></div>}
          </Link>
          <button onClick={() => setMobileOpen(false)} className="ml-auto lg:hidden"><X size={18}/></button>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {nav.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
            return <Link key={item.href} href={item.href} title={collapsed ? item.label : undefined} className={`flex h-10 items-center gap-3 rounded-lg px-3 text-sm transition ${active ? "border border-[#38BDF8]/20 bg-[#38BDF8]/10 text-[#7DD3FC]" : "text-[#94A3B8] hover:bg-white/[.04] hover:text-white"}`}>
              <Icon size={18} className="shrink-0"/>{!collapsed && <span className="truncate">{item.label}</span>}
            </Link>;
          })}
        </nav>
        <div className="border-t border-[#26354A] p-3">
          <Link href="/users" className="flex h-10 items-center gap-3 rounded-lg px-3 text-sm text-[#94A3B8] hover:bg-white/[.04]"><Users size={18}/>{!collapsed && "User Management"}</Link>
          <Link href="/settings" className="flex h-10 items-center gap-3 rounded-lg px-3 text-sm text-[#94A3B8] hover:bg-white/[.04]"><Settings size={18}/>{!collapsed && "Settings"}</Link>
        </div>
        <button onClick={() => setCollapsed(!collapsed)} className="absolute -right-3 top-[72px] hidden h-6 w-6 place-items-center rounded-full border border-[#26354A] bg-[#111B2D] text-[#94A3B8] lg:grid">
          {collapsed ? <ChevronRight size={14}/> : <ChevronLeft size={14}/>}
        </button>
      </aside>

      <div className={`transition-all ${collapsed ? "lg:pl-[76px]" : "lg:pl-[244px]"}`}>
        <header className="sticky top-0 z-30 flex h-16 items-center border-b border-[#26354A] bg-[#080D18]/95 px-4 backdrop-blur md:px-6">
          <button onClick={() => setMobileOpen(true)} className="mr-3 lg:hidden"><Menu size={20}/></button>
          <button className="hidden h-9 w-full max-w-[420px] items-center gap-2 rounded-lg border border-[#26354A] bg-[#111B2D] px-3 text-left text-sm text-[#94A3B8] md:flex">
            <Search size={16}/><span>Search assets, incidents, records...</span><span className="ml-auto flex items-center gap-1 rounded border border-[#26354A] px-1.5 py-0.5 text-[10px]"><Command size={10}/> K</span>
          </button>
          <div className="ml-auto flex items-center gap-2">
            <button className="relative grid h-9 w-9 place-items-center rounded-lg border border-[#26354A] text-[#94A3B8] hover:text-white"><Bell size={17}/><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#ef4444]"/></button>
            <Link href="/settings" className="flex items-center gap-2 rounded-lg border border-[#26354A] px-2 py-1.5">
              <div className="grid h-7 w-7 place-items-center rounded-md bg-[#38BDF8]/15 text-[#38BDF8]"><CircleUserRound size={16}/></div>
              <div className="hidden text-xs md:block"><div className="font-medium">Alex Morgan</div><div className="text-[10px] text-[#94A3B8]">Infrastructure Manager</div></div>
              <ChevronDown size={14} className="text-[#94A3B8]"/>
            </Link>
          </div>
        </header>
        <main>{children}</main>
      </div>
    </div>
  );
}
