/**
 * RuntimeVisualizer.jsx
 * Shows execution steps as animated visual blocks — one per parsed line.
 * Steps stream in sequentially (like watching code run live).
 */

import React, { useEffect, useRef, useState } from "react";
import { T } from "./codeParser";

/* ── color palette per step type ─────────────────────────────────── */
const TYPE_META = {
  [T.VAR]:        { label:"VARIABLE",   color:"#6366f1", bg:"rgba(99,102,241,.12)",   border:"rgba(99,102,241,.35)",  emoji:"📦" },
  [T.ARRAY]:      { label:"ARRAY",      color:"#f59e0b", bg:"rgba(245,158,11,.10)",   border:"rgba(245,158,11,.35)",  emoji:"[]" },
  [T.OBJECT]:     { label:"HASHMAP",    color:"#06b6d4", bg:"rgba(6,182,212,.10)",    border:"rgba(6,182,212,.35)",   emoji:"🗺️" },
  [T.LOOP]:       { label:"LOOP",       color:"#8b5cf6", bg:"rgba(139,92,246,.12)",   border:"rgba(139,92,246,.35)",  emoji:"🔄" },
  [T.CONDITION]:  { label:"CONDITION",  color:"#10b981", bg:"rgba(16,185,129,.10)",   border:"rgba(16,185,129,.35)",  emoji:"⑂" },
  [T.MATH]:       { label:"COMPUTE",    color:"#ec4899", bg:"rgba(236,72,153,.10)",   border:"rgba(236,72,153,.35)",  emoji:"∑" },
  [T.ASSIGN]:     { label:"ASSIGN",     color:"#6366f1", bg:"rgba(99,102,241,.10)",   border:"rgba(99,102,241,.25)",  emoji:"←" },
  [T.OBJ_SET]:    { label:"MAP.PUT",    color:"#06b6d4", bg:"rgba(6,182,212,.10)",    border:"rgba(6,182,212,.35)",   emoji:"🔑" },
  [T.ARR_OP]:     { label:"LIST.ADD",   color:"#f59e0b", bg:"rgba(245,158,11,.10)",   border:"rgba(245,158,11,.25)",  emoji:"+" },
  [T.RETURN]:     { label:"RETURN",     color:"#10b981", bg:"rgba(16,185,129,.12)",   border:"rgba(16,185,129,.4)",   emoji:"✓" },
  [T.FN_DEF]:     { label:"FUNCTION",   color:"#a78bfa", bg:"rgba(167,139,250,.10)",  border:"rgba(167,139,250,.3)",  emoji:"ƒ" },
  [T.FN_CALL]:    { label:"CALL",       color:"#a78bfa", bg:"rgba(167,139,250,.10)",  border:"rgba(167,139,250,.25)", emoji:"→" },
  [T.PRINT]:      { label:"OUTPUT",     color:"#34d399", bg:"rgba(52,211,153,.10)",   border:"rgba(52,211,153,.3)",   emoji:"📢" },
  [T.IMPORT]:     { label:"IMPORT",     color:"#94a3b8", bg:"rgba(148,163,184,.06)",  border:"rgba(148,163,184,.2)",  emoji:"📥" },
  [T.CLASS]:      { label:"CLASS",      color:"#f472b6", bg:"rgba(244,114,182,.10)",  border:"rgba(244,114,182,.3)",  emoji:"🏗️" },
  [T.SQL_SELECT]: { label:"SELECT",     color:"#06b6d4", bg:"rgba(6,182,212,.10)",    border:"rgba(6,182,212,.3)",    emoji:"🗄️" },
  [T.SQL_JOIN]:   { label:"JOIN",       color:"#8b5cf6", bg:"rgba(139,92,246,.10)",   border:"rgba(139,92,246,.3)",   emoji:"⊕" },
  [T.SQL_WHERE]:  { label:"FILTER",     color:"#f59e0b", bg:"rgba(245,158,11,.10)",   border:"rgba(245,158,11,.3)",   emoji:"🔍" },
};
const DEFAULT_META = { label:"EXEC", color:"#6366f1", bg:"rgba(99,102,241,.08)", border:"rgba(99,102,241,.2)", emoji:"▶" };

/* ── tiny helpers ─────────────────────────────────────────────────── */
function getMeta(type) { return TYPE_META[type] || DEFAULT_META; }

/* ── visual blocks per step type ─────────────────────────────────── */

function ArrayBlock({ values, label = "ARRAY" }) {
  if (!values || values.length === 0) return null;
  return (
    <div style={{ marginTop:10 }}>
      <p style={{ fontSize:9, fontWeight:700, letterSpacing:"0.13em", color:"rgba(255,255,255,.28)", textTransform:"uppercase", marginBottom:6 }}>{label}</p>
      <div style={{ display:"flex", gap:8, flexWrap:"wrap", alignItems:"flex-end" }}>
        {values.slice(0, 10).map((v, i) => (
          <div key={i} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
            <div style={{
              minWidth:38, height:38, padding:"0 6px", borderRadius:10,
              background: i === 0 ? "linear-gradient(135deg,#6366f1,#8b5cf6)" : "rgba(255,255,255,.06)",
              border: i === 0 ? "1.5px solid rgba(139,92,246,.8)" : "1px solid rgba(255,255,255,.1)",
              boxShadow: i === 0 ? "0 0 16px rgba(99,102,241,.4)" : "none",
              display:"flex", alignItems:"center", justifyContent:"center",
              fontFamily:"monospace", fontWeight:700, fontSize:13, color: i === 0 ? "#fff" : "rgba(255,255,255,.6)",
              transition:"all .3s",
            }}>{v}</div>
            <span style={{ fontSize:9, color:"rgba(255,255,255,.22)" }}>{i}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function VarBlock({ name, value }) {
  return (
    <div style={{
      display:"inline-flex", alignItems:"center", gap:8, marginTop:10,
      padding:"8px 16px", borderRadius:12,
      background:"rgba(99,102,241,.14)", border:"1.5px solid rgba(99,102,241,.4)",
      boxShadow:"0 0 16px rgba(99,102,241,.15)",
    }}>
      <span style={{ fontFamily:"monospace", fontWeight:700, fontSize:13, color:"#a5b4fc" }}>{name}</span>
      <span style={{ color:"rgba(255,255,255,.3)", fontSize:12 }}>=</span>
      <span style={{ fontFamily:"monospace", fontWeight:700, fontSize:13, color:"#fff" }}>{value}</span>
    </div>
  );
}

function MapEmptyBlock({ name }) {
  return (
    <div style={{
      marginTop:10, padding:"10px 16px", borderRadius:12,
      background:"rgba(6,182,212,.06)", border:"1px dashed rgba(6,182,212,.3)",
    }}>
      <p style={{ fontSize:10, fontWeight:700, color:"rgba(6,182,212,.7)", letterSpacing:"0.1em", textTransform:"uppercase" }}>{name} = {"{}"}</p>
      <p style={{ fontSize:10, color:"rgba(255,255,255,.25)", marginTop:4, fontStyle:"italic" }}>Empty — ready for O(1) inserts</p>
    </div>
  );
}

function MapSetBlock({ key, val }) {
  return (
    <div style={{ marginTop:10, display:"flex", alignItems:"center", gap:10 }}>
      <div style={{
        display:"flex", alignItems:"center", gap:8, padding:"8px 14px", borderRadius:12,
        background:"rgba(6,182,212,.12)", border:"1.5px solid rgba(6,182,212,.4)",
        boxShadow:"0 0 14px rgba(6,182,212,.15)",
      }}>
        <span style={{ fontFamily:"monospace", fontWeight:700, fontSize:13, color:"#22d3ee" }}>{key}</span>
        <span style={{ color:"rgba(255,255,255,.3)", fontSize:13 }}>→</span>
        <span style={{ fontFamily:"monospace", fontWeight:700, fontSize:13, color:"#fff" }}>{val}</span>
      </div>
    </div>
  );
}

function LoopBlock({ expression }) {
  const arrMatch = expression?.match(/i\s*<\s*(\w+\.length|\d+)/);
  const bound = arrMatch?.[1] || "n";
  const boxes = ["0", "1", "2", "…", bound];
  return (
    <div style={{ marginTop:10 }}>
      <div style={{ display:"flex", alignItems:"flex-end", gap:6 }}>
        {boxes.map((v, i) => (
          <div key={i} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
            <div style={{
              minWidth:34, height:34, padding:"0 6px", borderRadius:9, display:"flex", alignItems:"center", justifyContent:"center",
              background: i === 0 ? "linear-gradient(135deg,#8b5cf6,#a78bfa)" : "rgba(255,255,255,.05)",
              border: i === 0 ? "1.5px solid rgba(139,92,246,.8)" : "1px solid rgba(255,255,255,.08)",
              boxShadow: i === 0 ? "0 0 14px rgba(139,92,246,.4)" : "none",
              fontFamily:"monospace", fontWeight:700, fontSize:11,
              color: i === 0 ? "#fff" : "rgba(255,255,255,.4)",
            }}>{v}</div>
            {i === 0 && <span style={{ fontSize:8, color:"#a78bfa", fontWeight:700 }}>i=0</span>}
          </div>
        ))}
        <span style={{ fontSize:11, color:"rgba(255,255,255,.4)", marginBottom:4, marginLeft:4 }}>← pointer starts here</span>
      </div>
    </div>
  );
}

function MathBlock({ expression, varName }) {
  /* try to show A op B = result */
  const m = expression?.match(/(.+?)\s*([\+\-\*\/\%])\s*(.+)/);
  if (!m) return <VarBlock name={varName} value={expression} />;
  return (
    <div style={{ marginTop:10, display:"flex", alignItems:"center", gap:8, flexWrap:"wrap" }}>
      <div style={{ padding:"6px 12px", borderRadius:10, background:"rgba(236,72,153,.1)", border:"1px solid rgba(236,72,153,.3)", fontFamily:"monospace", fontWeight:700, fontSize:13, color:"#f9a8d4" }}>{m[1]}</div>
      <span style={{ fontSize:18, color:"rgba(236,72,153,.8)", fontWeight:700 }}>{m[2]}</span>
      <div style={{ padding:"6px 12px", borderRadius:10, background:"rgba(236,72,153,.1)", border:"1px solid rgba(236,72,153,.3)", fontFamily:"monospace", fontWeight:700, fontSize:13, color:"#f9a8d4" }}>{m[3]}</div>
      <span style={{ fontSize:13, color:"rgba(255,255,255,.3)" }}>=</span>
      <div style={{ padding:"6px 12px", borderRadius:10, background:"rgba(236,72,153,.2)", border:"1.5px solid rgba(236,72,153,.5)", fontFamily:"monospace", fontWeight:700, fontSize:13, color:"#fff", boxShadow:"0 0 12px rgba(236,72,153,.2)" }}>{varName}</div>
    </div>
  );
}

function ConditionBlock({ condition }) {
  return (
    <div style={{ marginTop:10 }}>
      <div style={{ display:"flex", gap:10, alignItems:"flex-start" }}>
        <div style={{ padding:"8px 14px", borderRadius:12, background:"rgba(16,185,129,.08)", border:"1px solid rgba(16,185,129,.3)", fontFamily:"monospace", fontSize:12, color:"#6ee7b7", maxWidth:"70%" }}>{condition}</div>
      </div>
      <div style={{ display:"flex", gap:8, marginTop:8 }}>
        <div style={{ padding:"5px 12px", borderRadius:8, background:"rgba(16,185,129,.15)", border:"1px solid rgba(16,185,129,.4)", fontSize:11, fontWeight:700, color:"#34d399" }}>TRUE →</div>
        <div style={{ padding:"5px 12px", borderRadius:8, background:"rgba(255,255,255,.04)", border:"1px solid rgba(255,255,255,.1)", fontSize:11, fontWeight:700, color:"rgba(255,255,255,.35)" }}>FALSE →</div>
      </div>
    </div>
  );
}

function ReturnBlock({ expression }) {
  return (
    <div style={{
      marginTop:10, display:"inline-flex", alignItems:"center", gap:10,
      padding:"10px 18px", borderRadius:14,
      background:"linear-gradient(135deg,rgba(16,185,129,.15),rgba(52,211,153,.08))",
      border:"1.5px solid rgba(16,185,129,.5)",
      boxShadow:"0 0 20px rgba(16,185,129,.15)",
    }}>
      <span style={{ fontSize:18 }}>✓</span>
      <span style={{ fontFamily:"monospace", fontWeight:700, fontSize:13, color:"#34d399" }}>return</span>
      <span style={{ fontFamily:"monospace", fontSize:13, color:"#fff" }}>{expression}</span>
    </div>
  );
}

function PrintBlock({ expression }) {
  return (
    <div style={{
      marginTop:10, padding:"8px 14px", borderRadius:12,
      background:"rgba(52,211,153,.07)", border:"1px solid rgba(52,211,153,.25)",
      display:"flex", alignItems:"center", gap:8,
    }}>
      <span style={{ fontSize:13, fontFamily:"monospace", color:"#6ee7b7" }}>▶</span>
      <span style={{ fontFamily:"monospace", fontSize:12, color:"rgba(255,255,255,.7)" }}>{expression}</span>
    </div>
  );
}

function FnBlock({ name, params, isCall }) {
  return (
    <div style={{
      marginTop:10, display:"inline-flex", alignItems:"center", gap:6,
      padding:"8px 16px", borderRadius:12,
      background:"rgba(167,139,250,.1)", border:"1.5px solid rgba(167,139,250,.35)",
      boxShadow:"0 0 12px rgba(167,139,250,.12)",
    }}>
      <span style={{ fontFamily:"monospace", fontWeight:700, fontSize:13, color:"#c4b5fd" }}>{isCall ? "" : "ƒ "}{name}</span>
      <span style={{ fontFamily:"monospace", fontSize:13, color:"rgba(255,255,255,.5)" }}>({params || ""})</span>
    </div>
  );
}

function SQLBlock({ expression }) {
  return (
    <div style={{
      marginTop:10, padding:"8px 14px", borderRadius:12,
      background:"rgba(6,182,212,.07)", border:"1px solid rgba(6,182,212,.25)",
      fontFamily:"monospace", fontSize:12, color:"#67e8f9", lineHeight:1.5,
    }}>
      {expression}
    </div>
  );
}

/* ─── single step card ───────────────────────────────────────────── */
function StepCard({ step, isActive, isVisible }) {
  const meta = getMeta(step.type);

  const body = (() => {
    switch (step.type) {
      case T.ARRAY:    return <ArrayBlock values={step.values} label={step.varName?.toUpperCase() || "ARRAY"} />;
      case T.VAR:      return <VarBlock  name={step.varName} value={step.expression} />;
      case T.OBJECT:   return <MapEmptyBlock name={step.varName} />;
      case T.OBJ_SET:  return <MapSetBlock  key_={step.meta?.key} key={step.meta?.key} val={step.meta?.val} />;
      case T.LOOP:     return <LoopBlock    expression={step.expression} />;
      case T.MATH:     return <MathBlock    expression={step.expression} varName={step.varName} />;
      case T.CONDITION:return <ConditionBlock condition={step.expression} />;
      case T.RETURN:   return <ReturnBlock   expression={step.expression} />;
      case T.PRINT:    return <PrintBlock    expression={step.expression} />;
      case T.FN_DEF:   return <FnBlock       name={step.varName} params={step.meta?.params} isCall={false} />;
      case T.FN_CALL:  return <FnBlock       name={step.varName} params={step.expression}   isCall={true} />;
      case T.ARR_OP:   return <VarBlock      name=".add" value={step.expression} />;
      case T.SQL_SELECT:
      case T.SQL_JOIN:
      case T.SQL_WHERE:return <SQLBlock      expression={step.expression} />;
      case T.IMPORT:   return <VarBlock      name="import" value={step.meta?.mod || step.explain} />;
      case T.CLASS:    return <FnBlock       name={step.varName} params="" isCall={false} />;
      default:         return null;
    }
  })();

  return (
    <div style={{
      padding:"14px 16px", borderRadius:16, marginBottom:10,
      background: isActive ? meta.bg : "rgba(255,255,255,.02)",
      border: isActive ? `1.5px solid ${meta.border}` : "1px solid rgba(255,255,255,.06)",
      boxShadow: isActive ? `0 0 20px ${meta.color}18` : "none",
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? "translateY(0)" : "translateY(12px)",
      transition: "all 0.4s cubic-bezier(.34,1.2,.64,1)",
    }}>
      {/* header row */}
      <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:4 }}>
        <span style={{ fontSize:14 }}>{meta.emoji}</span>
        <span style={{
          fontSize:9, fontWeight:800, letterSpacing:"0.12em",
          padding:"2px 8px", borderRadius:6,
          background: `${meta.color}22`, color: meta.color,
          border: `1px solid ${meta.color}44`,
          textTransform:"uppercase",
        }}>{meta.label}</span>
        <span style={{ fontSize:10, color:"rgba(255,255,255,.2)", marginLeft:"auto" }}>Line {step.lineNum}</span>
      </div>

      {/* code line preview */}
      <div style={{ fontFamily:"monospace", fontSize:11, color:"rgba(255,255,255,.45)", background:"rgba(0,0,0,.3)", borderRadius:8, padding:"4px 10px", marginBottom:6, overflow:"hidden", whiteSpace:"nowrap", textOverflow:"ellipsis" }}>
        {step.rawLine?.trim()}
      </div>

      {/* visual body */}
      {body}

      {/* explanation */}
      <p style={{ fontSize:12, color:"rgba(255,255,255,.5)", marginTop:10, lineHeight:1.5 }}>
        {step.explain}
      </p>
    </div>
  );
}

/* ─── main component ─────────────────────────────────────────────── */
export default function RuntimeVisualizer({ steps = [], running = false }) {
  const [visible, setVisible] = useState(0);  /* how many steps shown so far */
  const scrollRef = useRef(null);
  const prevSteps = useRef(0);

  /* stream steps in one-by-one when running or when new steps arrive */
  useEffect(() => {
    if (steps.length === 0) { setVisible(0); prevSteps.current = 0; return; }
    if (steps.length === prevSteps.current) return;

    prevSteps.current = steps.length;
    setVisible(0);

    let i = 0;
    const id = setInterval(() => {
      i++;
      setVisible(i);
      if (i >= steps.length) clearInterval(id);
    }, 280);
    return () => clearInterval(id);
  }, [steps.length]);

  /* auto-scroll to latest */
  useEffect(() => {
    if (scrollRef.current)
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [visible]);

  /* ── empty / running states ───────────────────────────────────── */
  if (steps.length === 0) {
    return (
      <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"40px 24px", gap:12 }}>
        {running
          ? <>
              <div style={{ width:40, height:40, borderRadius:"50%", border:"3px solid rgba(99,102,241,.15)", borderTop:"3px solid #6366f1", animation:"spin 0.8s linear infinite" }} />
              <p style={{ color:"rgba(255,255,255,.4)", fontSize:13 }}>Analyzing code...</p>
            </>
          : <>
              <span style={{ fontSize:36, opacity:.35 }}>▶</span>
              <p style={{ color:"rgba(255,255,255,.3)", fontSize:13 }}>Click <strong style={{ color:"#34d399" }}>Run</strong> to visualize execution</p>
            </>
        }
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <div ref={scrollRef} style={{ padding:"16px 16px 8px", overflowY:"auto", maxHeight:"100%" }}>
      <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:14 }}>
        <div style={{ width:8, height:8, borderRadius:"50%", background:"#34d399", boxShadow:"0 0 8px #34d399", animation:"pulse 1.5s ease-in-out infinite" }} />
        <span style={{ fontSize:11, fontWeight:700, color:"rgba(255,255,255,.5)", textTransform:"uppercase", letterSpacing:"0.1em" }}>
          Execution Trace — {steps.length} operations
        </span>
        <style>{`
          @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(.8)} }
        `}</style>
      </div>

      {steps.map((step, i) => (
        <StepCard
          key={i}
          step={step}
          isActive={i === visible - 1}
          isVisible={i < visible}
        />
      ))}
    </div>
  );
}
