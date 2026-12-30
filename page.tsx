"use client";

import { useMemo, useState } from "react";
import {
  Activity, ArrowDownRight, ArrowUpRight, BarChart3, BrainCircuit, CandlestickChart,
  CircleHelp, LayoutDashboard, MessageSquare, Mic, Search, Send, ShieldCheck,
  SlidersHorizontal, Sparkles, Wallet, Waves
} from "lucide-react";

type Signal = { symbol: string; market: string; bias: "WAIT" | "LONG" | "SHORT"; price: string; change: string; note: string };
const signals: Signal[] = [
  { symbol: "BTCUSD", market: "CRYPTO", bias: "WAIT", price: "$96,420.50", change: "+1.24%", note: "Watching for a sweep below a prior swing low, then a bullish structure break." },
  { symbol: "EURUSD", market: "FOREX", bias: "WAIT", price: "1.04280", change: "-0.18%", note: "No confirmed displacement and retest sequence yet." },
  { symbol: "XAUUSD", market: "COMMODITIES", bias: "WAIT", price: "$2,638.20", change: "+0.42%", note: "Wait for a clean liquidity event and confirmation." },
  { symbol: "SPX", market: "INDICES", bias: "WAIT", price: "5,948.10", change: "+0.31%", note: "Structure is mixed; avoid forcing an entry." }
];

export default function Home() {
  const [active, setActive] = useState("Overview");
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([{ role: "assistant", text: "Welcome. I can help explain setups, risk and market structure. Live market feeds are not connected yet, so the dashboard currently uses clearly labeled demo data." }]);
  const [busy, setBusy] = useState(false);
  const [watch, setWatch] = useState("BTCUSD");
  const current = useMemo(() => signals.find(s => s.symbol === watch) ?? signals[0], [watch]);

  async function ask(e: React.FormEvent) {
    e.preventDefault();
    const q = question.trim();
    if (!q || busy) return;
    setMessages(m => [...m, { role: "user", text: q }]);
    setQuestion("");
    setBusy(true);
    try {
      const res = await fetch("/api/advisor", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: q }) });
      const data = await res.json();
      setMessages(m => [...m, { role: "assistant", text: data.reply ?? "I couldn't process that request." }]);
    } catch {
      setMessages(m => [...m, { role: "assistant", text: "The advisor service is not reachable yet. Check the server and API configuration." }]);
    } finally { setBusy(false); }
  }

  const nav = [
    ["Overview", LayoutDashboard], ["AI Advisor", BrainCircuit], ["Markets", CandlestickChart],
    ["Trade Journal", BarChart3], ["Risk Controls", ShieldCheck]
  ] as const;

  return <main className="min-h-screen">
    <div className="flex min-h-screen">
      <aside className="hidden w-64 shrink-0 border-r border-slate-800 bg-[#0b1222] p-5 lg:block">
        <div className="mb-10 flex items-center gap-3"><div className="rounded-xl bg-emerald-300/10 p-2 text-emerald-300"><Activity size={22}/></div><div><div className="text-sm font-bold tracking-wide">MARKET ADVISOR</div><div className="text-xs text-slate-500">AI COMMAND CENTER</div></div></div>
        <div className="mb-3 text-[10px] font-bold tracking-[.2em] text-slate-600">WORKSPACE</div>
        <nav className="space-y-1">{nav.map(([name, Icon]) => <button key={name} onClick={() => setActive(name)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm ${active === name ? "bg-emerald-300/10 text-emerald-200" : "text-slate-400 hover:bg-slate-800/70"}`}><Icon size={17}/>{name}</button>)}</nav>
        <div className="panel mt-10 p-4"><div className="mb-2 flex items-center gap-2 text-xs font-semibold text-emerald-200"><ShieldCheck size={15}/> SAFETY FIRST</div><p className="text-xs leading-5 text-slate-400">Analysis only in this starter build. No orders are sent to a broker.</p></div>
        <div className="absolute bottom-5 text-xs text-slate-600">Build 0.1 · Starter workspace</div>
      </aside>

      <section className="min-w-0 flex-1">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#0b1222]/80 px-5 py-4 md:px-8">
          <div><div className="text-xs text-slate-500">WORKSPACE / {active.toUpperCase()}</div><h1 className="mt-1 text-xl font-semibold">{active}</h1></div>
          <div className="flex items-center gap-3"><div className="hidden items-center gap-2 rounded-full border border-slate-700 px-3 py-2 text-xs text-slate-400 sm:flex"><span className="h-2 w-2 rounded-full bg-amber-400"/><span>Demo data · Not live</span></div><button className="rounded-xl border border-slate-700 p-2 text-slate-400" aria-label="Help"><CircleHelp size={18}/></button><div className="rounded-full bg-slate-700 px-3 py-2 text-xs font-semibold">MA</div></div>
        </header>

        <div className="mx-auto max-w-7xl space-y-6 p-5 md:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4"><div><div className="mb-2 flex items-center gap-2 text-sm text-emerald-300"><Sparkles size={16}/> YOUR MARKET CO-PILOT</div><h2 className="text-3xl font-semibold tracking-tight">Trade with a clearer plan.</h2><p className="mt-2 max-w-2xl text-sm text-slate-400">Understand the setup, define the risk, and wait for confirmation. No forced trades.</p></div><button onClick={() => setActive("AI Advisor")} className="flex items-center gap-2 rounded-xl bg-emerald-300 px-4 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-200"><MessageSquare size={16}/> Ask AI Advisor</button></div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[["Market status","Monitoring","Demo feed",Activity],["Active positions","0","No broker connected",Wallet],["Today's setups","0 confirmed","Demo workspace",Waves],["Risk mode","Protected","Execution disabled",ShieldCheck]].map(([label,value,sub,Icon]) => <div className="panel p-4" key={String(label)}><div className="flex items-center justify-between text-xs text-slate-400"><span>{String(label)}</span><Icon size={17}/></div><div className="mt-3 text-xl font-semibold">{String(value)}</div><div className="mt-1 text-xs text-slate-500">{String(sub)}</div></div>)}
          </div>

          <div className="grid gap-5 xl:grid-cols-[1.55fr_1fr]">
            <div className="panel overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 p-5"><div><h3 className="font-semibold">Market watch</h3><p className="mt-1 text-xs text-slate-500">Illustrative placeholders · not current quotes</p></div><div className="flex items-center gap-2 text-xs text-slate-400"><Search size={14}/> Multi-market</div></div>
              <div className="divide-y divide-slate-800">{signals.map(s => <button key={s.symbol} onClick={() => setWatch(s.symbol)} className={`flex w-full items-center justify-between gap-3 px-5 py-4 text-left hover:bg-white/[.03] ${watch === s.symbol ? "bg-emerald-300/[.04]" : ""}`}><div><div className="font-semibold">{s.symbol}</div><div className="mt-1 text-[10px] tracking-wider text-slate-500">{s.market}</div></div><div className="text-right"><div className="text-sm font-medium">{s.price}</div><div className={`mt-1 text-xs ${s.change.startsWith("+") ? "green" : "red"}`}>{s.change}</div></div><div className="w-16 text-right"><span className="rounded-md border border-amber-400/20 bg-amber-400/10 px-2 py-1 text-[10px] font-bold text-amber-300">{s.bias}</span></div></button>)}</div>
            </div>
            <div className="panel p-5">
              <div className="flex items-center justify-between"><div><h3 className="font-semibold">Setup monitor</h3><p className="mt-1 text-xs text-slate-500">{current.symbol} · educational checklist</p></div><SlidersHorizontal size={17} className="text-slate-500"/></div>
              <div className="my-5 rounded-xl bg-slate-950/60 p-4"><div className="text-xs text-slate-500">CURRENT BIAS</div><div className="mt-2 text-2xl font-bold text-amber-300">WAIT</div><p className="mt-2 text-xs leading-5 text-slate-400">{current.note}</p></div>
              {[["1","Liquidity sweep","Not confirmed"],["2","Market structure break","Not confirmed"],["3","Fair value gap","Not confirmed"],["4","FVG retest","Not confirmed"]].map(([n,label,status]) => <div key={n} className="flex items-center gap-3 border-b border-slate-800 py-3 last:border-0"><div className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-800 text-xs text-slate-400">{n}</div><div className="flex-1 text-sm">{label}</div><div className="text-[10px] text-slate-500">{status}</div></div>)}
              <p className="mt-4 text-[11px] leading-5 text-slate-500">A setup is not valid until the required conditions are verified on a connected, timestamped data source.</p>
            </div>
          </div>

          <div className="panel p-5">
            <div className="mb-4 flex items-center gap-2"><BrainCircuit className="text-emerald-300" size={19}/><h3 className="font-semibold">AI trading assistant</h3><span className="rounded-full bg-slate-800 px-2 py-1 text-[10px] text-slate-400">Text beta</span></div>
            <div className="mb-4 max-h-64 space-y-3 overflow-y-auto rounded-xl bg-slate-950/50 p-4">{messages.map((m,i) => <div key={i} className={`max-w-3xl rounded-xl px-4 py-3 text-sm leading-6 ${m.role === "user" ? "ml-auto bg-emerald-300/10 text-emerald-100" : "bg-slate-800/70 text-slate-300"}`}><div className="mb-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">{m.role === "user" ? "You" : "Advisor"}</div>{m.text}</div>)}</div>
            <form onSubmit={ask} className="flex gap-2"><input value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Ask about liquidity sweeps, risk, or a trading concept..." className="min-w-0 flex-1 rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none focus:border-emerald-300"/><button disabled={busy || !question.trim()} className="rounded-xl bg-emerald-300 px-4 text-slate-950 disabled:opacity-40" aria-label="Send"><Send size={18}/></button></form>
            <p className="mt-2 text-[10px] text-slate-600">AI responses require your private server-side OpenAI API key. Never paste keys into chat or commit them to GitHub.</p>
          </div>
          <footer className="pb-5 text-center text-[11px] text-slate-600">MARKET ADVISOR AI · Starter build · Demo figures are not live market data or trading signals.</footer>
        </div>
      </section>
    </div>
  </main>;
}