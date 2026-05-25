import React, { useState } from "react";
import {
  ChevronLeft, ChevronRight, Lightbulb, Code2,
  Database, Zap, GitBranch, RotateCcw
} from "lucide-react";

// ── Auto-detect CS concepts from code + explanation text ──────────
function detectConcepts(code = "", explanation = "") {
  const t = code + " " + explanation;
  const hits = [];
  const check = (regex, name, emoji, color) => regex.test(t) && hits.push({ name, emoji, color });

  check(/HashMap|Map<|\.put\(|\.get\(|\.containsKey\(/, "Hash Map",   "🗺️",  "cyan");
  check(/ArrayList|List<|LinkedList/,                   "List",       "📋", "purple");
  check(/int\[|String\[|char\[|long\[|double\[/,        "Array",      "[]", "amber");
  check(/Stack|push\(|pop\(\)|\.peek\(/,                "Stack",      "📚", "pink");
  check(/Queue|Deque|offer\(|poll\(\)/,                 "Queue",      "↔️", "green");
  check(/HashSet|Set<|\.contains\(/,                    "Set",        "🎯", "green");
  check(/for\s*\(/,                                     "Loop",       "🔄", "brand");
  check(/while\s*\(/,                                   "While Loop", "∞",  "brand");
  check(/Arrays\.sort|Collections\.sort|\.sort\(/,      "Sorting",    "↕️", "amber");
  check(/Stream|\.stream\(\)|\.map\(|\.filter\(/,       "Streams",    "🌊", "cyan");
  check(/synchronized|volatile|Thread|Runnable/,        "Threading",  "🧵", "red");
  check(/try\s*\{|catch\s*\(/,                          "Exception",  "⚠️", "red");
  check(/class\s+\w|extends\s+\w|implements\s+/,        "OOP",        "🏗️", "purple");
  check(/interface\s+\w|abstract\s+/,                   "Abstraction","🎭", "purple");
  check(/O\(n|O\(1|O\(log/,                             "Complexity", "⏱️", "cyan");
  check(/DP|dp\[|memoization|memo\[/,                   "Dynamic Prog","🔮","pink");
  check(/SELECT|FROM|WHERE|JOIN/i,                      "SQL",        "🗄️", "cyan");
  check(/SparkSession|DataFrame|\.show\(\)|\.printSchema/, "Spark",   "⚡", "amber");
  check(/RDD|\.map\(|\.filter\(|\.reduce\(/,            "RDD",        "📊", "brand");
  check(/\.groupBy\(|\.agg\(|\.count\(\)/,              "Aggregation","∑",  "purple");

  return hits.slice(0, 5);
}

// ── Parse array literal from code like { 1, 2, 3 } or {1,4,5,6} ──
function parseArrayLiteral(code = "") {
  const m = code.match(/\{([^{};\n]+)\}/);
  if (!m) return null;
  const items = m[1].split(",").map(s => s.trim()).filter(Boolean);
  return items.length >= 2 && items.length <= 10 ? items : null;
}

// ── Parse .put(key, value) calls ─────────────────────────────────
function parseHashMapOps(code = "") {
  return [...code.matchAll(/\.put\(([^,)]+),\s*([^)]+)\)/g)]
    .slice(0, 4)
    .map(m => ({ key: m[1].trim(), val: m[2].trim() }));
}

// ── Color helpers ─────────────────────────────────────────────────
const C = {
  cyan:   { bg: "bg-accent-cyan/10",   border: "border-accent-cyan/30",   text: "text-accent-cyan" },
  purple: { bg: "bg-accent-purple/10", border: "border-accent-purple/30", text: "text-accent-purple" },
  amber:  { bg: "bg-accent-amber/10",  border: "border-accent-amber/30",  text: "text-accent-amber" },
  pink:   { bg: "bg-accent-pink/10",   border: "border-accent-pink/30",   text: "text-accent-pink" },
  green:  { bg: "bg-accent-green/10",  border: "border-accent-green/30",  text: "text-accent-green" },
  red:    { bg: "bg-accent-red/10",    border: "border-accent-red/30",    text: "text-accent-red" },
  brand:  { bg: "bg-brand-500/10",     border: "border-brand-500/30",     text: "text-brand-400" },
};

// ── Main component ────────────────────────────────────────────────
export default function CodeStepExplainer({ step, stepIndex, totalSteps, onPrev, onNext }) {
  const [view, setView] = useState("explain"); // "explain" | "concepts"

  if (!step) return null;

  const concepts   = detectConcepts(step.code, step.explanation);
  const arrayItems = parseArrayLiteral(step.code || "");
  const mapOps     = parseHashMapOps(step.code || "");
  const sentences  = (step.explanation || "").split(". ").filter(Boolean);
  const keyInsight = sentences[0] ? sentences[0] + "." : "";
  const rest       = sentences.slice(1).join(". ");

  return (
    <div className="glass rounded-2xl border border-white/10 flex flex-col overflow-hidden">
      {/* ── Header ──────────────────────────────────────────────── */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/8 bg-white/2">
        <div className="flex items-center gap-3">
          <span className="w-8 h-8 rounded-xl bg-gradient-brand flex items-center justify-center text-white text-xs font-bold shrink-0">
            {stepIndex + 1}
          </span>
          <div>
            <p className="text-[11px] text-slate-500 font-medium tracking-wide uppercase">
              Step {stepIndex + 1} / {totalSteps}
            </p>
            <p className="text-sm font-semibold text-white leading-snug line-clamp-1">
              {step.title}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={onPrev}
            disabled={stepIndex === 0}
            className="w-8 h-8 rounded-xl border border-white/10 flex items-center justify-center
                       text-slate-400 hover:text-white hover:bg-white/5
                       disabled:opacity-25 disabled:cursor-not-allowed transition-all"
          >
            <ChevronLeft size={15} />
          </button>
          <button
            onClick={onNext}
            disabled={stepIndex === totalSteps - 1}
            className="w-8 h-8 rounded-xl border border-white/10 flex items-center justify-center
                       text-slate-400 hover:text-white hover:bg-white/5
                       disabled:opacity-25 disabled:cursor-not-allowed transition-all"
          >
            <ChevronRight size={15} />
          </button>
        </div>
      </div>

      {/* ── View switcher ────────────────────────────────────────── */}
      <div className="flex gap-1 px-5 pt-4">
        {[
          { k: "explain",  label: "Explain",  Icon: Lightbulb },
          { k: "concepts", label: "Concepts", Icon: Code2 },
        ].map(({ k, label, Icon }) => (
          <button
            key={k}
            onClick={() => setView(k)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              view === k
                ? "bg-brand-500/20 text-brand-400 border border-brand-500/30"
                : "text-slate-500 hover:text-slate-300"
            }`}
          >
            <Icon size={11} />
            {label}
          </button>
        ))}
      </div>

      {/* ── Body ─────────────────────────────────────────────────── */}
      <div className="flex-1 overflow-y-auto px-5 pb-5 pt-3 space-y-4">

        {/* ── Explain view ─────────────────────────────────────── */}
        {view === "explain" && (
          <>
            {/* Key insight card */}
            <div className="flex gap-3 p-4 rounded-xl bg-brand-500/8 border border-brand-500/20">
              <Lightbulb size={15} className="text-brand-400 shrink-0 mt-0.5" />
              <p className="text-sm text-slate-200 leading-relaxed">{keyInsight}</p>
            </div>

            {/* Remaining explanation */}
            {rest && (
              <p className="text-sm text-slate-400 leading-relaxed px-1">{rest}</p>
            )}

            {/* Array Visualization */}
            {arrayItems && (
              <div className="space-y-2">
                <div className="flex items-center gap-1.5">
                  <Database size={11} className="text-slate-500" />
                  <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-widest">
                    Array / Values
                  </p>
                </div>
                <div className="flex items-end gap-1.5 flex-wrap">
                  {arrayItems.map((item, i) => (
                    <div key={i} className="flex flex-col items-center gap-1">
                      <div className="min-w-[36px] h-9 px-1 rounded-lg bg-accent-amber/15 border border-accent-amber/40
                                      flex items-center justify-center text-accent-amber font-mono text-sm font-semibold">
                        {item.length > 5 ? item.slice(0, 5) : item}
                      </div>
                      <span className="text-[10px] text-slate-600">{i}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* HashMap Visualization */}
            {mapOps.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center gap-1.5">
                  <Zap size={11} className="text-slate-500" />
                  <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-widest">
                    Map (key → value)
                  </p>
                </div>
                <div className="flex flex-col gap-1.5">
                  {mapOps.map((op, i) => (
                    <div key={i} className="flex items-center gap-2 px-3 py-2 rounded-lg
                                            bg-accent-cyan/8 border border-accent-cyan/20">
                      <span className="font-mono text-xs text-accent-cyan font-semibold">{op.key}</span>
                      <span className="text-slate-500 text-xs">→</span>
                      <span className="font-mono text-xs text-white">{op.val}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Control flow hint */}
            {(step.code || "").includes("for (") && (
              <div className="flex items-start gap-3 p-3 rounded-xl bg-white/3 border border-white/8">
                <RotateCcw size={14} className="text-accent-purple shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-accent-purple">Loop Pattern</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Iterates through elements one by one, processing each in constant time.
                  </p>
                </div>
              </div>
            )}
            {(step.code || "").includes("if (") && (
              <div className="flex items-start gap-3 p-3 rounded-xl bg-white/3 border border-white/8">
                <GitBranch size={14} className="text-accent-green shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-accent-green">Conditional Branch</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    A condition check that determines which path the code takes.
                  </p>
                </div>
              </div>
            )}
          </>
        )}

        {/* ── Concepts view ─────────────────────────────────────── */}
        {view === "concepts" && (
          <div className="space-y-3">
            {concepts.length === 0 ? (
              <p className="text-sm text-slate-500 text-center py-6">
                No specific data structures detected.
              </p>
            ) : (
              concepts.map((c) => {
                const cls = C[c.color] || C.brand;
                return (
                  <div
                    key={c.name}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl border ${cls.bg} ${cls.border}`}
                  >
                    <span className="text-xl leading-none">{c.emoji}</span>
                    <span className={`text-sm font-semibold ${cls.text}`}>{c.name}</span>
                  </div>
                );
              })
            )}

            {/* Restate explanation briefly */}
            <div className="mt-4 p-4 rounded-xl bg-white/3 border border-white/8">
              <p className="text-xs text-slate-500 mb-1 font-medium uppercase tracking-wide">Why this step matters</p>
              <p className="text-sm text-slate-300 leading-relaxed">{keyInsight}</p>
            </div>
          </div>
        )}

        {/* ── Progress bar ─────────────────────────────────────── */}
        <div className="pt-2">
          <div className="flex gap-1">
            {Array.from({ length: totalSteps }).map((_, i) => (
              <div
                key={i}
                className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                  i < stepIndex ? "bg-brand-500" : i === stepIndex ? "bg-brand-400" : "bg-white/10"
                }`}
              />
            ))}
          </div>
          <p className="text-[11px] text-slate-600 mt-1 text-right">
            {stepIndex + 1} / {totalSteps} steps
          </p>
        </div>
      </div>
    </div>
  );
}
