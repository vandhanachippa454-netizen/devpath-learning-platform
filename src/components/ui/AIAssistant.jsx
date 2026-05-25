import React, { useState, useRef, useEffect } from "react";
import { X, Send, Bot, User, Sparkles, Loader2, Trash2 } from "lucide-react";
import useStore from "../../store/useStore";

const SUGGESTIONS = [
  "Explain JVM memory model",
  "What is polymorphism?",
  "Generate a diagram for Kafka",
  "Write a binary search in Java",
  "Difference between JDK, JRE, and JVM",
];

// Simulated AI response (replace with real API call)
async function simulateAI(message) {
  await new Promise((r) => setTimeout(r, 800 + Math.random() * 600));
  const responses = {
    jvm: `The **JVM (Java Virtual Machine)** is the runtime engine that executes Java bytecode.\n\nKey components:\n- **Class Loader** — loads .class files\n- **Heap** — where objects live (managed by GC)\n- **Stack** — method frames and local variables\n- **JIT Compiler** — converts hot bytecode to native code\n\nWant me to generate a 3D diagram of the JVM architecture?`,
    default: `Great question! Here's a clear explanation:\n\nThis concept is fundamental to understanding how Java works at a deeper level. Let me break it down step by step with examples.\n\n*Would you like a code example or a visual diagram?*`,
  };
  const lower = message.toLowerCase();
  if (lower.includes("jvm") || lower.includes("memory")) return responses.jvm;
  return responses.default;
}

export default function AIAssistant() {
  const { aiOpen, toggleAI, aiMessages, addAIMessage, clearAI } = useStore();
  const [input,   setInput]   = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [aiMessages, loading]);

  if (!aiOpen) return null;

  const send = async (text) => {
    const msg = (text || input).trim();
    if (!msg) return;
    setInput("");
    addAIMessage("user", msg);
    setLoading(true);
    try {
      const reply = await simulateAI(msg);
      addAIMessage("assistant", reply);
    } finally {
      setLoading(false);
    }
  };

  const onKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 w-96 max-w-[calc(100vw-2rem)] flex flex-col glass-strong rounded-2xl border border-white/10 shadow-2xl animate-fade-up overflow-hidden">

      {/* ── Header ─────────────────────────────────────────── */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-white/8">
        <div className="w-8 h-8 rounded-xl bg-gradient-brand flex items-center justify-center ai-glow">
          <Bot size={16} className="text-white" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-white">DevPath AI</p>
          <p className="text-xs text-accent-green flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-accent-green rounded-full animate-pulse-slow inline-block" />
            Online
          </p>
        </div>
        <button
          onClick={clearAI}
          className="p-1.5 rounded-lg hover:bg-white/5 transition-colors text-slate-500 hover:text-slate-300"
          title="Clear chat"
        >
          <Trash2 size={14} />
        </button>
        <button
          onClick={toggleAI}
          className="p-1.5 rounded-lg hover:bg-white/5 transition-colors text-slate-500 hover:text-slate-300"
        >
          <X size={16} />
        </button>
      </div>

      {/* ── Messages ───────────────────────────────────────── */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-80 min-h-48">
        {aiMessages.length === 0 && (
          <div className="text-center py-4">
            <Sparkles size={24} className="mx-auto text-brand-400 mb-2 opacity-60" />
            <p className="text-sm text-slate-400">Ask me anything about your course!</p>
          </div>
        )}
        {aiMessages.map((m) => (
          <div
            key={m.id}
            className={`flex gap-2.5 ${m.role === "user" ? "justify-end" : "justify-start"}`}
          >
            {m.role === "assistant" && (
              <div className="w-6 h-6 rounded-full bg-gradient-brand flex items-center justify-center shrink-0 mt-0.5">
                <Bot size={12} className="text-white" />
              </div>
            )}
            <div
              className={`max-w-[85%] px-3 py-2 rounded-xl text-sm leading-relaxed ${
                m.role === "user"
                  ? "bg-brand-600/60 text-white rounded-tr-sm"
                  : "glass text-slate-200 rounded-tl-sm"
              }`}
            >
              {/* Simple markdown: bold */}
              <span
                dangerouslySetInnerHTML={{
                  __html: m.content
                    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>')
                    .replace(/\*(.*?)\*/g, '<em class="text-slate-400">$1</em>')
                    .replace(/\n/g, "<br/>")
                    .replace(/`(.*?)`/g, '<code class="bg-black/30 px-1 rounded text-accent-cyan text-xs">$1</code>')
                }}
              />
            </div>
            {m.role === "user" && (
              <div className="w-6 h-6 rounded-full bg-surface-400 flex items-center justify-center shrink-0 mt-0.5">
                <User size={12} className="text-slate-300" />
              </div>
            )}
          </div>
        ))}
        {loading && (
          <div className="flex gap-2.5">
            <div className="w-6 h-6 rounded-full bg-gradient-brand flex items-center justify-center shrink-0">
              <Bot size={12} className="text-white" />
            </div>
            <div className="glass px-3 py-2 rounded-xl rounded-tl-sm">
              <Loader2 size={14} className="text-brand-400 animate-spin" />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* ── Suggestions ────────────────────────────────────── */}
      {aiMessages.length === 0 && (
        <div className="px-4 pb-2 flex flex-wrap gap-1.5">
          {SUGGESTIONS.slice(0, 3).map((s) => (
            <button
              key={s}
              onClick={() => send(s)}
              className="text-xs px-2.5 py-1 rounded-full glass border border-white/8 text-slate-400 hover:text-white hover:border-brand-500/40 transition-all"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* ── Input ──────────────────────────────────────────── */}
      <div className="px-4 py-3 border-t border-white/8 flex gap-2">
        <textarea
          rows={1}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKey}
          placeholder="Ask anything..."
          className="flex-1 resize-none bg-white/5 border border-white/8 rounded-xl px-3 py-2 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-brand-500/50 focus:bg-white/8 transition-all"
        />
        <button
          onClick={() => send()}
          disabled={!input.trim() || loading}
          className="p-2.5 rounded-xl bg-gradient-brand text-white disabled:opacity-30 hover:shadow-lg hover:shadow-brand-500/40 transition-all shrink-0"
        >
          <Send size={16} />
        </button>
      </div>
    </div>
  );
}
