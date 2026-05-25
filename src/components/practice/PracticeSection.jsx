import React, { useState } from "react";
import { CheckCircle, XCircle, Trophy, RefreshCw, ChevronRight, Code2 } from "lucide-react";
import CodeEditor from "../editor/CodeEditor";
import UniversalVisualizer from "../code/UniversalVisualizer";
import RuntimeVisualizer from "../code/RuntimeVisualizer";
import { parseCodeToSteps } from "../code/codeParser";

function MCQQuestion({ q, onAnswer, answered }) {
  const [selected, setSelected] = useState(null);

  const choose = (idx) => {
    if (answered) return;
    setSelected(idx);
    onAnswer(idx === q.answer);
  };

  return (
    <div className="space-y-3">
      <p className="text-white font-medium leading-relaxed">{q.question}</p>
      <div className="space-y-2">
        {q.options.map((opt, idx) => {
          let style = "border-white/8 text-slate-300 hover:border-brand-500/40 hover:bg-brand-500/5";
          if (selected !== null) {
            if (idx === q.answer) style = "border-accent-green/50 bg-accent-green/10 text-accent-green";
            else if (idx === selected && idx !== q.answer)
              style = "border-accent-red/50 bg-accent-red/10 text-accent-red";
            else style = "border-white/5 text-slate-500";
          }
          return (
            <button
              key={idx}
              onClick={() => choose(idx)}
              className={`w-full text-left px-4 py-3 rounded-xl border transition-all flex items-center gap-3 ${style}`}
            >
              <span className="w-6 h-6 rounded-lg border border-current/30 flex items-center justify-center text-xs font-bold shrink-0">
                {String.fromCharCode(65 + idx)}
              </span>
              <span className="text-sm">{opt}</span>
              {selected !== null && idx === q.answer && (
                <CheckCircle size={16} className="ml-auto text-accent-green shrink-0" />
              )}
              {selected !== null && idx === selected && idx !== q.answer && (
                <XCircle size={16} className="ml-auto text-accent-red shrink-0" />
              )}
            </button>
          );
        })}
      </div>
      {selected !== null && (
        <div className={`rounded-xl px-4 py-3 text-sm border ${
          selected === q.answer
            ? "bg-accent-green/8 border-accent-green/20 text-slate-300"
            : "bg-accent-red/8 border-accent-red/20 text-slate-300"
        }`}>
          <span className="font-medium text-white">
            {selected === q.answer ? "✓ Correct! " : "✗ Not quite. "}
          </span>
          {q.explanation}
        </div>
      )}
    </div>
  );
}

/* ── per-question coding card with live runtime panel ──────────── */
function CodingQuestions({ coding, conceptSteps }) {
  const [runtimeMap,  setRuntimeMap]  = useState({});
  const [runningMap,  setRunningMap]  = useState({});

  const handleRunCode = (qId, code, language, isStarting) => {
    if (isStarting) {
      setRunningMap(m => ({ ...m, [qId]: true }));
      setRuntimeMap(m => ({ ...m, [qId]: [] }));
    } else {
      setRuntimeMap(m => ({ ...m, [qId]: parseCodeToSteps(code, language) }));
      setRunningMap(m => ({ ...m, [qId]: false }));
    }
  };

  return (
    <div className="space-y-8">
      {coding.map((q, i) => {
        const steps   = runtimeMap[q.id]   || [];
        const running = runningMap[q.id]   || false;
        return (
          <div key={q.id} className="glass rounded-2xl p-6 border border-white/8 space-y-4">
            <div className="flex items-start gap-3">
              <span className="w-7 h-7 rounded-lg bg-gradient-brand flex items-center justify-center text-white text-xs font-bold shrink-0">{i + 1}</span>
              <p className="text-white font-medium leading-relaxed">{q.question}</p>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-[3fr_2fr] gap-4 items-start">
              <div className="space-y-3">
                <CodeEditor
                  initialCode={q.starterCode}
                  language="java"
                  title="Your Solution"
                  onRunCode={(code, lang, isStarting) => handleRunCode(q.id, code, lang, isStarting)}
                />
                <details className="group">
                  <summary className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-300 cursor-pointer transition-colors list-none">
                    <Code2 size={14} />
                    View Sample Solution
                    <ChevronRight size={14} className="group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-3">
                    <CodeEditor initialCode={q.sampleSolution} language="java" title="Sample Solution" />
                  </div>
                </details>
              </div>

              {/* right panel: runtime after run, universal before */}
              <div style={{ borderRadius:18, overflow:"hidden", background:"linear-gradient(160deg,#0c0c1e,#080814)", border:"1px solid rgba(99,102,241,.2)", minHeight:300, display:"flex", flexDirection:"column" }}>
                <div style={{ padding:"8px 14px", background:"rgba(99,102,241,.07)", borderBottom:"1px solid rgba(99,102,241,.12)", display:"flex", alignItems:"center", gap:8 }}>
                  <div style={{ width:8, height:8, borderRadius:"50%", background: running ? "#f59e0b" : steps.length > 0 ? "#34d399" : "rgba(255,255,255,.2)", transition:"all .3s" }} />
                  <span style={{ fontSize:10, fontWeight:700, color:"rgba(255,255,255,.4)", textTransform:"uppercase", letterSpacing:"0.1em" }}>
                    {running ? "Analyzing…" : steps.length > 0 ? `Runtime — ${steps.length} ops` : "Visualizer"}
                  </span>
                </div>
                <div style={{ flex:1, overflowY:"auto", maxHeight:400 }}>
                  {steps.length > 0 || running
                    ? <RuntimeVisualizer steps={steps} running={running} />
                    : conceptSteps?.length > 0
                      ? <UniversalVisualizer steps={conceptSteps} topicTitle="Algorithm Visualizer" />
                      : <div style={{ padding:24, textAlign:"center", color:"rgba(255,255,255,.25)", fontSize:13 }}>Click Run to visualize your code</div>
                  }
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function PracticeSection({ questions, conceptSteps }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [scores,   setScores]   = useState([]);
  const [mode,     setMode]     = useState("mcq");   // "mcq" | "coding"
  const [done,     setDone]     = useState(false);

  const mcqs   = questions.filter((q) => q.type === "mcq");
  const coding = questions.filter((q) => q.type === "coding");

  const onAnswer = (correct) => {
    setScores((s) => [...s, correct]);
  };

  const next = () => {
    if (currentQ < mcqs.length - 1) {
      setCurrentQ((n) => n + 1);
    } else {
      setDone(true);
    }
  };

  const reset = () => {
    setCurrentQ(0);
    setScores([]);
    setDone(false);
  };

  const score = scores.filter(Boolean).length;

  return (
    <div className="space-y-4">
      {/* ── Mode tabs ──────────────────────────────────── */}
      <div className="flex gap-2">
        {[
          { key: "mcq",    label: `MCQ (${mcqs.length})` },
          { key: "coding", label: `Coding (${coding.length})` },
        ].map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setMode(key)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              mode === key
                ? "bg-gradient-brand text-white shadow-lg shadow-brand-500/30"
                : "glass text-slate-400 border border-white/8 hover:text-white"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* ── MCQ Mode ───────────────────────────────────── */}
      {mode === "mcq" && !done && (
        <div className="glass rounded-2xl p-6 border border-white/8 space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium uppercase tracking-wide">
              Question {currentQ + 1} of {mcqs.length}
            </span>
            <div className="flex items-center gap-1.5">
              {mcqs.map((_, i) => (
                <span
                  key={i}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    i < scores.length
                      ? scores[i] ? "bg-accent-green" : "bg-accent-red"
                      : i === currentQ
                      ? "bg-brand-400"
                      : "bg-white/10"
                  }`}
                />
              ))}
            </div>
          </div>

          <MCQQuestion
            q={mcqs[currentQ]}
            onAnswer={onAnswer}
            answered={scores.length > currentQ}
          />

          {scores.length > currentQ && (
            <button
              onClick={next}
              className="btn-primary w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
            >
              {currentQ < mcqs.length - 1 ? "Next Question" : "See Results"}
              <ChevronRight size={16} />
            </button>
          )}
        </div>
      )}

      {/* ── MCQ Done / Score ───────────────────────────── */}
      {mode === "mcq" && done && (
        <div className="glass rounded-2xl p-8 border border-white/8 text-center space-y-4">
          <Trophy
            size={48}
            className={`mx-auto ${
              score === mcqs.length ? "text-accent-amber" : "text-brand-400"
            }`}
          />
          <div>
            <p className="text-2xl font-bold text-white">
              {score} / {mcqs.length}
            </p>
            <p className="text-slate-400 mt-1">
              {score === mcqs.length
                ? "Perfect score! You've mastered this topic. 🎉"
                : score >= mcqs.length / 2
                ? "Good job! Review the incorrect answers above."
                : "Keep studying — you'll get there!"}
            </p>
          </div>
          <button
            onClick={reset}
            className="btn-outline px-6 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2"
          >
            <RefreshCw size={14} />
            Try Again
          </button>
        </div>
      )}

      {/* ── Coding Mode ────────────────────────────────── */}
      {mode === "coding" && coding.length > 0 && (
        <CodingQuestions coding={coding} conceptSteps={conceptSteps} />
      )}
    </div>
  );
}
