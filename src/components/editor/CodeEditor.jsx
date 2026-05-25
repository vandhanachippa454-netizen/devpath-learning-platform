import React, { useState, useRef } from "react";
import Editor from "@monaco-editor/react";
import { Play, Square, Copy, Check, RotateCcw, ChevronDown } from "lucide-react";

const LANGUAGES = ["java", "python", "javascript", "sql", "bash"];

const DEFAULT_CODE = {
  java: `public class Main {
    public static void main(String[] args) {
        // JVM Memory Demo
        String message = "Hello from JVM!";
        int[] numbers   = {1, 2, 3, 4, 5};

        System.out.println(message);

        int sum = 0;
        for (int n : numbers) {
            sum += n;
        }
        System.out.println("Sum: " + sum);
    }
}`,
  python: `# Python example
def greet(name: str) -> str:
    return f"Hello, {name}!"

names = ["Alice", "Bob", "Charlie"]
for name in names:
    print(greet(name))`,
  javascript: `// JavaScript example
const greet = (name) => \`Hello, \${name}!\`;

const names = ["Alice", "Bob", "Charlie"];
names.forEach(name => console.log(greet(name)));`,
  sql: `-- SQL example
SELECT
    e.first_name,
    e.last_name,
    d.department_name,
    e.salary
FROM employees e
JOIN departments d ON e.department_id = d.id
WHERE e.salary > 50000
ORDER BY e.salary DESC
LIMIT 10;`,
  bash: `#!/bin/bash
echo "DevPath Platform"
for i in {1..5}; do
    echo "Step $i complete"
done`,
};

// Simulated output (replace with real code execution API)
function simulateRun(code, language) {
  if (language === "java") {
    if (code.includes("Hello from JVM")) {
      return { output: "Hello from JVM!\nSum: 15", error: null, time: "142ms" };
    }
    if (code.includes("GCPractice") || code.includes("GC")) {
      return { output: "Both objects are now GC-eligible", error: null, time: "118ms" };
    }
    return { output: "Program executed successfully.", error: null, time: "95ms" };
  }
  if (language === "python") {
    return { output: "Hello, Alice!\nHello, Bob!\nHello, Charlie!", error: null, time: "23ms" };
  }
  if (language === "javascript") {
    return { output: "Hello, Alice!\nHello, Bob!\nHello, Charlie!", error: null, time: "8ms" };
  }
  if (language === "sql") {
    return {
      output: `┌─────────────┬──────────────┬────────────────┬─────────┐
│ first_name  │ last_name    │ department_name│ salary  │
├─────────────┼──────────────┼────────────────┼─────────┤
│ Sarah       │ Johnson      │ Engineering    │ 125000  │
│ Michael     │ Chen         │ Engineering    │ 118000  │
│ Priya       │ Sharma       │ Data Science   │ 112000  │
└─────────────┴──────────────┴────────────────┴─────────┘
3 rows returned`,
      error: null,
      time: "4ms"
    };
  }
  return { output: "Output: execution simulated", error: null, time: "12ms" };
}

export default function CodeEditor({ initialCode, language: initLang = "java", title = "Code Editor", onRunCode }) {
  const [language,  setLanguage]  = useState(initLang);
  const [code,      setCode]      = useState(initialCode || DEFAULT_CODE[initLang]);
  const [output,    setOutput]    = useState(null);
  const [running,   setRunning]   = useState(false);
  const [copied,    setCopied]    = useState(false);
  const [langOpen,  setLangOpen]  = useState(false);
  const editorRef = useRef(null);

  const run = async () => {
    setRunning(true);
    setOutput(null);
    if (onRunCode) onRunCode(code, language, true);
    await new Promise((r) => setTimeout(r, 600 + Math.random() * 400));
    setOutput(simulateRun(code, language));
    setRunning(false);
    if (onRunCode) onRunCode(code, language, false);
  };

  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const reset = () => setCode(DEFAULT_CODE[language]);

  const switchLanguage = (lang) => {
    setLanguage(lang);
    setCode(initialCode || DEFAULT_CODE[lang]);
    setOutput(null);
    setLangOpen(false);
  };

  return (
    <div className="rounded-2xl overflow-hidden border border-white/8 bg-surface-800">

      {/* ── Editor toolbar ───────────────────────────────── */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-surface-700 border-b border-white/5">
        <div className="flex items-center gap-3">
          {/* Traffic lights */}
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-accent-red/70" />
            <span className="w-3 h-3 rounded-full bg-accent-amber/70" />
            <span className="w-3 h-3 rounded-full bg-accent-green/70" />
          </div>
          <span className="text-sm text-slate-400 font-medium">{title}</span>
        </div>

        <div className="flex items-center gap-2">
          {/* Language selector */}
          <div className="relative">
            <button
              onClick={() => setLangOpen((v) => !v)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg glass text-xs text-slate-300 hover:text-white border border-white/8 transition-colors"
            >
              <span className="capitalize">{language}</span>
              <ChevronDown size={12} />
            </button>
            {langOpen && (
              <div className="absolute right-0 top-9 glass-strong rounded-xl p-1 min-w-24 shadow-xl border border-white/10 z-10">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang}
                    onClick={() => switchLanguage(lang)}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-xs capitalize transition-colors ${
                      lang === language
                        ? "text-brand-400 bg-brand-500/10"
                        : "text-slate-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Copy */}
          <button onClick={copy} className="p-1.5 rounded-lg hover:bg-white/5 text-slate-500 hover:text-white transition-colors">
            {copied ? <Check size={14} className="text-accent-green" /> : <Copy size={14} />}
          </button>

          {/* Reset */}
          <button onClick={reset} className="p-1.5 rounded-lg hover:bg-white/5 text-slate-500 hover:text-white transition-colors">
            <RotateCcw size={14} />
          </button>

          {/* Run / Stop */}
          <button
            onClick={running ? undefined : run}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              running
                ? "bg-accent-red/20 text-accent-red border border-accent-red/30"
                : "bg-accent-green/20 text-accent-green border border-accent-green/30 hover:bg-accent-green/30 hover:shadow-lg hover:shadow-green-500/20"
            }`}
          >
            {running
              ? <><Square size={12} /> Running…</>
              : <><Play size={12} /> Run</>}
          </button>
        </div>
      </div>

      {/* ── Monaco Editor ────────────────────────────────── */}
      <div className="editor-container">
        <Editor
          height="300px"
          language={language}
          value={code}
          onChange={(v) => setCode(v || "")}
          onMount={(editor) => { editorRef.current = editor; }}
          theme="vs-dark"
          options={{
            fontSize: 13,
            fontFamily: "'JetBrains Mono', 'Cascadia Code', 'Fira Code', monospace",
            fontLigatures: true,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            lineNumbers: "on",
            renderLineHighlight: "line",
            cursorBlinking: "smooth",
            smoothScrolling: true,
            padding: { top: 12, bottom: 12 },
            tabSize: 4,
          }}
        />
      </div>

      {/* ── Output console ───────────────────────────────── */}
      {output !== null && (
        <div className="border-t border-white/5">
          <div className="px-4 py-2 bg-surface-700 flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Output</span>
            <div className="flex items-center gap-3">
              {output.time && (
                <span className="text-xs text-accent-green">{output.time}</span>
              )}
              {output.error
                ? <span className="text-xs text-accent-red flex items-center gap-1">● Error</span>
                : <span className="text-xs text-accent-green flex items-center gap-1">● Success</span>}
            </div>
          </div>
          <pre className="code-block p-4 text-sm text-slate-300 overflow-x-auto rounded-none">
            {output.error
              ? <span className="text-accent-red">{output.error}</span>
              : output.output}
          </pre>
        </div>
      )}
    </div>
  );
}
