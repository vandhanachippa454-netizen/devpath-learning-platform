/**
 * UniversalVisualizer — NeetBot-inspired + multi-mode visualization engine
 * Modes: execute (step-by-step) | arch (SVG node graph) | pipeline | flow
 * Auto-selects based on topic courseId / topicId; user can override.
 */

import React, { useState, useEffect, useRef } from "react";
import {
  Play, Pause, SkipBack, SkipForward, ChevronLeft, ChevronRight,
  Send, Cpu, GitBranch, Zap, Layers, Activity, Network, Bot,
  Database, Code2, Sparkles
} from "lucide-react";

/* ═══════════════════════════════════════════════════════════════════
   1.  HELPERS — execution frame builder
   ═══════════════════════════════════════════════════════════════════ */
function buildFrames(steps = []) {
  const acc = { map: [], set: [] };
  return steps.map((step, idx) => {
    const code  = step.code || "";
    const expl  = step.explanation || "";

    /* array */
    let arrayData = null;
    const arrM = code.match(/\{([^{};\n]+)\}/);
    if (arrM) {
      const items = arrM[1].split(",").map(s => s.trim()).filter(s => s && s.length <= 8);
      if (items.length >= 2 && items.length <= 10)
        arrayData = { label: /num|arr/i.test(code) ? "NUMS" : "ARRAY", items, activeIdx: Math.min(idx, items.length - 1) };
    }

    /* map */
    const puts = [...code.matchAll(/\.put\(([^,)]+),\s*([^)]+)\)/g)];
    puts.forEach(m => acc.map.push({ key: m[1].trim(), val: m[2].trim() }));
    const hasMap = /HashMap|Map<|\.containsKey/.test(code + expl);

    /* set */
    const adds = [...code.matchAll(/\.add\(([^)]+)\)/g)];
    adds.forEach(m => acc.set.push(m[1].trim()));
    const hasSet = /HashSet|Set<|hs\.add/.test(code + expl);

    /* result */
    const resM  = code.match(/new\s+int\[(\d+)\]/);
    const resultSize = resM ? Math.min(+resM[1], 6) : null;

    return {
      arrayData,
      mapData:  hasMap ? { label: "MAP (value → index)", entries: [...acc.map] } : null,
      setData:  hasSet ? { label: "HASHSET (HS)",         entries: [...acc.set] } : null,
      resultSize,
      opText: (expl.split(". ")[0] || step.title || "") + ".",
      step,
    };
  });
}

/* AI mock answers */
function autoAnswer(q, step) {
  const lc = q.toLowerCase();
  if (/time|complex/.test(lc)) return "Time complexity: O(n) — single pass through the data.";
  if (/space/.test(lc))        return "Space complexity: O(n) — hash map stores up to n entries.";
  if (/why/.test(lc))          return step?.explanation || "This step is essential to the algorithm's correctness.";
  if (/what/.test(lc))         return `"${step?.title}": ${(step?.explanation || "").split(".")[0]}.`;
  if (/how/.test(lc))          return "We iterate once and use O(1) hash lookups to avoid nested loops.";
  return (step?.explanation || "This step processes the current element.").split(".")[0] + ".";
}

/* ═══════════════════════════════════════════════════════════════════
   2.  ARCHITECTURE GRAPH DEFINITIONS
   ═══════════════════════════════════════════════════════════════════ */
const ARCH_GRAPHS = {
  "spring-boot": {
    nodes: [
      { id:"client",     x:30,  y:85, w:110, label:"Client",      sub:"Browser / App",  color:"#06b6d4", emoji:"🌐" },
      { id:"controller", x:190, y:85, w:130, label:"Controller",   sub:"@RestController",color:"#6366f1", emoji:"🎮" },
      { id:"service",    x:375, y:85, w:110, label:"Service",      sub:"@Service",       color:"#8b5cf6", emoji:"⚙️" },
      { id:"repo",       x:540, y:85, w:120, label:"Repository",   sub:"@Repository",    color:"#ec4899", emoji:"📁" },
      { id:"db",         x:715, y:85, w:110, label:"Database",     sub:"MySQL / JPA",    color:"#f59e0b", emoji:"🗄️" },
    ],
    edges:[
      { from:"client",     to:"controller", label:"HTTP" },
      { from:"controller", to:"service",    label:"Call" },
      { from:"service",    to:"repo",       label:"CRUD" },
      { from:"repo",       to:"db",         label:"SQL" },
    ],
  },
  "spark": {
    nodes: [
      { id:"driver",  x:30,  y:85, w:120, label:"Spark Driver",   sub:"SparkContext",  color:"#f59e0b", emoji:"🚗" },
      { id:"cluster", x:210, y:85, w:140, label:"Cluster Manager",sub:"YARN / Mesos",  color:"#6366f1", emoji:"🎛️" },
      { id:"w1",      x:410, y:20, w:120, label:"Worker Node",    sub:"Executor 1",    color:"#8b5cf6", emoji:"⚡" },
      { id:"w2",      x:410, y:150,w:120, label:"Worker Node",    sub:"Executor 2",    color:"#8b5cf6", emoji:"⚡" },
      { id:"storage", x:600, y:85, w:110, label:"Storage",        sub:"HDFS / S3",     color:"#10b981", emoji:"💾" },
    ],
    edges:[
      { from:"driver",  to:"cluster", label:"Submit" },
      { from:"cluster", to:"w1",      label:"Tasks"  },
      { from:"cluster", to:"w2",      label:"Tasks"  },
      { from:"w1",      to:"storage", label:"Write"  },
      { from:"w2",      to:"storage", label:"Write"  },
    ],
  },
  "kubernetes": {
    nodes: [
      { id:"user",      x:20,  y:85, w:90,  label:"kubectl",      sub:"CLI",              color:"#06b6d4", emoji:"👤" },
      { id:"apiserver", x:165, y:85, w:120, label:"API Server",   sub:"kube-apiserver",   color:"#f59e0b", emoji:"🔌" },
      { id:"scheduler", x:345, y:20, w:110, label:"Scheduler",    sub:"kube-scheduler",   color:"#6366f1", emoji:"📅" },
      { id:"etcd",      x:345, y:150,w:90,  label:"etcd",         sub:"State Store",      color:"#ec4899", emoji:"💾" },
      { id:"node",      x:510, y:85, w:120, label:"Worker Node",  sub:"kubelet",          color:"#8b5cf6", emoji:"🖥️" },
      { id:"pod",       x:690, y:85, w:90,  label:"Pod",          sub:"Container",        color:"#10b981", emoji:"📦" },
    ],
    edges:[
      { from:"user",      to:"apiserver", label:"Request" },
      { from:"apiserver", to:"scheduler", label:"Schedule" },
      { from:"apiserver", to:"etcd",      label:"Store"   },
      { from:"scheduler", to:"node",      label:"Assign"  },
      { from:"node",      to:"pod",       label:"Run"     },
    ],
  },
  "hadoop": {
    nodes: [
      { id:"client",   x:30,  y:90, w:90,  label:"Client",    sub:"HDFS Client", color:"#06b6d4", emoji:"🖥️" },
      { id:"namenode", x:185, y:90, w:120, label:"NameNode",  sub:"Metadata",    color:"#f59e0b", emoji:"📋" },
      { id:"dn1",      x:380, y:20, w:110, label:"DataNode 1",sub:"Block Store", color:"#8b5cf6", emoji:"💾" },
      { id:"dn2",      x:380, y:90, w:110, label:"DataNode 2",sub:"Block Store", color:"#8b5cf6", emoji:"💾" },
      { id:"dn3",      x:380, y:160,w:110, label:"DataNode 3",sub:"Block Store", color:"#8b5cf6", emoji:"💾" },
    ],
    edges:[
      { from:"client",   to:"namenode", label:"Lookup" },
      { from:"namenode", to:"dn1",      label:"Blocks" },
      { from:"namenode", to:"dn2",      label:"Blocks" },
      { from:"namenode", to:"dn3",      label:"Blocks" },
      { from:"client",   to:"dn1",      label:"R/W"    },
    ],
  },
  "hive": {
    nodes: [
      { id:"ql",    x:20,  y:85, w:90,  label:"HiveQL",   sub:"Query",           color:"#06b6d4", emoji:"🔍" },
      { id:"driver",x:175, y:85, w:120, label:"Hive Driver",sub:"Parser",         color:"#6366f1", emoji:"🎮" },
      { id:"meta",  x:360, y:20, w:110, label:"Metastore", sub:"Schema Registry", color:"#f59e0b", emoji:"📚" },
      { id:"exec",  x:360, y:150,w:130, label:"Exec Engine",sub:"Tez / MR",       color:"#8b5cf6", emoji:"⚡" },
      { id:"hdfs",  x:560, y:85, w:90,  label:"HDFS",      sub:"Storage",         color:"#10b981", emoji:"💾" },
    ],
    edges:[
      { from:"ql",     to:"driver", label:"HiveQL" },
      { from:"driver", to:"meta",   label:"Schema" },
      { from:"driver", to:"exec",   label:"Plan"   },
      { from:"exec",   to:"hdfs",   label:"Data"   },
    ],
  },
};

/* ═══════════════════════════════════════════════════════════════════
   3.  PIPELINE STAGE DEFINITIONS
   ═══════════════════════════════════════════════════════════════════ */
const PIPELINES = {
  "spark":   [
    { label:"Ingest",    sub:"Read source",      icon:"📥", color:"#06b6d4" },
    { label:"Parse",     sub:"Schema inference", icon:"🔍", color:"#6366f1" },
    { label:"Transform", sub:"map/filter/join",  icon:"⚙️", color:"#8b5cf6" },
    { label:"Shuffle",   sub:"Repartition",      icon:"🔀", color:"#ec4899" },
    { label:"Aggregate", sub:"groupBy/agg",      icon:"∑",  color:"#f59e0b" },
    { label:"Write",     sub:"Parquet/Delta",    icon:"📤", color:"#10b981" },
  ],
  "hadoop":  [
    { label:"Input Split",sub:"HDFS blocks",     icon:"📂", color:"#06b6d4" },
    { label:"Map",       sub:"Map function",     icon:"🗺️", color:"#6366f1" },
    { label:"Shuffle",   sub:"Sort & group",     icon:"🔀", color:"#8b5cf6" },
    { label:"Reduce",    sub:"Reduce function",  icon:"📉", color:"#ec4899" },
    { label:"Output",    sub:"HDFS write",       icon:"📤", color:"#10b981" },
  ],
  "hive":    [
    { label:"Parse SQL", sub:"Lexer/Parser",     icon:"🔡", color:"#06b6d4" },
    { label:"Analyze",   sub:"Semantic check",   icon:"🔍", color:"#6366f1" },
    { label:"Optimize",  sub:"Query rewrite",    icon:"⚡", color:"#8b5cf6" },
    { label:"Execute",   sub:"Tez DAG",          icon:"▶️", color:"#f59e0b" },
    { label:"Fetch",     sub:"Result set",       icon:"📋", color:"#10b981" },
  ],
  "kafka":   [
    { label:"Producer",  sub:"Publish events",   icon:"📡", color:"#06b6d4" },
    { label:"Broker",    sub:"Store & route",    icon:"🔀", color:"#6366f1" },
    { label:"Partition", sub:"Ordered log",      icon:"📂", color:"#8b5cf6" },
    { label:"Consumer",  sub:"Subscribe topics", icon:"📥", color:"#10b981" },
  ],
  "default": [
    { label:"Input",     sub:"Data source",      icon:"📥", color:"#06b6d4" },
    { label:"Process",   sub:"Business logic",   icon:"⚙️", color:"#6366f1" },
    { label:"Transform", sub:"Map & filter",     icon:"🔄", color:"#8b5cf6" },
    { label:"Output",    sub:"Sink / result",    icon:"📤", color:"#10b981" },
  ],
};

/* ═══════════════════════════════════════════════════════════════════
   4.  MODE AUTO-DETECT
   ═══════════════════════════════════════════════════════════════════ */
function detectMode(courseId = "", topicId = "") {
  const t = (courseId + " " + topicId).toLowerCase();
  if (/spark|hadoop|hive|kafka|pipeline|etl|stream/.test(t)) return "pipeline";
  if (/spring|kubernetes|docker|microservice|api|k8s/.test(t))  return "arch";
  return "execute";
}

/* ═══════════════════════════════════════════════════════════════════
   5.  SUB-VIEWS
   ═══════════════════════════════════════════════════════════════════ */

/* ── 5a. EXECUTE (NeetBot) ─────────────────────────────────────────── */
function ArrayBox({ value, state }) {
  const s = {
    active: { background:"linear-gradient(135deg,#6366f1,#8b5cf6)", border:"1.5px solid rgba(139,92,246,.9)", boxShadow:"0 0 22px rgba(139,92,246,.55), 0 0 44px rgba(99,102,241,.25)", color:"#fff", transform:"scale(1.18) translateY(-6px)" },
    done:   { background:"rgba(99,102,241,.18)",  border:"1px solid rgba(99,102,241,.35)", color:"rgba(99,102,241,.9)",  transform:"scale(1)" },
    idle:   { background:"rgba(255,255,255,.04)", border:"1px solid rgba(255,255,255,.09)",color:"rgba(255,255,255,.3)", transform:"scale(1)" },
  };
  return (
    <div style={{ transition:"all .45s cubic-bezier(.34,1.56,.64,1)", ...s[state], width:44, height:44, borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"monospace", fontWeight:700, fontSize:14 }}>
      {value}
    </div>
  );
}

function ExecuteView({ frame }) {
  if (!frame) return null;
  const { arrayData, mapData, setData, resultSize, opText } = frame;
  return (
    <div style={{ padding:"20px 20px 4px", display:"flex", flexDirection:"column", gap:20 }}>
      {/* Array */}
      {arrayData && (
        <div>
          <Label>{arrayData.label}</Label>
          <div style={{ display:"flex", gap:10, flexWrap:"wrap", alignItems:"flex-end", marginTop:10 }}>
            {arrayData.items.map((v, i) => (
              <div key={i} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:6 }}>
                <ArrayBox value={v} state={i === arrayData.activeIdx ? "active" : i < arrayData.activeIdx ? "done" : "idle"} />
                <span style={{ fontSize:10, color:"rgba(255,255,255,.22)" }}>{i}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Map */}
      {mapData && (
        <div>
          <Label>{mapData.label}</Label>
          <div style={{ display:"flex", flexDirection:"column", gap:6, marginTop:10 }}>
            {mapData.entries.length === 0
              ? <EmptyBox />
              : mapData.entries.map((e, i) => (
                  <div key={i} style={{ display:"flex", alignItems:"center", gap:10, padding:"9px 14px", borderRadius:12, background: i === mapData.entries.length-1 ? "rgba(6,182,212,.1)" : "rgba(255,255,255,.03)", border: i === mapData.entries.length-1 ? "1px solid rgba(6,182,212,.35)" : "1px solid rgba(255,255,255,.06)", boxShadow: i === mapData.entries.length-1 ? "0 0 14px rgba(6,182,212,.12)" : "none", transition:"all .5s" }}>
                    <span style={{ fontFamily:"monospace", fontWeight:700, fontSize:13, color:"#22d3ee" }}>{e.key}</span>
                    <span style={{ color:"rgba(255,255,255,.2)", fontSize:12 }}>→</span>
                    <span style={{ fontFamily:"monospace", fontWeight:700, fontSize:13, color:"#fff" }}>{e.val}</span>
                  </div>
                ))
            }
          </div>
        </div>
      )}
      {/* Set */}
      {setData && (
        <div>
          <Label>{setData.label}</Label>
          <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginTop:10 }}>
            {setData.entries.length === 0
              ? <EmptyBox />
              : setData.entries.map((v, i) => (
                  <div key={i} style={{ padding:"8px 16px", borderRadius:12, fontFamily:"monospace", fontWeight:700, fontSize:13, background: i===setData.entries.length-1?"rgba(168,85,247,.18)":"rgba(168,85,247,.07)", border: i===setData.entries.length-1?"1px solid rgba(168,85,247,.5)":"1px solid rgba(168,85,247,.2)", color:"#c084fc", boxShadow: i===setData.entries.length-1?"0 0 16px rgba(168,85,247,.25)":"none", transform:i===setData.entries.length-1?"scale(1.06)":"scale(1)", transition:"all .4s" }}>
                    {v}
                  </div>
                ))
            }
          </div>
        </div>
      )}
      {/* Result array */}
      {resultSize && (
        <div>
          <Label>RESULT ARRAY</Label>
          <div style={{ display:"flex", gap:10, marginTop:10 }}>
            {Array.from({ length: resultSize }).map((_, i) => (
              <div key={i} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:6 }}>
                <div style={{ width:44, height:44, borderRadius:12, background:"rgba(255,255,255,.04)", border:"1px solid rgba(255,255,255,.09)", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"monospace", fontWeight:700, fontSize:13, color:"rgba(255,255,255,.3)" }}>0</div>
                <span style={{ fontSize:10, color:"rgba(255,255,255,.22)" }}>{i}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Fallback */}
      {!arrayData && !mapData && !setData && !resultSize && (
        <div style={{ display:"flex", alignItems:"center", gap:12, padding:"16px 18px", borderRadius:14, background:"rgba(99,102,241,.06)", border:"1px solid rgba(99,102,241,.15)" }}>
          <Sparkles size={15} style={{ color:"#818cf8" }} />
          <span style={{ fontSize:13, color:"rgba(255,255,255,.5)" }}>{frame.step?.title}</span>
        </div>
      )}
      {/* Description */}
      <div style={{ borderTop:"1px solid rgba(255,255,255,.06)", paddingTop:14 }}>
        <p style={{ fontSize:13, lineHeight:1.6, color:"rgba(255,255,255,.65)" }}>{opText}</p>
      </div>
    </div>
  );
}

/* ── 5b. ARCHITECTURE (SVG node graph) ────────────────────────────── */
function ArchView({ courseId, stepIdx }) {
  const key  = Object.keys(ARCH_GRAPHS).find(k => courseId?.toLowerCase().includes(k)) || null;
  const graph = key ? ARCH_GRAPHS[key] : null;

  if (!graph) return (
    <div style={{ padding:24, textAlign:"center", color:"rgba(255,255,255,.3)", fontSize:13 }}>
      Architecture diagram coming soon for this topic.
    </div>
  );

  const { nodes, edges } = graph;
  const activeNodeIdx = Math.min(stepIdx, nodes.length - 1);

  /* compute edge path between node centres */
  const nodeMap = Object.fromEntries(nodes.map(n => [n.id, n]));
  const getCenter = n => ({ x: n.x + (n.w || 100) / 2, y: n.y + 38 });

  return (
    <div style={{ padding:"20px 16px 10px", overflowX:"auto" }}>
      <svg viewBox="0 0 840 210" style={{ width:"100%", minWidth:580, overflow:"visible" }}>
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3.5" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          {/* animated dash */}
          <style>{`
            .arch-edge { stroke-dasharray:6 4; animation:dash 2s linear infinite; }
            @keyframes dash { to { stroke-dashoffset:-20; } }
            .arch-active { animation: nodePulse 1.5s ease-in-out infinite; }
            @keyframes nodePulse { 0%,100%{opacity:1} 50%{opacity:.7} }
          `}</style>
        </defs>

        {/* edges */}
        {edges.map((e, i) => {
          const a = getCenter(nodeMap[e.from] || nodes[0]);
          const b = getCenter(nodeMap[e.to]   || nodes[1]);
          const mx = (a.x + b.x) / 2;
          return (
            <g key={i}>
              <path
                className="arch-edge"
                d={`M${a.x},${a.y} C${mx},${a.y} ${mx},${b.y} ${b.x},${b.y}`}
                fill="none" stroke="rgba(99,102,241,.4)" strokeWidth="1.5"
              />
              <text x={mx} y={Math.min(a.y, b.y) - 6} textAnchor="middle" fontSize="9" fill="rgba(255,255,255,.28)">
                {e.label}
              </text>
            </g>
          );
        })}

        {/* nodes */}
        {nodes.map((n, i) => {
          const isActive = i === activeNodeIdx;
          const isDone   = i < activeNodeIdx;
          const col      = n.color || "#6366f1";
          const bw       = n.w || 100;
          return (
            <g key={n.id} className={isActive ? "arch-active" : ""} style={{ cursor:"default" }}>
              <rect
                x={n.x} y={n.y} width={bw} height={76} rx="14"
                fill={isActive ? `${col}22` : isDone ? `${col}11` : "rgba(255,255,255,.03)"}
                stroke={isActive ? col : isDone ? `${col}55` : "rgba(255,255,255,.08)"}
                strokeWidth={isActive ? 2 : 1}
                filter={isActive ? "url(#glow)" : "none"}
                style={{ transition:"all .4s" }}
              />
              {/* glow ring */}
              {isActive && (
                <rect x={n.x-2} y={n.y-2} width={bw+4} height={80} rx="16"
                  fill="none" stroke={col} strokeWidth=".6" opacity=".35" />
              )}
              <text x={n.x + bw/2} y={n.y + 22} textAnchor="middle" fontSize="18">{n.emoji}</text>
              <text x={n.x + bw/2} y={n.y + 43} textAnchor="middle" fontSize="11"
                fill={isActive ? "#fff" : isDone ? col : "rgba(255,255,255,.5)"}
                fontWeight={isActive ? "700" : "500"}>
                {n.label}
              </text>
              <text x={n.x + bw/2} y={n.y + 60} textAnchor="middle" fontSize="9"
                fill="rgba(255,255,255,.3)">
                {n.sub}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* ── 5c. PIPELINE stages ──────────────────────────────────────────── */
function PipelineView({ courseId, stepIdx, frame }) {
  const key    = Object.keys(PIPELINES).find(k => courseId?.toLowerCase().includes(k)) || "default";
  const stages = PIPELINES[key];

  return (
    <div style={{ padding:"20px 16px 10px", overflowX:"auto" }}>
      {/* horizontal pipeline */}
      <div style={{ display:"flex", alignItems:"center", gap:0, marginBottom:20, minWidth:480 }}>
        {stages.map((s, i) => {
          const isActive = i === Math.min(stepIdx, stages.length - 1);
          const isDone   = i < Math.min(stepIdx, stages.length - 1);
          return (
            <React.Fragment key={i}>
              {/* Stage box */}
              <div style={{ flex:"1 0 80px", display:"flex", flexDirection:"column", alignItems:"center", gap:8, padding:"14px 8px", borderRadius:14, transition:"all .5s",
                background: isActive ? `${s.color}18` : isDone ? `${s.color}0a` : "rgba(255,255,255,.03)",
                border: isActive ? `1.5px solid ${s.color}` : isDone ? `1px solid ${s.color}44` : "1px solid rgba(255,255,255,.08)",
                boxShadow: isActive ? `0 0 18px ${s.color}30` : "none",
              }}>
                <span style={{ fontSize:22 }}>{s.icon}</span>
                <span style={{ fontSize:11, fontWeight:700, color: isActive?"#fff": isDone? s.color:"rgba(255,255,255,.4)" }}>{s.label}</span>
                <span style={{ fontSize:9, color:"rgba(255,255,255,.28)", textAlign:"center" }}>{s.sub}</span>
              </div>
              {/* Arrow connector */}
              {i < stages.length - 1 && (
                <div style={{ display:"flex", alignItems:"center", flexShrink:0 }}>
                  <svg width="28" height="18" style={{ overflow:"visible" }}>
                    <defs>
                      <style>{`.pipe-line { stroke-dasharray:4 3; animation:pipeDash 1.2s linear infinite; } @keyframes pipeDash{ to{stroke-dashoffset:-14;} }`}</style>
                    </defs>
                    <line className="pipe-line" x1="2" y1="9" x2="26" y2="9"
                      stroke={isDone ? stages[i].color : "rgba(255,255,255,.15)"} strokeWidth="1.5"/>
                    <polygon points="24,5 28,9 24,13" fill={isDone ? stages[i].color : "rgba(255,255,255,.15)"} />
                  </svg>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
      {/* description */}
      <div style={{ borderTop:"1px solid rgba(255,255,255,.06)", paddingTop:14 }}>
        <p style={{ fontSize:13, lineHeight:1.6, color:"rgba(255,255,255,.65)" }}>{frame?.opText}</p>
      </div>
    </div>
  );
}

/* ── 5d. CONCEPT FLOW (generic fallback) ──────────────────────────── */
function ConceptFlowView({ steps, stepIdx }) {
  return (
    <div style={{ padding:"16px 18px", display:"flex", flexDirection:"column", gap:10 }}>
      {steps.map((s, i) => {
        const isActive = i === stepIdx;
        const isDone   = i < stepIdx;
        return (
          <div key={i} style={{ display:"flex", gap:12, alignItems:"flex-start", padding:"12px 14px", borderRadius:14, transition:"all .4s",
            background: isActive?"rgba(99,102,241,.1)":isDone?"rgba(99,102,241,.04)":"rgba(255,255,255,.02)",
            border: isActive?"1px solid rgba(99,102,241,.4)":isDone?"1px solid rgba(99,102,241,.15)":"1px solid rgba(255,255,255,.06)",
            boxShadow: isActive?"0 0 18px rgba(99,102,241,.12)":"none",
          }}>
            <span style={{ width:26, height:26, borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:700, flexShrink:0,
              background: isActive?"linear-gradient(135deg,#6366f1,#8b5cf6)":isDone?"rgba(99,102,241,.2)":"rgba(255,255,255,.05)",
              color: isActive?"#fff":isDone?"#818cf8":"rgba(255,255,255,.3)",
            }}>{i+1}</span>
            <div style={{ flex:1 }}>
              <p style={{ fontSize:12, fontWeight:700, color: isActive?"#fff":isDone?"rgba(255,255,255,.7)":"rgba(255,255,255,.35)", marginBottom:2 }}>{s.title}</p>
              {isActive && <p style={{ fontSize:11, color:"rgba(255,255,255,.5)", lineHeight:1.5 }}>{(s.explanation||"").split(".")[0]}.</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ── tiny helpers ─────────────────────────────────────────────────── */
const Label = ({ children }) => (
  <p style={{ fontSize:10, fontWeight:700, letterSpacing:"0.13em", color:"rgba(255,255,255,.28)", textTransform:"uppercase" }}>{children}</p>
);
const EmptyBox = () => (
  <div style={{ padding:"10px 16px", borderRadius:12, border:"1px solid rgba(255,255,255,.07)", background:"rgba(255,255,255,.02)", textAlign:"center" }}>
    <span style={{ fontSize:11, color:"rgba(255,255,255,.2)", fontStyle:"italic" }}>Empty</span>
  </div>
);

/* ═══════════════════════════════════════════════════════════════════
   6.  MAIN COMPONENT
   ═══════════════════════════════════════════════════════════════════ */
const MODES = [
  { id:"execute",  label:"Execution",    Icon:Activity  },
  { id:"arch",     label:"Architecture", Icon:Network   },
  { id:"pipeline", label:"Pipeline",     Icon:Layers    },
  { id:"flow",     label:"Concept Flow", Icon:GitBranch },
];

export default function UniversalVisualizer({ steps = [], topicTitle = "Visualize", courseId = "", topicId = "" }) {
  const [mode,    setMode]   = useState(() => detectMode(courseId, topicId));
  const [idx,     setIdx]    = useState(0);
  const [playing, setPlay]   = useState(false);
  const [speed,   setSpeed]  = useState(1);
  const [q,       setQ]      = useState("");
  const [chat,    setChat]   = useState([]);
  const timerRef             = useRef(null);
  const chatRef              = useRef(null);

  const frames = buildFrames(steps);
  const frame  = frames[idx] || {};
  const total  = steps.length;

  useEffect(() => {
    clearInterval(timerRef.current);
    if (playing) {
      timerRef.current = setInterval(() => {
        setIdx(i => { if (i >= total-1) { setPlay(false); return i; } return i+1; });
      }, Math.round(1600 / speed));
    }
    return () => clearInterval(timerRef.current);
  }, [playing, speed, total]);

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [chat]);

  const goTo = n => setIdx(Math.max(0, Math.min(total-1, n)));
  const send = () => {
    if (!q.trim()) return;
    setChat(c => [...c, { q, a: autoAnswer(q, frame.step) }]);
    setQ("");
  };

  if (!steps.length) return null;

  return (
    <div style={{
      display:"flex", flexDirection:"column", borderRadius:18, overflow:"hidden",
      background:"linear-gradient(160deg,#0c0c1e 0%,#080814 50%,#0a0a1a 100%)",
      border:"1px solid rgba(99,102,241,.2)",
      boxShadow:"0 0 50px rgba(99,102,241,.06), inset 0 0 50px rgba(0,0,0,.4)",
    }}>
      {/* ── Header ─────────────────────────────────────────────── */}
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"12px 18px", background:"rgba(99,102,241,.07)", borderBottom:"1px solid rgba(99,102,241,.12)" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:30, height:30, borderRadius:10, background:"linear-gradient(135deg,#6366f1,#8b5cf6)", boxShadow:"0 0 12px rgba(99,102,241,.5)", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <Cpu size={14} color="#fff" />
          </div>
          <div>
            <p style={{ fontSize:12, fontWeight:700, color:"#fff", lineHeight:1.2 }}>{topicTitle}</p>
            <p style={{ fontSize:10, color:"rgba(255,255,255,.3)" }}>Step {idx+1} / {total}</p>
          </div>
        </div>

        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          {/* speed */}
          <div style={{ display:"flex", gap:2 }}>
            {[0.5,1,2].map(s => (
              <button key={s} onClick={() => setSpeed(s)} style={{ padding:"3px 8px", borderRadius:6, cursor:"pointer", fontSize:11, fontWeight:700, transition:"all .2s", background:speed===s?"rgba(99,102,241,.3)":"transparent", border:speed===s?"1px solid rgba(99,102,241,.5)":"1px solid transparent", color:speed===s?"#a5b4fc":"rgba(255,255,255,.3)" }}>{s}x</button>
            ))}
          </div>
          {/* playback */}
          <div style={{ display:"flex", alignItems:"center", gap:3 }}>
            {[{ icon:SkipBack, action:()=>goTo(0) }, { icon:ChevronLeft, action:()=>goTo(idx-1) }].map(({ icon:Icon, action },i) => (
              <button key={i} onClick={action} style={{ width:28, height:28, borderRadius:8, border:"none", background:"transparent", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:"rgba(255,255,255,.4)" }}><Icon size={13}/></button>
            ))}
            <button onClick={() => setPlay(p => !p)} style={{ width:34, height:34, borderRadius:12, border:"none", cursor:"pointer", background:"linear-gradient(135deg,#6366f1,#8b5cf6)", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:playing?"0 0 18px rgba(139,92,246,.6)":"0 0 10px rgba(99,102,241,.35)" }}>
              {playing ? <Pause size={13} color="#fff"/> : <Play size={13} color="#fff" style={{ marginLeft:2 }}/>}
            </button>
            {[{ icon:ChevronRight, action:()=>goTo(idx+1) }, { icon:SkipForward, action:()=>goTo(total-1) }].map(({ icon:Icon, action },i) => (
              <button key={i} onClick={action} style={{ width:28, height:28, borderRadius:8, border:"none", background:"transparent", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:"rgba(255,255,255,.4)" }}><Icon size={13}/></button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Progress bar ───────────────────────────────────────── */}
      <div style={{ height:2, background:"rgba(255,255,255,.05)" }}>
        <div style={{ height:"100%", width:`${((idx+1)/total)*100}%`, background:"linear-gradient(90deg,#6366f1,#8b5cf6)", transition:"width .4s ease", boxShadow:"0 0 8px rgba(139,92,246,.7)" }} />
      </div>

      {/* ── Mode tabs ──────────────────────────────────────────── */}
      <div style={{ display:"flex", gap:2, padding:"10px 16px 0" }}>
        {MODES.map(({ id, label, Icon }) => (
          <button key={id} onClick={() => setMode(id)} style={{ display:"flex", alignItems:"center", gap:5, padding:"6px 12px", borderRadius:10, border:"none", cursor:"pointer", fontSize:11, fontWeight:600, transition:"all .2s", background:mode===id?"rgba(99,102,241,.2)":"transparent", color:mode===id?"#a5b4fc":"rgba(255,255,255,.3)", borderBottom:mode===id?"1px solid rgba(99,102,241,.5)":"1px solid transparent" }}>
            <Icon size={11}/>{label}
          </button>
        ))}
      </div>

      {/* ── Visualization canvas ───────────────────────────────── */}
      <div style={{ minHeight:220, overflow:"auto" }}>
        {mode === "execute"  && <ExecuteView  frame={frame} />}
        {mode === "arch"     && <ArchView     courseId={courseId} stepIdx={idx} />}
        {mode === "pipeline" && <PipelineView courseId={courseId} stepIdx={idx} frame={frame} />}
        {mode === "flow"     && <ConceptFlowView steps={steps} stepIdx={idx} />}
      </div>

      {/* ── Chat history ───────────────────────────────────────── */}
      {chat.length > 0 && (
        <div ref={chatRef} style={{ margin:"0 16px 6px", maxHeight:120, overflowY:"auto", display:"flex", flexDirection:"column", gap:6, borderTop:"1px solid rgba(255,255,255,.06)", paddingTop:10 }}>
          {chat.slice(-3).map((item,i) => (
            <div key={i} style={{ padding:"8px 12px", borderRadius:12, background:"rgba(255,255,255,.03)", border:"1px solid rgba(255,255,255,.06)", fontSize:11 }}>
              <p style={{ color:"#a5b4fc", fontWeight:600, marginBottom:2 }}>Q: {item.q}</p>
              <p style={{ color:"rgba(255,255,255,.5)" }}>{item.a}</p>
            </div>
          ))}
        </div>
      )}

      {/* ── Ask input ──────────────────────────────────────────── */}
      <div style={{ padding:"8px 16px 14px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:8, padding:"10px 14px", borderRadius:14, background:"rgba(255,255,255,.03)", border:"1px solid rgba(255,255,255,.09)" }}>
          <Bot size={14} style={{ color:"rgba(255,255,255,.3)", flexShrink:0 }} />
          <input
            type="text" value={q}
            onChange={e => setQ(e.target.value)}
            onKeyDown={e => e.key==="Enter" && send()}
            placeholder="Ask anything..."
            style={{ flex:1, background:"transparent", border:"none", outline:"none", fontSize:12, color:"rgba(255,255,255,.7)" }}
          />
          <button onClick={send} style={{ width:30, height:30, borderRadius:10, border:"none", cursor:"pointer", background:"rgba(99,102,241,.2)", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <Send size={12} style={{ color:"#818cf8" }} />
          </button>
        </div>
        {/* provider row – cosmetic */}
        <div style={{ display:"flex", gap:6, marginTop:8, paddingLeft:2 }}>
          {["ChatGPT","Gemini","Claude","DeepSeek"].map(n => (
            <span key={n} style={{ fontSize:9, fontWeight:600, padding:"2px 7px", borderRadius:6, background:"rgba(255,255,255,.04)", border:"1px solid rgba(255,255,255,.07)", color:"rgba(255,255,255,.28)" }}>{n}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
