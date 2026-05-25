import React, { useState, useEffect, useRef } from "react";
import {
  Play, Pause, SkipBack, SkipForward,
  ChevronLeft, ChevronRight, Send, Cpu, Sparkles
} from "lucide-react";

/* ─── Parse each step into visualization frames ──────────────────────── */
function buildFrames(steps = []) {
  /* Accumulate map/set entries across steps so the panel grows over time */
  const accumulated = { mapEntries: [], setEntries: [] };

  return steps.map((step, idx) => {
    const code = step.code || "";
    const explanation = step.explanation || "";
    const combined = code + " " + explanation;

    /* ── Array / NUMS ─────────────────────────────────────────────── */
    let arrayData = null;
    const arrLiteral = code.match(/\{([^{};\n]+)\}/);
    if (arrLiteral) {
      const items = arrLiteral[1].split(",").map(s => s.trim()).filter(s => s && s.length <= 6);
      if (items.length >= 2 && items.length <= 10) {
        arrayData = {
          label: /nums|arr|array/i.test(code) ? "NUMS" : "ARRAY",
          items,
          activeIdx: idx < items.length ? idx : items.length - 1,
        };
      }
    }

    /* ── HashMap ──────────────────────────────────────────────────── */
    const putMatches = [...code.matchAll(/\.put\(([^,)]+),\s*([^)]+)\)/g)];
    putMatches.forEach(m =>
      accumulated.mapEntries.push({ key: m[1].trim(), val: m[2].trim() })
    );
    const hasMap = /HashMap|Map<|map\.put|\.containsKey/.test(combined);

    /* ── HashSet ─────────────────────────────────────────────────── */
    const addMatches = [...code.matchAll(/\.add\(([^)]+)\)/g)];
    addMatches.forEach(m => accumulated.setEntries.push(m[1].trim()));
    const hasSet = /HashSet|Set<|hs\.add|set\.add/.test(combined);

    /* ── Result array ────────────────────────────────────────────── */
    let resultSize = null;
    const resMatch = code.match(/new\s+int\[(\d+)\]/);
    if (resMatch) resultSize = Math.min(parseInt(resMatch[1]), 6);

    /* ── Operation text ─────────────────────────────────────────── */
    const opText = (explanation.split(". ")[0] || step.title || "") + ".";

    return {
      arrayData,
      mapData: hasMap ? { label: "MAP (value → index)", entries: [...accumulated.mapEntries] } : null,
      setData: hasSet ? { label: "HASHSET (HS)", entries: [...accumulated.setEntries] } : null,
      resultSize,
      opText,
      step,
    };
  });
}

/* ─── Tiny AI-mock answers ───────────────────────────────────────────── */
function autoAnswer(q, step) {
  const lc = q.toLowerCase();
  if (!q.trim()) return null;
  if (/time|complex/.test(lc))  return "Time complexity: O(n) — single pass through the data.";
  if (/space/.test(lc))         return "Space complexity: O(n) — we store up to n entries in the map/set.";
  if (/why/.test(lc))           return step?.explanation || "This step sets up the core data structure for efficient lookup.";
  if (/what/.test(lc))          return `"${step?.title}": ${(step?.explanation || "").split(".")[0]}.`;
  if (/how/.test(lc))           return "We iterate through each element and use O(1) hash-based lookup to avoid nested loops.";
  return `${(step?.explanation || "This step processes the current element.").split(".")[0]}.`;
}

/* ─── Glowing array box ─────────────────────────────────────────────── */
function ArrayBox({ value, index, state }) {
  /* state: "active" | "done" | "idle" */
  const styles = {
    active: {
      background: "linear-gradient(135deg,#6366f1 0%,#8b5cf6 100%)",
      border: "1.5px solid rgba(139,92,246,0.9)",
      boxShadow: "0 0 22px rgba(139,92,246,0.55), 0 0 44px rgba(99,102,241,0.25)",
      color: "#fff",
      transform: "scale(1.18) translateY(-6px)",
    },
    done: {
      background: "rgba(99,102,241,0.18)",
      border: "1px solid rgba(99,102,241,0.35)",
      boxShadow: "none",
      color: "rgba(99,102,241,0.9)",
      transform: "scale(1)",
    },
    idle: {
      background: "rgba(255,255,255,0.04)",
      border: "1px solid rgba(255,255,255,0.09)",
      boxShadow: "none",
      color: "rgba(255,255,255,0.35)",
      transform: "scale(1)",
    },
  };
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center font-mono font-bold text-sm"
        style={{ transition: "all 0.45s cubic-bezier(.34,1.56,.64,1)", ...styles[state] }}
      >
        {value}
      </div>
      <span className="text-[10px]" style={{ color: "rgba(255,255,255,0.22)" }}>{index}</span>
    </div>
  );
}

/* ─── Map row ────────────────────────────────────────────────────────── */
function MapRow({ entry, isLatest }) {
  return (
    <div
      className="flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-500"
      style={{
        background: isLatest ? "rgba(6,182,212,0.1)" : "rgba(255,255,255,0.03)",
        border: isLatest ? "1px solid rgba(6,182,212,0.35)" : "1px solid rgba(255,255,255,0.06)",
        boxShadow: isLatest ? "0 0 14px rgba(6,182,212,0.12)" : "none",
      }}
    >
      <span className="font-mono text-sm font-semibold" style={{ color: "#22d3ee" }}>{entry.key}</span>
      <span className="text-slate-500 text-xs">→</span>
      <span className="font-mono text-sm font-semibold text-white">{entry.val}</span>
    </div>
  );
}

/* ─── Set bubble ─────────────────────────────────────────────────────── */
function SetBubble({ value, isLatest }) {
  return (
    <div
      className="px-4 py-2 rounded-xl font-mono text-sm font-semibold transition-all duration-500"
      style={{
        background: isLatest ? "rgba(168,85,247,0.18)" : "rgba(168,85,247,0.07)",
        border: isLatest ? "1px solid rgba(168,85,247,0.5)" : "1px solid rgba(168,85,247,0.2)",
        color: "#c084fc",
        boxShadow: isLatest ? "0 0 16px rgba(168,85,247,0.25)" : "none",
        transform: isLatest ? "scale(1.06)" : "scale(1)",
      }}
    >
      {value}
    </div>
  );
}

/* ─── Result box ─────────────────────────────────────────────────────── */
function ResultBox({ index }) {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center font-mono font-bold text-sm"
        style={{
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.09)",
          color: "rgba(255,255,255,0.3)",
        }}
      >
        0
      </div>
      <span className="text-[10px]" style={{ color: "rgba(255,255,255,0.22)" }}>{index}</span>
    </div>
  );
}

/* ─── Main CodeVisualizer ────────────────────────────────────────────── */
export default function CodeVisualizer({ steps = [], topicTitle = "Visualize" }) {
  const [idx, setIdx]       = useState(0);
  const [playing, setPlay]  = useState(false);
  const [speed, setSpeed]   = useState(1);
  const [question, setQ]    = useState("");
  const [chat, setChat]     = useState([]);
  const timerRef            = useRef(null);
  const chatRef             = useRef(null);

  const frames = buildFrames(steps);
  const frame  = frames[idx] || {};
  const total  = steps.length;

  /* auto-play */
  useEffect(() => {
    clearInterval(timerRef.current);
    if (playing) {
      timerRef.current = setInterval(() => {
        setIdx(i => {
          if (i >= total - 1) { setPlay(false); return i; }
          return i + 1;
        });
      }, Math.round(1600 / speed));
    }
    return () => clearInterval(timerRef.current);
  }, [playing, speed, total]);

  /* scroll chat to bottom */
  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [chat]);

  const goTo = n => setIdx(Math.max(0, Math.min(total - 1, n)));

  const send = () => {
    if (!question.trim()) return;
    const ans = autoAnswer(question, frame.step);
    setChat(c => [...c, { q: question, a: ans }]);
    setQ("");
  };

  /* ── no steps guard ─────────────────────────────────────────────── */
  if (!steps.length) return null;

  return (
    <div
      className="flex flex-col rounded-2xl overflow-hidden"
      style={{
        background: "linear-gradient(160deg,#0c0c1e 0%,#080814 50%,#0a0a1a 100%)",
        border: "1px solid rgba(99,102,241,0.18)",
        boxShadow: "0 0 40px rgba(99,102,241,0.06), inset 0 0 40px rgba(0,0,0,0.3)",
      }}
    >
      {/* ── Header ───────────────────────────────────────────────────── */}
      <div
        className="flex items-center justify-between px-5 py-3.5"
        style={{
          background: "rgba(99,102,241,0.07)",
          borderBottom: "1px solid rgba(99,102,241,0.12)",
        }}
      >
        {/* Title + step counter */}
        <div className="flex items-center gap-2.5">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
              boxShadow: "0 0 12px rgba(99,102,241,0.5)",
            }}
          >
            <Cpu size={13} className="text-white" />
          </div>
          <div>
            <p className="text-xs font-semibold text-white leading-tight">{topicTitle}</p>
            <p className="text-[11px]" style={{ color: "rgba(255,255,255,0.35)" }}>
              Step {idx + 1} / {total}
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">
          {/* Speed buttons */}
          <div className="flex items-center gap-0.5">
            {[0.5, 1, 2].map(s => (
              <button
                key={s}
                onClick={() => setSpeed(s)}
                className="px-2 py-1 rounded text-xs font-semibold transition-all"
                style={{
                  background: speed === s ? "rgba(99,102,241,0.3)" : "transparent",
                  border: speed === s ? "1px solid rgba(99,102,241,0.5)" : "1px solid transparent",
                  color: speed === s ? "#a5b4fc" : "rgba(255,255,255,0.3)",
                }}
              >
                {s}x
              </button>
            ))}
          </div>

          {/* Playback row */}
          <div className="flex items-center gap-1">
            <button onClick={() => goTo(0)}
              className="w-7 h-7 rounded-lg flex items-center justify-center transition-all hover:bg-white/8"
              style={{ color: "rgba(255,255,255,0.4)" }}>
              <SkipBack size={12} />
            </button>
            <button onClick={() => goTo(idx - 1)}
              className="w-7 h-7 rounded-lg flex items-center justify-center transition-all hover:bg-white/8"
              style={{ color: "rgba(255,255,255,0.4)" }}>
              <ChevronLeft size={14} />
            </button>

            <button
              onClick={() => setPlay(p => !p)}
              className="w-9 h-9 rounded-xl flex items-center justify-center transition-all"
              style={{
                background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
                boxShadow: playing
                  ? "0 0 18px rgba(139,92,246,0.6)"
                  : "0 0 10px rgba(99,102,241,0.35)",
              }}
            >
              {playing ? <Pause size={14} className="text-white" /> : <Play size={14} className="text-white ml-0.5" />}
            </button>

            <button onClick={() => goTo(idx + 1)}
              className="w-7 h-7 rounded-lg flex items-center justify-center transition-all hover:bg-white/8"
              style={{ color: "rgba(255,255,255,0.4)" }}>
              <ChevronRight size={14} />
            </button>
            <button onClick={() => goTo(total - 1)}
              className="w-7 h-7 rounded-lg flex items-center justify-center transition-all hover:bg-white/8"
              style={{ color: "rgba(255,255,255,0.4)" }}>
              <SkipForward size={12} />
            </button>
          </div>
        </div>
      </div>

      {/* ── Progress bar ─────────────────────────────────────────────── */}
      <div style={{ height: "2px", background: "rgba(255,255,255,0.05)" }}>
        <div
          style={{
            height: "100%",
            width: `${((idx + 1) / total) * 100}%`,
            background: "linear-gradient(90deg,#6366f1,#8b5cf6)",
            transition: "width 0.4s ease",
            boxShadow: "0 0 8px rgba(139,92,246,0.7)",
          }}
        />
      </div>

      {/* ── Visualization canvas ─────────────────────────────────────── */}
      <div className="px-5 pt-5 pb-4 space-y-5" style={{ minHeight: "220px" }}>

        {/* NUMS / ARRAY */}
        {frame.arrayData && (
          <div className="space-y-3">
            <p
              className="text-[11px] font-bold tracking-widest uppercase"
              style={{ color: "rgba(255,255,255,0.3)", letterSpacing: "0.12em" }}
            >
              {frame.arrayData.label}
            </p>
            <div className="flex items-end gap-2 flex-wrap">
              {frame.arrayData.items.map((item, i) => (
                <ArrayBox
                  key={i}
                  value={item}
                  index={i}
                  state={
                    i === frame.arrayData.activeIdx ? "active"
                    : i < frame.arrayData.activeIdx ? "done"
                    : "idle"
                  }
                />
              ))}
            </div>
          </div>
        )}

        {/* MAP (value → index) */}
        {frame.mapData && (
          <div className="space-y-2.5">
            <p
              className="text-[11px] font-bold tracking-widest uppercase"
              style={{ color: "rgba(255,255,255,0.3)", letterSpacing: "0.12em" }}
            >
              {frame.mapData.label}
            </p>
            {frame.mapData.entries.length === 0 ? (
              <div
                className="flex items-center justify-center px-4 py-3 rounded-xl"
                style={{ border: "1px solid rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.02)" }}
              >
                <span className="text-xs italic" style={{ color: "rgba(255,255,255,0.2)" }}>Empty</span>
              </div>
            ) : (
              <div className="flex flex-col gap-1.5">
                {frame.mapData.entries.map((e, i) => (
                  <MapRow key={i} entry={e} isLatest={i === frame.mapData.entries.length - 1} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* HASHSET */}
        {frame.setData && (
          <div className="space-y-2.5">
            <p
              className="text-[11px] font-bold tracking-widest uppercase"
              style={{ color: "rgba(255,255,255,0.3)", letterSpacing: "0.12em" }}
            >
              {frame.setData.label}
            </p>
            {frame.setData.entries.length === 0 ? (
              <div
                className="flex items-center justify-center px-4 py-3 rounded-xl"
                style={{ border: "1px solid rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.02)" }}
              >
                <span className="text-xs italic" style={{ color: "rgba(255,255,255,0.2)" }}>Empty</span>
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {frame.setData.entries.map((v, i) => (
                  <SetBubble key={i} value={v} isLatest={i === frame.setData.entries.length - 1} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* RESULT ARRAY */}
        {frame.resultSize && (
          <div className="space-y-2.5">
            <p
              className="text-[11px] font-bold tracking-widest uppercase"
              style={{ color: "rgba(255,255,255,0.3)", letterSpacing: "0.12em" }}
            >
              RESULT ARRAY
            </p>
            <div className="flex items-end gap-2">
              {Array.from({ length: frame.resultSize }).map((_, i) => (
                <ResultBox key={i} index={i} />
              ))}
            </div>
          </div>
        )}

        {/* Fallback: concept flow when no data structures detected */}
        {!frame.arrayData && !frame.mapData && !frame.setData && !frame.resultSize && (
          <div
            className="flex items-center gap-3 px-4 py-4 rounded-xl"
            style={{
              background: "rgba(99,102,241,0.06)",
              border: "1px solid rgba(99,102,241,0.15)",
            }}
          >
            <Sparkles size={16} style={{ color: "#818cf8" }} className="shrink-0" />
            <p className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
              {frame.step?.title}
            </p>
          </div>
        )}

        {/* Step description */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "14px" }}>
          <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.65)" }}>
            {frame.opText}
          </p>
        </div>
      </div>

      {/* ── Chat answers ─────────────────────────────────────────────── */}
      {chat.length > 0 && (
        <div
          ref={chatRef}
          className="mx-4 mb-2 space-y-2 max-h-32 overflow-y-auto"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.06)",
            paddingTop: "10px",
          }}
        >
          {chat.slice(-3).map((item, i) => (
            <div
              key={i}
              className="px-3 py-2.5 rounded-xl text-xs"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <p style={{ color: "#a5b4fc" }} className="font-medium mb-0.5">Q: {item.q}</p>
              <p style={{ color: "rgba(255,255,255,0.5)" }}>{item.a}</p>
            </div>
          ))}
        </div>
      )}

      {/* ── Ask input ────────────────────────────────────────────────── */}
      <div className="px-4 pb-4">
        <div
          className="flex items-center gap-2 px-4 py-3 rounded-xl"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.09)",
          }}
        >
          <input
            type="text"
            value={question}
            onChange={e => setQ(e.target.value)}
            onKeyDown={e => e.key === "Enter" && send()}
            placeholder="Ask NeetBot anything..."
            className="flex-1 bg-transparent text-sm outline-none"
            style={{ color: "rgba(255,255,255,0.7)", caretColor: "#6366f1" }}
          />
          <button
            onClick={send}
            className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-all"
            style={{
              background: "rgba(99,102,241,0.2)",
              border: "1px solid rgba(99,102,241,0.35)",
              color: "#818cf8",
            }}
          >
            <Send size={13} />
          </button>
        </div>

        {/* AI provider logos row – cosmetic, mirrors NeetBot */}
        <div className="flex items-center gap-2 mt-2.5 px-1">
          {["ChatGPT", "Gemini", "Claude", "DeepSeek"].map(name => (
            <span
              key={name}
              className="text-[10px] font-medium px-2 py-0.5 rounded-md"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
                color: "rgba(255,255,255,0.3)",
              }}
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
