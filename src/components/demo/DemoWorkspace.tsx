import React, { useState } from 'react';
import {
  ArrowDownLeft, BadgeCheck, Bell, Building2, CalendarDays, Clock,
  ChevronRight, CircleHelp, CreditCard, Download, FileText,
  Home, LayoutDashboard, Menu, Receipt,
  Search, ShieldCheck, Users, Wallet, X,
} from 'lucide-react';
import { UnitSpotLogo } from '../brand/UnitSpotLogo';

type DemoTab = 'overview' | 'members' | 'payments' | 'expenses' | 'reports';

const money = (amount: number) => `MK ${amount.toLocaleString('en-US')}`;

const members = [
  { name: 'Thoko Banda', initials: 'TB', room: 'Room 01', due: 250000, paid: 250000, status: 'Settled' },
  { name: 'Peter Phiri', initials: 'PP', room: 'Room 02', due: 250000, paid: 200000, status: 'Part-paid' },
  { name: 'Grace Mbewe', initials: 'GM', room: 'Room 03', due: 250000, paid: 250000, status: 'Settled' },
  { name: 'Chisomo Zulu', initials: 'CZ', room: 'Room 04', due: 250000, paid: 150000, status: 'Part-paid' },
  { name: 'Daniel Nkhoma', initials: 'DN', room: 'Room 05', due: 250000, paid: 250000, status: 'Settled' },
  { name: 'Ruth Gondwe', initials: 'RG', room: 'Room 06', due: 250000, paid: 150000, status: 'Part-paid' },
];

const payments = [
  { person: 'Thoko Banda', method: 'Airtel Money', reference: 'AM-84•••291', amount: 125000, date: '08 Dec 2026', status: 'Verified' },
  { person: 'Peter Phiri', method: 'TNM Mpamba', reference: 'MP-31•••804', amount: 100000, date: '08 Dec 2026', status: 'Verified' },
  { person: 'Chisomo Zulu', method: 'Cash', reference: 'CASH-006', amount: 75000, date: '07 Dec 2026', status: 'Waiting review' },
  { person: 'Ruth Gondwe', method: 'Bank transfer', reference: 'BK-92•••115', amount: 100000, date: '06 Dec 2026', status: 'Verified' },
];

const expenses = [
  { title: 'ESCOM electricity units', category: 'Electricity', date: '08 Dec 2026', amount: 180000, status: 'Approved' },
  { title: 'Water bill', category: 'Water', date: '06 Dec 2026', amount: 85000, status: 'Approved' },
  { title: 'Common area cleaning', category: 'Cleaning', date: '04 Dec 2026', amount: 55000, status: 'Approved' },
  { title: 'Plumbing repair', category: 'Maintenance', date: '03 Dec 2026', amount: 100000, status: 'Approved' },
];

const nav: { id: DemoTab; label: string; icon: React.ElementType }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'members', label: 'Members', icon: Users },
  { id: 'payments', label: 'Payments', icon: CreditCard },
  { id: 'expenses', label: 'Expenses', icon: Receipt },
  { id: 'reports', label: 'Reports', icon: FileText },
];

function Status({ value }: { value: string }) {
  const good = ['Verified', 'Settled', 'Approved'].includes(value);
  const pending = ['Waiting review', 'Part-paid'].includes(value);
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold ${good ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300' : pending ? 'bg-amber-50 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300' : 'bg-slate-100 text-slate-600'}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${good ? 'bg-emerald-500' : pending ? 'bg-amber-500' : 'bg-slate-400'}`} />
      {value}
    </span>
  );
}

function Metric({ label, value, note, icon: Icon, tone }: {
  label: string; value: string; note: string; icon: React.ElementType; tone: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-[#0D1729] sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{label}</span>
        <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${tone}`}><Icon className="h-4 w-4" /></span>
      </div>
      <div className="mt-3 text-xl font-black tracking-tight text-slate-950 dark:text-white sm:text-2xl">{value}</div>
      <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">{note}</div>
    </div>
  );
}

export const DemoWorkspace: React.FC = () => {
  const [tab, setTab] = useState<DemoTab>('overview');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [showNotice, setShowNotice] = useState(true);

  const heading: Record<DemoTab, { title: string; subtitle: string }> = {
    overview: { title: 'Group overview', subtitle: 'A clear picture of contributions, payments and spending.' },
    members: { title: 'Group members', subtitle: 'See each member’s contribution progress at a glance.' },
    payments: { title: 'Payment records', subtitle: 'Submitted payments stay separate until they are verified.' },
    expenses: { title: 'Group expenses', subtitle: 'Keep approved spending visible and accountable.' },
    reports: { title: 'Financial reports', subtitle: 'A simple summary of the group’s financial position.' },
  };

  const changeTab = (next: DemoTab) => { setTab(next); setMobileMenu(false); };

  return (
    <div className="min-h-screen bg-[#F4F7FC] text-slate-900 antialiased dark:bg-[#070D18] dark:text-slate-100">
      {showNotice && (
        <div className="border-b border-blue-200 bg-blue-50 px-4 py-2.5 text-center text-[11px] font-semibold text-blue-900 dark:border-blue-900/60 dark:bg-blue-950/50 dark:text-emerald-100">
          <span className="inline-flex items-center justify-center gap-2"><ShieldCheck className="h-3.5 w-3.5" /> DEMO MODE · Sample data only · No real payments or personal records</span>
          <button onClick={() => setShowNotice(false)} className="ml-3 inline-flex align-middle opacity-60 hover:opacity-100" aria-label="Dismiss demo notice"><X className="h-3.5 w-3.5" /></button>
        </div>
      )}

      <div className="mx-auto flex min-h-[calc(100vh-40px)] max-w-[1440px]">
        <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white px-4 py-5 dark:border-slate-800 dark:bg-[#0A1221] md:flex">
          <div className="px-2"><UnitSpotLogo size="md" /></div>
          <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50/70 p-3 dark:border-blue-900/50 dark:bg-blue-950/30">
            <div className="text-[9px] font-bold uppercase tracking-[0.16em] text-emerald-600 dark:text-emerald-300">Demo group</div>
            <div className="mt-1 font-bold text-slate-900 dark:text-white">Campus House 06</div>
            <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">Shared accommodation · Rumphi</div>
            <div className="mt-3 flex items-center justify-between text-[10px] text-slate-500"><span>6 members</span><span className="rounded-md bg-white px-2 py-1 font-mono font-bold text-emerald-700 dark:bg-slate-900 dark:text-emerald-300">US-DEMO06</span></div>
          </div>
          <div className="mt-8 px-3 text-[9px] font-bold uppercase tracking-[0.16em] text-slate-400">Workspace</div>
          <nav className="mt-2 space-y-1">
            {nav.map(({ id, label, icon: Icon }) => (
              <button key={id} onClick={() => changeTab(id)} className={`flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-xs font-semibold transition ${tab === id ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'}`}>
                <Icon className="h-4 w-4" />{label}
                {id === 'payments' && <span className={`ml-auto rounded-full px-2 py-0.5 text-[9px] ${tab === id ? 'bg-white/20 text-white' : 'bg-amber-100 text-amber-800'}`}>1</span>}
              </button>
            ))}
          </nav>
          <div className="mt-auto rounded-2xl bg-slate-50 p-3 dark:bg-slate-900/70">
            <div className="flex items-center gap-2"><div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-[10px] font-black text-emerald-700 dark:bg-emerald-900 dark:text-emerald-200">DM</div><div><div className="text-xs font-bold">Demo Manager</div><div className="text-[10px] text-slate-500">Group administrator</div></div></div>
            <div className="mt-3 flex items-center gap-1.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300"><BadgeCheck className="h-3.5 w-3.5" /> Preview workspace</div>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur-xl dark:border-slate-800 dark:bg-[#0A1221]/90 sm:px-7">
            <div className="flex items-center gap-3">
              <button onClick={() => setMobileMenu(!mobileMenu)} className="rounded-xl p-2 hover:bg-slate-100 dark:hover:bg-slate-800 md:hidden" aria-label="Open navigation">{mobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
              <div className="md:hidden"><UnitSpotLogo size="sm" /></div>
              <div className="hidden md:block"><div className="text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-400">Campus House 06</div><div className="text-xs font-bold text-slate-700 dark:text-slate-200">Shared group workspace</div></div>
            </div>
            <div className="flex items-center gap-2 sm:gap-4">
              <span className="hidden items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300 sm:inline-flex"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Demo preview</span>
              <button className="relative rounded-xl p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Notifications"><Bell className="h-4 w-4" /><span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-amber-500" /></button>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-emerald-600 to-green-400 text-[10px] font-black text-white">DM</div>
            </div>
          </header>

          {mobileMenu && <div className="border-b border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-[#0A1221] md:hidden"><div className="grid grid-cols-2 gap-2">{nav.map(({id,label,icon:Icon})=><button key={id} onClick={()=>changeTab(id)} className={`flex min-h-11 items-center gap-2 rounded-xl px-3 text-xs font-semibold ${tab===id?'bg-blue-600 text-white':'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'}`}><Icon className="h-4 w-4"/>{label}</button>)}</div></div>}

          <div className="mx-auto max-w-6xl px-4 py-6 sm:px-7 sm:py-8">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <div><div className="mb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-600 dark:text-emerald-400">UNITSPOT WORKSPACE</div><h1 className="text-2xl font-black tracking-tight text-slate-950 dark:text-white sm:text-3xl">{heading[tab].title}</h1><p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{heading[tab].subtitle}</p></div>
              <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[10px] font-semibold text-slate-500 dark:border-slate-800 dark:bg-[#0D1729] dark:text-slate-300"><CalendarDays className="h-3.5 w-3.5"/> December 2026 <ChevronRight className="h-3 w-3"/></div>
            </div>

            <div className="mb-6 rounded-2xl border border-blue-100 bg-gradient-to-r from-[#064E3B] via-[#047857] to-[#16A34A] p-5 text-white shadow-lg shadow-blue-950/10 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div><div className="text-[10px] font-bold uppercase tracking-[0.16em] text-blue-100">Group collection progress</div><div className="mt-2 text-2xl font-black sm:text-3xl">{money(1250000)} <span className="text-xs font-medium text-blue-100">verified</span></div><div className="mt-1 text-[11px] text-blue-100">of {money(1500000)} contribution target</div></div>
                <div className="rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-right"><div className="text-[9px] font-bold uppercase tracking-wider text-blue-100">Collection rate</div><div className="text-2xl font-black">83.3%</div></div>
              </div>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/20"><div className="h-full w-[83.3%] rounded-full bg-emerald-300"/></div>
              <div className="mt-2 flex justify-between text-[10px] text-blue-100"><span>MK 1.25M collected</span><span>MK 250K remaining</span></div>
            </div>

            {tab === 'overview' && <>
              <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
                <Metric label="Verified contributions" value={money(1250000)} note="Across 6 group members" icon={Wallet} tone="bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300"/>
                <Metric label="Approved expenses" value={money(420000)} note="4 recorded expenses" icon={Receipt} tone="bg-violet-50 text-violet-700 dark:bg-violet-400/10 dark:text-violet-300"/>
                <Metric label="Available balance" value={money(830000)} note="Verified funds less expenses" icon={Building2} tone="bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300"/>
                <Metric label="Awaiting verification" value={money(125000)} note="Not included in available balance" icon={ClockIcon} tone="bg-amber-50 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300"/>
              </div>
              <div className="mt-6 grid gap-5 xl:grid-cols-[1.35fr_1fr]">
                <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0D1729] sm:p-5">
                  <div className="flex items-center justify-between"><div><h2 className="text-sm font-extrabold">Recent payment activity</h2><p className="mt-1 text-[10px] text-slate-500">Latest submitted and verified records</p></div><button onClick={()=>changeTab('payments')} className="text-[10px] font-bold text-blue-600 dark:text-cyan-400">View all</button></div>
                  <div className="mt-4 space-y-3">{payments.slice(0,3).map((p)=><div key={p.reference} className="flex items-center gap-3 border-b border-slate-100 pb-3 last:border-0 last:pb-0 dark:border-slate-800"><div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-400/10 dark:text-blue-300"><ArrowDownLeft className="h-4 w-4"/></div><div className="min-w-0 flex-1"><div className="truncate text-xs font-bold">{p.person}</div><div className="text-[10px] text-slate-500">{p.method} · {p.date}</div></div><div className="text-right"><div className="text-xs font-extrabold">{money(p.amount)}</div><Status value={p.status}/></div></div>)}</div>
                </section>
                <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0D1729] sm:p-5">
                  <div className="flex items-center justify-between"><div><h2 className="text-sm font-extrabold">Recent expenses</h2><p className="mt-1 text-[10px] text-slate-500">Approved group spending</p></div><button onClick={()=>changeTab('expenses')} className="text-[10px] font-bold text-blue-600 dark:text-cyan-400">View all</button></div>
                  <div className="mt-4 space-y-3">{expenses.slice(0,3).map((e)=><div key={e.title} className="flex items-center gap-3 border-b border-slate-100 pb-3 last:border-0 last:pb-0 dark:border-slate-800"><div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-700 dark:bg-violet-400/10 dark:text-violet-300"><Receipt className="h-4 w-4"/></div><div className="min-w-0 flex-1"><div className="truncate text-xs font-bold">{e.title}</div><div className="text-[10px] text-slate-500">{e.category} · {e.date}</div></div><div className="text-right"><div className="text-xs font-extrabold">{money(e.amount)}</div><Status value={e.status}/></div></div>)}</div>
                </section>
              </div>
              <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0D1729]"><div className="flex items-center justify-between"><h2 className="text-sm font-extrabold">Member contribution progress</h2><button onClick={()=>changeTab('members')} className="text-[10px] font-bold text-blue-600 dark:text-cyan-400">Manage members</button></div><div className="mt-4 space-y-4">{members.slice(0,4).map(m=><div key={m.name} className="flex items-center gap-3"><div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[10px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">{m.initials}</div><div className="min-w-0 flex-1"><div className="flex justify-between gap-2 text-[11px]"><span className="font-bold">{m.name}</span><span className="text-slate-500">{money(m.paid)} / {money(m.due)}</span></div><div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full rounded-full bg-blue-600" style={{width:`${Math.min(100,m.paid/m.due*100)}%`}}/></div></div><Status value={m.status}/></div>)}</div></div>
            </>}

            {tab === 'members' && <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0D1729]"><div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-4 dark:border-slate-800"><div><h2 className="text-sm font-extrabold">Member directory</h2><p className="text-[10px] text-slate-500">6 active members · Sample records</p></div><div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-[10px] text-slate-400 dark:border-slate-700"><Search className="h-3.5 w-3.5"/> Search members</div></div><div className="divide-y divide-slate-100 dark:divide-slate-800">{members.map(m=><div key={m.name} className="flex flex-wrap items-center gap-3 p-4"><div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-xs font-black text-blue-700 dark:bg-blue-400/10 dark:text-blue-300">{m.initials}</div><div className="min-w-[110px] flex-1"><div className="text-xs font-bold">{m.name}</div><div className="text-[10px] text-slate-500">{m.room} · Active member</div></div><div className="text-right"><div className="text-xs font-bold">{money(m.paid)}</div><div className="text-[10px] text-slate-500">of {money(m.due)}</div></div><Status value={m.status}/></div>)}</div></section>}

            {tab === 'payments' && <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0D1729]"><div className="border-b border-slate-100 p-4 dark:border-slate-800"><h2 className="text-sm font-extrabold">Payment verification ledger</h2><p className="text-[10px] text-slate-500">Verified payments affect the group balance; pending proofs do not.</p></div><div className="divide-y divide-slate-100 dark:divide-slate-800">{payments.map(p=><div key={p.reference} className="flex flex-wrap items-center gap-3 p-4"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300"><CreditCard className="h-4 w-4"/></div><div className="min-w-[140px] flex-1"><div className="text-xs font-bold">{p.person}</div><div className="text-[10px] text-slate-500">{p.method} · {p.reference}</div><div className="text-[10px] text-slate-400">{p.date}</div></div><div className="text-right"><div className="text-xs font-extrabold">{money(p.amount)}</div><Status value={p.status}/></div></div>)}</div></section>}

            {tab === 'expenses' && <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0D1729]"><div className="border-b border-slate-100 p-4 dark:border-slate-800"><h2 className="text-sm font-extrabold">Approved expense ledger</h2><p className="text-[10px] text-slate-500">Only approved expenses are deducted from available funds.</p></div><div className="divide-y divide-slate-100 dark:divide-slate-800">{expenses.map(e=><div key={e.title} className="flex flex-wrap items-center gap-3 p-4"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-700 dark:bg-violet-400/10 dark:text-violet-300"><Receipt className="h-4 w-4"/></div><div className="min-w-[140px] flex-1"><div className="text-xs font-bold">{e.title}</div><div className="text-[10px] text-slate-500">{e.category} · {e.date}</div></div><div className="text-right"><div className="text-xs font-extrabold">{money(e.amount)}</div><Status value={e.status}/></div></div>)}</div><div className="flex justify-between bg-slate-50 p-4 text-xs font-bold dark:bg-slate-900/60"><span>Total approved expenses</span><span>{money(expenses.reduce((sum,e)=>sum+e.amount,0))}</span></div></section>}

            {tab === 'reports' && <div className="grid gap-5 lg:grid-cols-2"><section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1729]"><h2 className="text-sm font-extrabold">Group financial summary</h2><p className="mt-1 text-[10px] text-slate-500">December 2026 · Sample figures</p><div className="mt-5 space-y-4">{[{label:'Verified contributions',value:1250000},{label:'Approved expenses',value:-420000},{label:'Available group balance',value:830000},{label:'Pending payment proofs',value:125000}].map(row=><div key={row.label} className="flex justify-between gap-3 border-b border-slate-100 pb-3 text-xs last:border-0 dark:border-slate-800"><span className="text-slate-500">{row.label}</span><strong className="tabular-nums">{row.value<0?'−':''}{money(Math.abs(row.value))}</strong></div>)}</div></section><section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1729]"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-400/10 dark:text-blue-300"><FileText className="h-5 w-5"/></div><h2 className="mt-4 text-sm font-extrabold">Export-ready records</h2><p className="mt-2 text-xs leading-relaxed text-slate-500">In the live workspace, authorised group administrators can prepare financial statements and transaction records for review.</p><div className="mt-4 flex items-center gap-2 rounded-xl border border-dashed border-slate-300 p-3 text-[10px] text-slate-500 dark:border-slate-700"><Download className="h-4 w-4"/> Export actions are disabled in this public demo.</div></section></div>}

            <div className="mt-6 flex items-start gap-2 rounded-xl border border-slate-200 bg-white p-3 text-[10px] leading-relaxed text-slate-500 dark:border-slate-800 dark:bg-[#0D1729]"><CircleHelp className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500"/> This is a guided product preview with illustrative sample data. It is not a live group, does not accept payments, and does not change financial records.</div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-[10px] text-slate-400 dark:border-slate-800"><span>© 2026 UnitSpot · Shared Money. Clear Records. No Confusion.</span><a href={window.location.pathname} className="font-bold text-blue-600 hover:underline dark:text-cyan-400">Back to UnitSpot landing page</a></div>
          </div>
        </main>
      </div>
    </div>
  );
};

const ClockIcon = ({ className }: { className?: string }) => <Clock className={className} />;
