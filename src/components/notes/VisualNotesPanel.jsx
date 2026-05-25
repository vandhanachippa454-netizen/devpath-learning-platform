import React, { useEffect, useRef, useState } from "react";

/* ─────────────────────────────────────────────────────────────────────
   ANIMATED INFOGRAPHIC VISUAL NOTES
   Inspired by CoderStar-style illustrated, animated coding notes
   ───────────────────────────────────────────────────────────────────── */

/* ── Intersection-observer hook for scroll-triggered animations ─────── */
function useVisible(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

/* ── Animated card wrapper ─────────────────────────────────────────── */
function AnimCard({ children, delay = 0, from = "bottom", className = "" }) {
  const [ref, visible] = useVisible();
  const base = "transition-all duration-700 ease-out";
  const hidden = {
    bottom: "opacity-0 translate-y-10",
    left:   "opacity-0 -translate-x-10",
    right:  "opacity-0 translate-x-10",
    scale:  "opacity-0 scale-90",
  }[from] ?? "opacity-0 translate-y-10";

  return (
    <div
      ref={ref}
      className={`${base} ${visible ? "opacity-100 translate-x-0 translate-y-0 scale-100" : hidden} ${className}`}
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}

/* ── Section-type color config ─────────────────────────────────────── */
const THEME = {
  yellow: {
    bg: "bg-yellow-400/10",   border: "border-yellow-400/40",
    hbg: "bg-yellow-400/20",  text: "text-yellow-300",
    dot: "bg-yellow-400",     badge: "bg-yellow-400 text-yellow-900",
    accent: "#fbbf24",        glow: "rgba(251,191,36,0.25)",
    num: "bg-yellow-500",
  },
  blue: {
    bg: "bg-blue-500/10",     border: "border-blue-400/40",
    hbg: "bg-blue-400/20",    text: "text-blue-300",
    dot: "bg-blue-400",       badge: "bg-blue-500 text-white",
    accent: "#60a5fa",        glow: "rgba(96,165,250,0.25)",
    num: "bg-blue-500",
  },
  green: {
    bg: "bg-emerald-500/10",  border: "border-emerald-400/40",
    hbg: "bg-emerald-400/20", text: "text-emerald-300",
    dot: "bg-emerald-400",    badge: "bg-emerald-500 text-white",
    accent: "#34d399",        glow: "rgba(52,211,153,0.25)",
    num: "bg-emerald-500",
  },
  red: {
    bg: "bg-red-500/10",      border: "border-red-400/40",
    hbg: "bg-red-400/20",     text: "text-red-300",
    dot: "bg-red-400",        badge: "bg-red-500 text-white",
    accent: "#f87171",        glow: "rgba(248,113,113,0.25)",
    num: "bg-red-500",
  },
  purple: {
    bg: "bg-purple-500/10",   border: "border-purple-400/40",
    hbg: "bg-purple-400/20",  text: "text-purple-300",
    dot: "bg-purple-400",     badge: "bg-purple-500 text-white",
    accent: "#c084fc",        glow: "rgba(192,132,252,0.25)",
    num: "bg-purple-500",
  },
  orange: {
    bg: "bg-orange-500/10",   border: "border-orange-400/40",
    hbg: "bg-orange-400/20",  text: "text-orange-300",
    dot: "bg-orange-400",     badge: "bg-orange-500 text-white",
    accent: "#fb923c",        glow: "rgba(251,146,60,0.25)",
    num: "bg-orange-500",
  },
  cyan: {
    bg: "bg-cyan-500/10",     border: "border-cyan-400/40",
    hbg: "bg-cyan-400/20",    text: "text-cyan-300",
    dot: "bg-cyan-400",       badge: "bg-cyan-500 text-white",
    accent: "#22d3ee",        glow: "rgba(34,211,238,0.25)",
    num: "bg-cyan-500",
  },
  pink: {
    bg: "bg-pink-500/10",     border: "border-pink-400/40",
    hbg: "bg-pink-400/20",    text: "text-pink-300",
    dot: "bg-pink-400",       badge: "bg-pink-500 text-white",
    accent: "#f472b6",        glow: "rgba(244,114,182,0.25)",
    num: "bg-pink-500",
  },
  indigo: {
    bg: "bg-indigo-500/10",   border: "border-indigo-400/40",
    hbg: "bg-indigo-400/20",  text: "text-indigo-300",
    dot: "bg-indigo-400",     badge: "bg-indigo-500 text-white",
    accent: "#818cf8",        glow: "rgba(129,140,248,0.25)",
    num: "bg-indigo-500",
  },
};

/* ── Shared card shell ─────────────────────────────────────────────── */
function InfoCard({ t, title, icon, children, delay = 0, from = "bottom" }) {
  return (
    <AnimCard delay={delay} from={from}>
      <div
        className={`rounded-2xl border ${t.border} ${t.bg} overflow-hidden`}
        style={{ boxShadow: `0 4px 24px ${t.glow}` }}
      >
        {/* Header badge row */}
        <div className={`flex items-center gap-2.5 px-5 py-3 ${t.hbg} border-b ${t.border}`}>
          <span className="text-xl">{icon}</span>
          <span className={`font-black text-sm tracking-widest uppercase ${t.text}`}>{title}</span>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </AnimCard>
  );
}

/* ══════════════════════════════════════════════════════════════════════
   SECTION RENDERERS
   ══════════════════════════════════════════════════════════════════════ */

/* ── 1. Definition / What Is It ─────────────────────────────────────── */
function DefinitionSection({ s, delay }) {
  const t = THEME[s.color] ?? THEME.blue;
  return (
    <InfoCard t={t} title={s.title} icon={s.icon} delay={delay}>
      <p className="text-slate-200 text-sm leading-relaxed">{s.body}</p>
      {s.formula && (
        <div className={`mt-3 rounded-xl px-4 py-3 ${t.hbg} border ${t.border}`}
             style={{ boxShadow: `inset 0 0 20px ${t.glow}` }}>
          <p className={`font-mono font-bold text-sm ${t.text} text-center`}>{s.formula}</p>
        </div>
      )}
      {s.highlight && (
        <div className="mt-3 flex items-start gap-2 rounded-xl bg-white/5 border border-white/10 p-3">
          <span className="text-base shrink-0">💡</span>
          <p className="text-slate-300 text-sm italic">{s.highlight}</p>
        </div>
      )}
    </InfoCard>
  );
}

/* ── 2. Animated Flow (infographic stepper) ─────────────────────────── */
const STEP_PALETTE = [
  { grad: "from-violet-600 to-indigo-700",  glow: "rgba(139,92,246,0.4)",  ring: "#7c3aed" },
  { grad: "from-blue-600   to-cyan-600",    glow: "rgba(6,182,212,0.4)",   ring: "#0891b2" },
  { grad: "from-emerald-500 to-teal-600",   glow: "rgba(16,185,129,0.4)",  ring: "#059669" },
  { grad: "from-amber-500  to-orange-600",  glow: "rgba(245,158,11,0.4)",  ring: "#d97706" },
  { grad: "from-rose-500   to-pink-600",    glow: "rgba(244,63,94,0.4)",   ring: "#e11d48" },
];

function FlowSection({ s, delay }) {
  const t = THEME[s.color] ?? THEME.purple;
  const steps = s.steps ?? [];
  return (
    <InfoCard t={t} title={s.title} icon={s.icon} delay={delay}>
      {steps.length <= 4
        ? <HorizFlow steps={steps} t={t} />
        : <VertFlow  steps={steps} t={t} />
      }
    </InfoCard>
  );
}

function HorizFlow({ steps, t }) {
  return (
    <div className="relative">
      {/* Dashed connector line */}
      <div className="absolute top-9 left-12 right-12 h-px border-t-2 border-dashed border-white/10 pointer-events-none" />
      <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${steps.length}, 1fr)` }}>
        {steps.map((step, i) => {
          const cfg = STEP_PALETTE[i % STEP_PALETTE.length];
          return (
            <AnimCard key={i} delay={i * 120} from="scale">
              <div className="flex flex-col items-center gap-2.5 relative">
                {/* Animated step bubble */}
                <div className="relative">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${cfg.grad} flex items-center justify-center border-2 border-white/25 shadow-xl`}
                    style={{ boxShadow: `0 8px 28px ${cfg.glow}` }}
                  >
                    <span className="text-2xl">{step.icon}</span>
                  </div>
                  {/* Pulse ring */}
                  <span className="absolute inset-0 rounded-2xl animate-ping opacity-20"
                        style={{ background: cfg.ring, animationDuration: `${2 + i * 0.4}s` }} />
                  {/* Step number */}
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white text-slate-900 text-xs font-black flex items-center justify-center shadow-lg">
                    {i + 1}
                  </span>
                </div>
                <p className={`font-black text-xs text-center leading-tight ${t.text}`}>{step.label}</p>
                {step.desc && <p className="text-slate-500 text-xs text-center leading-tight">{step.desc}</p>}
                {/* Arrow to next */}
                {i < steps.length - 1 && (
                  <div className="absolute -right-3 top-8 text-white/30 font-bold text-xs z-10"
                       style={{ animation: "pulse 1.8s ease-in-out infinite", animationDelay: `${i * 0.3}s` }}>
                    ▶
                  </div>
                )}
              </div>
            </AnimCard>
          );
        })}
      </div>
    </div>
  );
}

function VertFlow({ steps, t }) {
  return (
    <div className="space-y-1">
      {steps.map((step, i) => {
        const cfg = STEP_PALETTE[i % STEP_PALETTE.length];
        const isLast = i === steps.length - 1;
        return (
          <AnimCard key={i} delay={i * 100} from="left">
            <div className="flex gap-4 items-start">
              {/* Timeline spine */}
              <div className="flex flex-col items-center shrink-0">
                <div
                  className={`w-11 h-11 rounded-xl bg-gradient-to-br ${cfg.grad} flex items-center justify-center shadow-lg relative`}
                  style={{ boxShadow: `0 4px 16px ${cfg.glow}` }}
                >
                  <span className="text-lg">{step.icon}</span>
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-white text-slate-900 text-[9px] font-black flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                {!isLast && (
                  <div className="w-0.5 h-5 mt-1 rounded-full"
                       style={{ background: `linear-gradient(to bottom, ${cfg.ring}80, transparent)` }} />
                )}
              </div>
              {/* Content pill */}
              <div className={`flex-1 rounded-xl px-4 py-2.5 border ${t.border} ${t.bg} mb-1`}>
                <p className={`font-bold text-sm ${t.text}`}>{step.label}</p>
                {step.desc && <p className="text-slate-400 text-xs mt-0.5">{step.desc}</p>}
              </div>
            </div>
          </AnimCard>
        );
      })}
    </div>
  );
}

/* ── 3. Comparison / Before-After ───────────────────────────────────── */
function ComparisonSection({ s, delay }) {
  const t = THEME[s.color] ?? THEME.cyan;
  return (
    <InfoCard t={t} title={s.title} icon={s.icon} delay={delay}>
      <div className="grid grid-cols-2 gap-3">
        {/* Before */}
        <AnimCard delay={0} from="left">
          <div className="rounded-xl border border-red-400/30 bg-red-500/8 overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-2.5 bg-red-500/15 border-b border-red-400/20">
              <span className="text-base">❌</span>
              <span className="font-black text-red-300 text-xs uppercase tracking-wider">{s.before.label}</span>
            </div>
            <div className="p-4 space-y-2">
              {s.before.points.map((pt, i) => (
                <AnimCard key={i} delay={i * 80} from="left">
                  <div className="flex items-start gap-2">
                    <span className="text-red-400 text-sm mt-0.5 shrink-0">✗</span>
                    <span className="text-slate-300 text-xs leading-relaxed">{pt}</span>
                  </div>
                </AnimCard>
              ))}
            </div>
          </div>
        </AnimCard>
        {/* After */}
        <AnimCard delay={150} from="right">
          <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/8 overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-2.5 bg-emerald-500/15 border-b border-emerald-400/20">
              <span className="text-base">✅</span>
              <span className="font-black text-emerald-300 text-xs uppercase tracking-wider">{s.after.label}</span>
            </div>
            <div className="p-4 space-y-2">
              {s.after.points.map((pt, i) => (
                <AnimCard key={i} delay={i * 80 + 100} from="right">
                  <div className="flex items-start gap-2">
                    <span className="text-emerald-400 text-sm mt-0.5 shrink-0">✓</span>
                    <span className="text-slate-300 text-xs leading-relaxed">{pt}</span>
                  </div>
                </AnimCard>
              ))}
            </div>
          </div>
        </AnimCard>
      </div>
    </InfoCard>
  );
}

/* ── 4. Goals / Key Points ──────────────────────────────────────────── */
function GoalsSection({ s, delay }) {
  const t = THEME[s.color] ?? THEME.green;
  return (
    <InfoCard t={t} title={s.title} icon={s.icon} delay={delay}>
      <div className="space-y-2.5">
        {s.points.map((pt, i) => (
          <AnimCard key={i} delay={i * 90} from="left">
            <div className="flex items-start gap-3 rounded-xl px-3 py-2.5 bg-white/3 border border-white/8
                            hover:border-white/15 hover:bg-white/5 transition-all duration-200 group">
              <div className={`w-6 h-6 rounded-lg ${t.num} flex items-center justify-center text-xs font-black text-white shrink-0
                               group-hover:scale-110 transition-transform duration-200`}>
                {i + 1}
              </div>
              <span className="text-slate-200 text-sm leading-relaxed">{pt}</span>
            </div>
          </AnimCard>
        ))}
      </div>
    </InfoCard>
  );
}

/* ── 5. Components / Architecture ───────────────────────────────────── */
function ComponentsSection({ s, delay }) {
  const t = THEME[s.color] ?? THEME.orange;
  return (
    <InfoCard t={t} title={s.title} icon={s.icon} delay={delay}>
      <div className="grid grid-cols-2 gap-3">
        {s.items.map((item, i) => (
          <AnimCard key={i} delay={i * 100} from={i % 2 === 0 ? "left" : "right"}>
            <div
              className={`rounded-xl p-4 border ${t.border} ${t.bg} flex gap-3 items-start
                          hover:scale-[1.02] hover:shadow-lg transition-all duration-250 cursor-default`}
              style={{ boxShadow: `0 2px 12px ${t.glow}` }}
            >
              <span className="text-2xl shrink-0">{item.icon}</span>
              <div>
                <p className={`font-bold text-sm ${t.text}`}>{item.name}</p>
                <p className="text-slate-400 text-xs mt-1 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          </AnimCard>
        ))}
      </div>
    </InfoCard>
  );
}

/* ── 6. Real-World Example ──────────────────────────────────────────── */
function RealWorldSection({ s, delay }) {
  const t = THEME[s.color] ?? THEME.cyan;
  return (
    <InfoCard t={t} title={s.title} icon={s.icon} delay={delay}>
      {s.example && (
        <AnimCard delay={0} from="scale">
          <div className={`rounded-xl px-4 py-3 mb-4 ${t.hbg} border ${t.border} flex items-center gap-3 relative overflow-hidden`}
               style={{ boxShadow: `0 0 24px ${t.glow}` }}>
            <div className="absolute inset-0 opacity-10"
                 style={{ background: `radial-gradient(circle at 20% 50%, ${t.accent}, transparent 65%)` }} />
            <span className="text-2xl relative z-10" style={{ animation: "float 3s ease-in-out infinite" }}>🌍</span>
            <div className="relative z-10">
              <p className="text-xs text-slate-400 uppercase tracking-wider">Real-World Example</p>
              <p className={`font-black text-sm ${t.text}`}>{s.example}</p>
            </div>
          </div>
        </AnimCard>
      )}
      <div className="space-y-2">
        {s.points.map((pt, i) => (
          <AnimCard key={i} delay={i * 80 + 100} from="bottom">
            <div className="flex items-start gap-3 text-sm text-slate-300 rounded-lg px-3 py-2
                            hover:bg-white/3 transition-colors duration-200">
              <span className="text-base shrink-0" style={{ animation: `float ${3 + i * 0.6}s ease-in-out infinite` }}>⭐</span>
              <span className="leading-relaxed">{pt}</span>
            </div>
          </AnimCard>
        ))}
      </div>
      {s.tagline && (
        <AnimCard delay={(s.points?.length ?? 0) * 80 + 200} from="scale">
          <div className={`mt-4 rounded-xl ${t.hbg} border ${t.border} p-3 text-center`}
               style={{ boxShadow: `0 0 20px ${t.glow}` }}>
            <p className={`text-sm font-black ${t.text}`}>{s.tagline} 🚀</p>
          </div>
        </AnimCard>
      )}
    </InfoCard>
  );
}

/* ── 7. Equation / Formula ──────────────────────────────────────────── */
function EquationSection({ s, delay }) {
  const t = THEME[s.color] ?? THEME.yellow;
  return (
    <InfoCard t={t} title={s.title} icon={s.icon} delay={delay}>
      <AnimCard delay={0} from="scale">
        <div className={`rounded-xl px-5 py-4 ${t.hbg} border ${t.border} text-center mb-4 relative overflow-hidden`}
             style={{ boxShadow: `0 0 32px ${t.glow}` }}>
          <div className="absolute inset-0 opacity-10"
               style={{ background: `radial-gradient(ellipse at center, ${t.accent}, transparent 70%)` }} />
          <p className={`font-black text-xl ${t.text} relative z-10`}>{s.equation}</p>
        </div>
      </AnimCard>
      {s.parts && (
        <div className="space-y-2">
          {s.parts.map((part, i) => (
            <AnimCard key={i} delay={i * 80 + 100} from="left">
              <div className="flex items-center gap-3 rounded-xl px-3 py-2.5 bg-white/3 border border-white/8
                              hover:border-white/15 transition-all duration-200">
                <span className={`w-7 h-7 rounded-full ${t.num} flex items-center justify-center text-xs font-black text-white shrink-0`}>
                  {i + 1}
                </span>
                <span className={`font-bold text-sm ${t.text}`}>{part.term}</span>
                <span className="text-slate-500 text-sm">—</span>
                <span className="text-slate-300 text-sm flex-1">{part.meaning}</span>
              </div>
            </AnimCard>
          ))}
        </div>
      )}
    </InfoCard>
  );
}

/* ── 8. Tips / Mnemonics ────────────────────────────────────────────── */
function TipsSection({ s, delay }) {
  const t = THEME[s.color] ?? THEME.indigo;
  return (
    <InfoCard t={t} title={s.title} icon={s.icon} delay={delay}>
      <div className="space-y-2.5">
        {s.tips.map((tip, i) => (
          <AnimCard key={i} delay={i * 100} from={i % 2 === 0 ? "left" : "right"}>
            <div className={`flex items-start gap-3 rounded-xl p-3.5 border ${t.border} ${t.bg}
                            hover:scale-[1.01] hover:shadow-lg transition-all duration-250 group`}
                 style={{ boxShadow: `0 2px 10px ${t.glow}` }}>
              <span className="text-xl shrink-0 group-hover:scale-125 transition-transform duration-200">
                {tip.icon ?? "💡"}
              </span>
              <div>
                {tip.label && <p className={`font-black text-sm ${t.text} mb-0.5`}>{tip.label}</p>}
                <p className="text-slate-300 text-sm leading-relaxed">{tip.text}</p>
              </div>
            </div>
          </AnimCard>
        ))}
      </div>
    </InfoCard>
  );
}

/* ── 9. Takeaway / Highlight callout ────────────────────────────────── */
function TakeawaySection({ s, delay }) {
  const t = THEME[s.color] ?? THEME.yellow;
  return (
    <AnimCard delay={delay} from="scale">
      <div className={`rounded-2xl border-2 ${t.border} ${t.bg} p-5 relative overflow-hidden`}
           style={{ boxShadow: `0 0 40px ${t.glow}` }}>
        <div className="absolute inset-0 opacity-5"
             style={{ background: `radial-gradient(circle at 50% 50%, ${t.accent}, transparent 70%)` }} />
        <div className="relative z-10 flex items-start gap-4">
          <span className="text-4xl" style={{ animation: "float 3s ease-in-out infinite" }}>
            {s.icon ?? "🏆"}
          </span>
          <div className="flex-1">
            <p className={`font-black text-base uppercase tracking-wider ${t.text} mb-2`}>{s.title}</p>
            {s.body && <p className="text-slate-200 text-sm leading-relaxed">{s.body}</p>}
            {s.points && (
              <ul className="mt-2 space-y-1.5">
                {s.points.map((pt, i) => (
                  <AnimCard key={i} delay={i * 80} from="bottom">
                    <li className="flex items-start gap-2 text-sm text-slate-200">
                      <span className={`mt-0.5 w-4 h-4 rounded-full ${t.num} flex items-center justify-center text-[9px] font-black text-white shrink-0`}>
                        ✓
                      </span>
                      {pt}
                    </li>
                  </AnimCard>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </AnimCard>
  );
}

/* ── 10. Problems list ──────────────────────────────────────────────── */
function ProblemsSection({ s, delay }) {
  const t = THEME[s.color] ?? THEME.red;
  return (
    <InfoCard t={t} title={s.title} icon={s.icon ?? "⚠️"} delay={delay}>
      <div className="grid grid-cols-2 gap-2">
        {s.points.map((pt, i) => (
          <AnimCard key={i} delay={i * 80} from={i % 2 === 0 ? "left" : "right"}>
            <div className={`rounded-xl p-3 border ${t.border} ${t.bg} flex items-center gap-2.5
                            hover:scale-[1.02] transition-transform duration-200`}>
              <span className="text-lg shrink-0">🔴</span>
              <span className="text-slate-300 text-xs font-medium leading-tight">{pt}</span>
            </div>
          </AnimCard>
        ))}
      </div>
    </InfoCard>
  );
}

/* ── 11. Timeline (evolution-style) ────────────────────────────────── */
function TimelineSection({ s, delay }) {
  const t = THEME[s.color] ?? THEME.purple;
  const eras = s.eras ?? s.steps ?? [];
  return (
    <InfoCard t={t} title={s.title} icon={s.icon} delay={delay}>
      <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${eras.length}, 1fr)` }}>
        {eras.map((era, i) => {
          const cfg = STEP_PALETTE[i % STEP_PALETTE.length];
          return (
            <AnimCard key={i} delay={i * 130} from="bottom">
              <div className={`rounded-xl border ${t.border} ${t.bg} overflow-hidden relative
                              hover:scale-[1.02] transition-transform duration-200`}
                   style={{ boxShadow: `0 4px 16px ${cfg.glow}` }}>
                {/* Top color accent */}
                <div className={`h-1.5 bg-gradient-to-r ${cfg.grad}`} />
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xl">{era.icon}</span>
                    <p className={`font-black text-xs uppercase tracking-wide ${t.text}`}>{era.label}</p>
                  </div>
                  {era.points && (
                    <ul className="space-y-1.5">
                      {era.points.map((pt, j) => (
                        <li key={j} className="flex items-start gap-1.5 text-xs text-slate-300">
                          <span className="text-emerald-400 mt-0.5 shrink-0">•</span>
                          {pt}
                        </li>
                      ))}
                    </ul>
                  )}
                  {era.desc && <p className="text-slate-400 text-xs leading-relaxed">{era.desc}</p>}
                </div>
                {/* Arrow to next era */}
                {i < eras.length - 1 && (
                  <div className="absolute -right-3 top-1/2 -translate-y-1/2 z-20 text-white/40 font-bold text-base"
                       style={{ animation: "pulse 1.5s ease-in-out infinite", animationDelay: `${i * 0.2}s` }}>
                    ▶
                  </div>
                )}
              </div>
            </AnimCard>
          );
        })}
      </div>
    </InfoCard>
  );
}

/* ── Dispatcher ────────────────────────────────────────────────────── */
function SectionRenderer({ section, index }) {
  const delay = index * 60;
  const props = { s: section, delay };
  switch (section.type) {
    case "definition":   return <DefinitionSection  {...props} />;
    case "flow":         return <FlowSection        {...props} />;
    case "comparison":   return <ComparisonSection  {...props} />;
    case "goals":        return <GoalsSection       {...props} />;
    case "components":   return <ComponentsSection  {...props} />;
    case "realworld":    return <RealWorldSection   {...props} />;
    case "equation":     return <EquationSection    {...props} />;
    case "tips":         return <TipsSection        {...props} />;
    case "takeaway":     return <TakeawaySection    {...props} />;
    case "problems":     return <ProblemsSection    {...props} />;
    case "timeline":     return <TimelineSection    {...props} />;
    default:             return <DefinitionSection  {...props} />;
  }
}

/* ── Step detail card ─────────────────────────────────────────────── */
const STEP_COLORS_LIST = ["orange", "indigo", "pink", "yellow", "red"];

function StepDetailCard({ step, index }) {
  const color = STEP_COLORS_LIST[index % STEP_COLORS_LIST.length];
  const t = THEME[color];
  const cfg = STEP_PALETTE[index % STEP_PALETTE.length];
  const points = step.explanation
    .replace(/([.!?])\s+/g, "$1\n")
    .split("\n")
    .map(s => s.trim())
    .filter(s => s.length > 15)
    .slice(0, 3);

  return (
    <AnimCard delay={index * 80} from="bottom">
      <div className={`rounded-2xl border ${t.border} ${t.bg} overflow-hidden`}
           style={{ boxShadow: `0 4px 20px ${t.glow}` }}>
        <div className={`h-1 bg-gradient-to-r ${cfg.grad}`} />
        <div className={`flex items-center gap-3 px-5 py-3 ${t.hbg} border-b ${t.border}`}>
          <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${cfg.grad} flex items-center justify-center font-black text-white text-sm shadow-lg`}>
            {index + 1}
          </div>
          <h3 className={`font-black text-sm tracking-widest uppercase ${t.text}`}>{step.title}</h3>
        </div>
        <div className="p-5 space-y-2.5">
          {(points.length > 0 ? points : [step.explanation]).map((pt, i) => (
            <AnimCard key={i} delay={i * 70} from="left">
              <div className="flex items-start gap-3">
                <span className={`w-5 h-5 rounded-md ${t.num} flex items-center justify-center text-[10px] font-black text-white shrink-0 mt-0.5`}>
                  {i + 1}
                </span>
                <span className="text-slate-200 text-sm leading-relaxed">{pt}</span>
              </div>
            </AnimCard>
          ))}
        </div>
      </div>
    </AnimCard>
  );
}

/* ── Auto-builder ─────────────────────────────────────────────────── */
function buildAutoVisualNotes(topic) {
  if (!topic?.introduction) return null;
  const sections = [];

  sections.push({
    type: "definition", icon: "📖", color: "blue",
    title: "What Is It?", body: topic.introduction,
  });

  if (topic.realWorldAnalogy?.body) {
    const { title, body } = topic.realWorldAnalogy;
    const pts = body.replace(/([.!?])\s+/g, "$1\n").split("\n")
      .map(s => s.trim()).filter(s => s.length > 15).slice(0, 4);
    sections.push({
      type: "realworld", icon: "🌍", color: "cyan",
      title: "Real-World Analogy", example: title,
      points: pts.length > 0 ? pts : [body],
    });
  }

  if (topic.conceptSteps?.length > 0) {
    const ICONS = ["1️⃣","2️⃣","3️⃣","4️⃣","5️⃣"];
    sections.push({
      type: "flow", icon: "⚙️", color: "purple", title: "How It Works",
      steps: topic.conceptSteps.slice(0, 5).map((cs, i) => ({
        icon: ICONS[i],
        label: cs.title.split(" ").slice(0, 3).join(" "),
        desc:  cs.title.split(" ").slice(3).join(" ") || undefined,
      })),
    });
  }

  if (topic.keyTakeaways?.length > 0) {
    sections.push({
      type: "takeaway", icon: "🏆", color: "yellow",
      title: "Key Takeaways", points: topic.keyTakeaways.slice(0, 5),
    });
  }

  return {
    headline: topic.title,
    tagline: `Visual breakdown of ${topic.title}`,
    sections,
    _autoGenerated: true,
    _conceptSteps: topic.conceptSteps ?? [],
  };
}

/* ── Main export ──────────────────────────────────────────────────── */
export default function VisualNotesPanel({ topic }) {
  const vn = topic?.visualNotes ?? buildAutoVisualNotes(topic);

  if (!vn) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
        <span className="text-6xl" style={{ animation: "float 3s ease-in-out infinite" }}>🎨</span>
        <h3 className="text-xl font-bold text-white">Visual Notes Coming Soon</h3>
        <p className="text-slate-400 max-w-sm">
          Illustrated infographic-style notes for this topic are being prepared.
        </p>
        <div className="mt-2 px-4 py-2 rounded-full bg-brand-400/10 border border-brand-400/20 text-brand-300 text-sm">
          📌 Full explanation available in the Learn tab
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* ── Hero headline ────────────────────────────────────── */}
      <AnimCard delay={0} from="scale">
        <div className="rounded-2xl border border-brand-400/30 p-6 text-center relative overflow-hidden"
             style={{ background: "linear-gradient(135deg,rgba(99,102,241,0.18),rgba(168,85,247,0.10))" }}>
          {/* Floating orbs */}
          <div className="absolute top-2 left-12 w-28 h-28 rounded-full opacity-10 blur-2xl"
               style={{ background: "#6366f1", animation: "float 6s ease-in-out infinite" }} />
          <div className="absolute bottom-2 right-12 w-20 h-20 rounded-full opacity-10 blur-2xl"
               style={{ background: "#a855f7", animation: "float 8s ease-in-out infinite reverse" }} />
          <p className="text-xs uppercase tracking-[0.3em] text-brand-400 mb-2 font-semibold relative z-10">
            ✦ Visual Notes ✦
          </p>
          <h2 className="text-3xl font-black text-white mb-1 relative z-10">{vn.headline}</h2>
          {vn.tagline && (
            <p className="text-slate-400 text-sm font-medium relative z-10">{vn.tagline}</p>
          )}
        </div>
      </AnimCard>

      {/* ── Section cards ────────────────────────────────────── */}
      {vn.sections.map((section, i) => (
        <SectionRenderer key={i} section={section} index={i + 1} />
      ))}

      {/* ── Step breakdown ───────────────────────────────────── */}
      {vn._autoGenerated && vn._conceptSteps.length > 0 && (
        <div className="space-y-4">
          <AnimCard delay={0} from="bottom">
            <div className="flex items-center gap-3 px-1">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
              <span className="text-xs text-slate-500 uppercase tracking-widest font-semibold px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                Step-by-Step Breakdown
              </span>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
            </div>
          </AnimCard>
          {vn._conceptSteps.slice(0, 5).map((step, i) => (
            <StepDetailCard key={i} step={step} index={i} />
          ))}
        </div>
      )}

      {/* ── Footer ───────────────────────────────────────────── */}
      <div className="text-center py-3">
        <p className="text-xs text-slate-700 tracking-wider">
          ✦ DEVPATH VISUAL NOTES ✦
        </p>
      </div>
    </div>
  );
}
