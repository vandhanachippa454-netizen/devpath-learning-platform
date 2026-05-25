import React, { useState } from "react";
import {
  ChevronLeft, ChevronRight, Menu, X, CheckCircle2, Circle,
  BookOpen, Code2, BarChart3, FlaskConical, Bookmark, BookmarkCheck,
  StickyNote, ChevronDown, ChevronUp, Lightbulb, Zap, Target
} from "lucide-react";
import useStore from "../store/useStore";
import { JVM_TOPIC } from "../data/courses";
import { getBasicTopicContent } from "../data/topics";
import { getTopicContent as getCoreTopicContent } from "../data/topicsCore";
import { getExtendedTopicContent } from "../data/topicsExtended";
import { getJavaRoadmapContent } from "../data/topicsJavaRoadmap";
import { getSpringBootContent } from "../data/topicsSpringBoot";
import { getBasicJavaContent } from "../data/topicsBasicJava";
import { getCoreJavaContent } from "../data/topicsCoreJava";
import { getAdvancedJavaContent } from "../data/topicsAdvancedJava";
import { getSpringBootBasicsContent } from "../data/topicsSpringBootBasics";
import { getSpringBootCoreContent } from "../data/topicsSpringBootCore";
import { getSpringBootAdvancedContent } from "../data/topicsSpringBootAdvanced";
import { getSQLBasicsContent } from "../data/topicsSQLBasics";
import { getSQLCoreContent } from "../data/topicsSQLCore";
import { getSQLAdvancedContent } from "../data/topicsSQLAdvanced";
import { getMSSQLContent } from "../data/topicsMSSQL";
import { getPostgreSQLContent } from "../data/topicsPostgreSQL";
import { getOracleContent } from "../data/topicsOracle";
import { getK8sBasicsContent } from "../data/topicsK8sBasics";
import { getK8sCoreContent } from "../data/topicsK8sCore";
import { getK8sAdvancedContent } from "../data/topicsK8sAdvanced";
import { getK8sProjectsContent } from "../data/topicsK8sProjects";
import { getBigDataContent } from "../data/topicsBigData";
import { getHadoopContent } from "../data/topicsHadoop";
import { getHiveContent } from "../data/topicsHive";
import { getSparkBasicsContent } from "../data/topicsSparkBasics";
import { getSparkCoreContent } from "../data/topicsSparkCore";
import { getSparkAdvancedContent } from "../data/topicsSparkAdvanced";
import { getSparkExtrasContent } from "../data/topicsSparkExtras";
import TopicDiagram from "../components/diagram/TopicDiagram";
import CodeEditor  from "../components/editor/CodeEditor";
import UniversalVisualizer from "../components/code/UniversalVisualizer";
import RuntimeVisualizer from "../components/code/RuntimeVisualizer";
import { parseCodeToSteps } from "../components/code/codeParser";
import PracticeSection from "../components/practice/PracticeSection";
import VisualNotesPanel from "../components/notes/VisualNotesPanel";
import CourseCertificate from "../components/certificate/CourseCertificate";

// Resolve full topic content from any registry
// Tries current section ID first, then falls back to legacy section IDs
function resolveTopicContent(course, section, topicId) {
  if (course.id === "java-basic" && topicId === "jvm") return JVM_TOPIC;

  // Check all registries with the active section ID
  const sId = section?.id;
  const tryAll = (sid) => {
    return (
      getBasicTopicContent(course.id, sid, topicId) ||
      getCoreTopicContent(course.id, sid, topicId) ||
      getExtendedTopicContent(course.id, sid, topicId) ||
      getJavaRoadmapContent(course.id, sid, topicId) ||
      getSpringBootContent(course.id, sid, topicId) ||
      getBasicJavaContent(course.id, sid, topicId) ||
      getCoreJavaContent(course.id, sid, topicId) ||
      getAdvancedJavaContent(course.id, sid, topicId) ||
      getSpringBootBasicsContent(course.id, sid, topicId) ||
      getSpringBootCoreContent(course.id, sid, topicId) ||
      getSpringBootAdvancedContent(course.id, sid, topicId) ||
      getSQLBasicsContent(course.id, sid, topicId) ||
      getSQLCoreContent(course.id, sid, topicId) ||
      getSQLAdvancedContent(course.id, sid, topicId) ||
      getMSSQLContent(course.id, sid, topicId) ||
      getPostgreSQLContent(course.id, sid, topicId) ||
      getOracleContent(course.id, sid, topicId) ||
      getK8sBasicsContent(course.id, sid, topicId) ||
      getK8sCoreContent(course.id, sid, topicId) ||
      getK8sAdvancedContent(course.id, sid, topicId) ||
      getK8sProjectsContent(course.id, sid, topicId) ||
      getBigDataContent(course.id, sid, topicId) ||
      getHadoopContent(course.id, sid, topicId) ||
      getHiveContent(course.id, sid, topicId) ||
      getSparkBasicsContent(course.id, sid, topicId) ||
      getSparkCoreContent(course.id, sid, topicId) ||
      getSparkAdvancedContent(course.id, sid, topicId) ||
      getSparkExtrasContent(course.id, sid, topicId)
    );
  };

  const direct = tryAll(sId);
  if (direct) return direct;

  // Fallback: try legacy section IDs
  for (const legacy of ["basics", "core", "advanced", "getting-started", "language-basics", "control-flow", "core-concepts", "oop-pillars", "java-api", "advanced-basics", "practice-career", "oop-concepts", "methods", "strings", "arrays", "exceptions", "packages", "wrapper-classes", "collections", "generics", "multithreading", "file-handling", "io-streams", "inner-classes", "enums-annotations", "java8-features", "jdbc", "memory", "important-classes", "interview-topics", "adv-jdbc", "servlets", "jsp", "session-mgmt", "mvc-arch", "javabeans", "orm", "spring-basics", "spring-boot-adv", "rest-ws", "microservices", "maven", "logging", "testing", "security", "web-services", "adv-features", "design-patterns", "deployment", "interview-adv", "phase1", "phase2", "phase3", "phase4", "phase5", "phase6", "phase7", "phase8", "phase9", "phase10", "phase11", "phase12", "phase13", "sb-basics-intro", "sb-setup", "sb-project-structure", "sb-dependency-mgmt", "sb-annotations", "sb-rest-basics", "sb-configuration", "sb-database", "sb-exception", "sb-running-testing", "sbc-spring-core", "sbc-internal-arch", "sbc-data-jpa", "sbc-restful", "sbc-security", "sbc-logging", "sbc-profiles", "sbc-testing", "sbc-file-handling", "sbc-exception-handling", "sba-microservices", "sba-spring-cloud", "sba-security", "sba-advanced-jpa", "sba-messaging", "sba-docker", "sba-performance", "sba-monitoring", "sba-api-docs", "sba-testing-adv", "sba-reactive", "sba-design-patterns",
      "core", "projects", "interview-prep",
      "concepts", "ui", "pyspark"]) {
    if (legacy === sId) continue;
    const found = tryAll(legacy);
    if (found) return found;
  }

  return null;
}

/* ─── Sidebar ──────────────────────────────────────────────── */
function Sidebar({ course, activeTopic, onSelect, open, onToggle }) {
  const { progress, getCourseProgress, sidebarOpen } = useStore();
  const done = progress[course.id] || {};
  const pct  = getCourseProgress(course);

  return (
    <>
      {/* Overlay on mobile */}
      {open && (
        <div
          className="fixed inset-0 bg-black/60 z-30 lg:hidden"
          onClick={onToggle}
        />
      )}

      <aside className={`
        fixed lg:sticky top-16 left-0 h-[calc(100vh-4rem)] z-40 lg:z-auto
        w-72 flex flex-col bg-surface-800 border-r border-white/5
        transition-transform duration-300 overflow-y-auto
        ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}>
        {/* ── Course header ─────────────────────────────── */}
        <div className="p-4 border-b border-white/5">
          <div className="flex items-center gap-3 mb-3">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${course.color} flex items-center justify-center text-xl`}>
              {course.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-white text-sm truncate">{course.title}</p>
              <p className="text-xs text-slate-500">{pct}% complete</p>
            </div>
            <button onClick={onToggle} className="lg:hidden p-1 text-slate-500 hover:text-white">
              <X size={16} />
            </button>
          </div>
          <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
            <div className="progress-bar" style={{ width: `${pct}%` }} />
          </div>
        </div>

        {/* ── Sections ──────────────────────────────────── */}
        <div className="flex-1 p-2 space-y-1">
          {course.sections.map((section) => (
            <SidebarSection
              key={section.id}
              section={section}
              done={done}
              activeTopic={activeTopic}
              onSelect={(topic) => onSelect(topic, section)}
            />
          ))}
        </div>
      </aside>
    </>
  );
}

function SidebarSection({ section, done, activeTopic, onSelect }) {
  const [expanded, setExpanded] = useState(section.id === "core" || section.id === "basics");
  const completedCount = section.topics.filter((t) => done[t.id]).length;

  return (
    <div>
      <button
        onClick={() => setExpanded((v) => !v)}
        className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold text-slate-500 uppercase tracking-wider hover:text-slate-300 transition-colors"
      >
        <span>{section.label}</span>
        <div className="flex items-center gap-2">
          <span className="text-brand-400">{completedCount}/{section.topics.length}</span>
          {expanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
        </div>
      </button>
      {expanded && (
        <div className="space-y-0.5 mt-1">
          {section.topics.map((topic) => {
            const isDone   = done[topic.id];
            const isActive = activeTopic?.id === topic.id;
            return (
              <button
                key={topic.id}
                onClick={() => onSelect(topic)}
                className={`sidebar-item w-full text-left flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all ${
                  isActive ? "active" : "text-slate-400"
                }`}
              >
                {isDone
                  ? <CheckCircle2 size={14} className="text-accent-green shrink-0" />
                  : <Circle      size={14} className="shrink-0 opacity-30" />}
                <span className="truncate">{topic.title}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ─── Topic Content (JVM) ──────────────────────────────────── */
function TopicContent({ topic, course }) {
  const { markTopicDone, progress, bookmarks, toggleBookmark, notes, setNote, getCourseProgress } = useStore();
  const isDone     = !!progress[course.id]?.[topic.id];
  const bookmarked = bookmarks.includes(topic.id);
  const [activeTab, setActiveTab] = useState("learn");
  const [noteText,  setNoteText]  = useState(notes[topic.id] || "");
  const [noteSaved, setNoteSaved] = useState(false);
  const [expandedStep, setExpandedStep] = useState(0);
  const [activeStepIdx,   setActiveStepIdx]   = useState(0);
  const [runtimeSteps,    setRuntimeSteps]    = useState([]);
  const [runtimeRunning,  setRuntimeRunning]  = useState(false);
  const [showCert,        setShowCert]        = useState(false);

  const courseProgress = getCourseProgress(course);

  const handleRunCode = (code, language, isStarting) => {
    if (isStarting) { setRuntimeRunning(true); setRuntimeSteps([]); }
    else { setRuntimeSteps(parseCodeToSteps(code, language)); setRuntimeRunning(false); }
  };

  const saveNote = () => {
    setNote(topic.id, noteText);
    setNoteSaved(true);
    setTimeout(() => setNoteSaved(false), 2000);
  };

  const TABS = [
    { id: "learn",        label: "Learn",         icon: <BookOpen size={14} /> },
    { id: "visual-notes", label: "Visual Notes",  icon: <span className="text-sm">🎨</span> },
    { id: "diagram",      label: "Diagram",       icon: <BarChart3 size={14} /> },
    { id: "code",         label: "Code",          icon: <Code2 size={14} /> },
    { id: "practice",     label: "Practice",      icon: <FlaskConical size={14} /> },
    { id: "notes",        label: "Notes",         icon: <StickyNote size={14} /> },
  ];

  return (
    <div className="flex-1 min-w-0 space-y-6">

      {/* ── Topic header ────────────────────────────────── */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
            <span className="text-brand-400">{course.title}</span>
            <span>/</span>
            <span>Core Concepts</span>
          </div>
          <h1 className="text-3xl font-black text-white">{topic.title}</h1>
          <p className="text-slate-400 text-sm mt-1.5">
            Understand how Java programs actually run under the hood.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => toggleBookmark(topic.id)}
            className="p-2.5 glass rounded-xl border border-white/8 text-slate-400 hover:text-brand-400 transition-colors"
          >
            {bookmarked ? <BookmarkCheck size={16} className="text-brand-400" /> : <Bookmark size={16} />}
          </button>
          <button
            onClick={() => markTopicDone(course.id, topic.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              isDone
                ? "bg-accent-green/20 text-accent-green border border-accent-green/30"
                : "btn-primary"
            }`}
          >
            {isDone ? <><CheckCircle2 size={14} /> Done</> : <><Circle size={14} /> Mark Done</>}
          </button>
          {courseProgress === 100 && (
            <button
              onClick={() => setShowCert(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold bg-accent-amber/20 text-accent-amber border border-accent-amber/40 hover:bg-accent-amber/30 transition-all shadow-lg shadow-amber-500/15"
            >
              🏆 Certificate
            </button>
          )}
        </div>
      </div>

      {showCert && (
        <CourseCertificate
          course={course}
          studentName="Chippa Vandana"
          completionDate={new Date().toISOString()}
          certId={`${course.id.toUpperCase()}-${Date.now().toString(36).toUpperCase()}`}
          onClose={() => setShowCert(false)}
        />
      )}

      {/* ── Tabs ────────────────────────────────────────── */}
      <div className="flex gap-1 bg-surface-800 rounded-xl p-1 w-fit">
        {TABS.map(({ id, label, icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === id
                ? "bg-gradient-brand text-white shadow-lg"
                : "text-slate-400 hover:text-white"
            }`}
          >
            {icon}{label}
          </button>
        ))}
      </div>

      {/* ── TAB: LEARN ──────────────────────────────────── */}
      {activeTab === "learn" && (
        <div className="space-y-6 animate-fade-up">
          {/* Introduction */}
          <div className="glass rounded-2xl p-6 border border-white/8">
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb size={16} className="text-accent-amber" />
              <h3 className="font-semibold text-white">Introduction</h3>
            </div>
            <p className="text-slate-300 leading-relaxed">{topic.introduction}</p>
          </div>

          {/* Real-world analogy */}
          <div className="glass rounded-2xl p-6 border border-accent-cyan/20 bg-accent-cyan/5">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">💡</span>
              <h3 className="font-semibold text-accent-cyan">{topic.realWorldAnalogy.title}</h3>
            </div>
            <p className="text-slate-300 leading-relaxed whitespace-pre-line">
              {topic.realWorldAnalogy.body}
            </p>
          </div>

          {/* Step-by-step concepts */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Target size={16} className="text-brand-400" />
              <h3 className="font-semibold text-white text-lg">Step-by-Step Breakdown</h3>
            </div>
            <div className="space-y-3">
              {topic.conceptSteps.map((step, i) => (
                <div
                  key={step.step}
                  className={`glass rounded-2xl border transition-all ${
                    expandedStep === i
                      ? "border-brand-500/30 bg-brand-500/5"
                      : "border-white/5 hover:border-white/10"
                  }`}
                >
                  <button
                    onClick={() => setExpandedStep(expandedStep === i ? -1 : i)}
                    className="w-full flex items-center gap-4 p-5 text-left"
                  >
                    <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
                      expandedStep === i
                        ? "bg-gradient-brand text-white"
                        : "bg-surface-500 text-slate-400"
                    }`}>
                      {step.step}
                    </span>
                    <span className="font-semibold text-white flex-1">{step.title}</span>
                    {expandedStep === i
                      ? <ChevronUp size={16} className="text-slate-500 shrink-0" />
                      : <ChevronDown size={16} className="text-slate-500 shrink-0" />}
                  </button>

                  {expandedStep === i && (
                    <div className="px-5 pb-5 space-y-4 animate-fade-up">
                      <p className="text-slate-300 leading-relaxed whitespace-pre-line">{step.explanation}</p>
                      <CodeEditor
                        initialCode={step.code}
                        language="java"
                        title={`Step ${step.step}: ${step.title}`}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Key takeaways */}
          <div className="glass rounded-2xl p-6 border border-accent-green/20 bg-accent-green/5">
            <div className="flex items-center gap-2 mb-4">
              <Zap size={16} className="text-accent-green" />
              <h3 className="font-semibold text-accent-green">Key Takeaways</h3>
            </div>
            <ul className="space-y-2">
              {topic.keyTakeaways.map((t, i) => (
                <li key={i} className="flex items-start gap-2.5 text-slate-300 text-sm">
                  <CheckCircle2 size={15} className="text-accent-green shrink-0 mt-0.5" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* ── TAB: VISUAL NOTES ───────────────────────────── */}
      {activeTab === "visual-notes" && (
        <div className="animate-fade-up">
          <VisualNotesPanel topic={topic} />
        </div>
      )}

      {/* ── TAB: DIAGRAM ────────────────────────────────── */}
      {activeTab === "diagram" && (
        <div className="space-y-4 animate-fade-up">
          <div className="flex items-center gap-2 mb-2">
            <BarChart3 size={16} className="text-brand-400" />
            <h3 className="font-semibold text-white">Interactive Concept Diagram</h3>
          </div>
          <TopicDiagram topic={topic} course={course} />
        </div>
      )}

      {/* ── TAB: CODE ───────────────────────────────────── */}
      {activeTab === "code" && (
        <div className="space-y-4 animate-fade-up">
          <div className="flex items-center gap-2 mb-2">
            <Code2 size={16} className="text-brand-400" />
            <h3 className="font-semibold text-white">Full Code Examples</h3>
          </div>

          {/* Step selector pills */}
          <div className="flex gap-2 flex-wrap">
            {topic.conceptSteps.map((step, i) => (
              <button
                key={step.step}
                onClick={() => setActiveStepIdx(i)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activeStepIdx === i
                    ? "bg-gradient-brand text-white shadow-lg shadow-brand-500/25"
                    : "glass text-slate-400 border border-white/8 hover:text-white hover:border-brand-500/30"
                }`}
              >
                Step {step.step}
              </button>
            ))}
          </div>

          {/* Split view: code left, runtime visualizer right */}
          <div className="grid grid-cols-1 xl:grid-cols-[3fr_2fr] gap-4 items-start">
            <div className="space-y-2">
              <p className="text-sm font-medium text-slate-400">
                Step {topic.conceptSteps[activeStepIdx]?.step}: {topic.conceptSteps[activeStepIdx]?.title}
              </p>
              <CodeEditor
                key={activeStepIdx}
                initialCode={topic.conceptSteps[activeStepIdx]?.code}
                language="java"
                title={topic.conceptSteps[activeStepIdx]?.title}
                onRunCode={handleRunCode}
              />
            </div>

            {/* Right panel: Runtime visualizer after run, Universal before */}
            <div style={{
              borderRadius:18, overflow:"hidden",
              background:"linear-gradient(160deg,#0c0c1e 0%,#080814 50%,#0a0a1a 100%)",
              border:"1px solid rgba(99,102,241,.2)",
              boxShadow:"0 0 50px rgba(99,102,241,.06)",
              minHeight:340, display:"flex", flexDirection:"column",
            }}>
              {/* Panel header */}
              <div style={{ padding:"10px 16px", background:"rgba(99,102,241,.07)", borderBottom:"1px solid rgba(99,102,241,.12)", display:"flex", alignItems:"center", gap:8 }}>
                <div style={{ width:8, height:8, borderRadius:"50%", background: runtimeRunning ? "#f59e0b" : runtimeSteps.length > 0 ? "#34d399" : "rgba(255,255,255,.2)", boxShadow: runtimeSteps.length > 0 ? "0 0 8px #34d399" : "none", transition:"all .3s" }} />
                <span style={{ fontSize:11, fontWeight:700, color:"rgba(255,255,255,.5)", textTransform:"uppercase", letterSpacing:"0.1em" }}>
                  {runtimeRunning ? "Analyzing…" : runtimeSteps.length > 0 ? "Runtime Trace" : "Visualizer"}
                </span>
                {runtimeSteps.length > 0 && (
                  <button onClick={() => setRuntimeSteps([])} style={{ marginLeft:"auto", fontSize:10, color:"rgba(255,255,255,.3)", background:"none", border:"none", cursor:"pointer", padding:"2px 6px", borderRadius:6, hover:"rgba(255,255,255,.05)" }}>
                    ✕ clear
                  </button>
                )}
              </div>

              {runtimeSteps.length > 0 || runtimeRunning
                ? <div style={{ flex:1, overflowY:"auto", maxHeight:460 }}>
                    <RuntimeVisualizer steps={runtimeSteps} running={runtimeRunning} />
                  </div>
                : <UniversalVisualizer
                    steps={topic.conceptSteps}
                    topicTitle={topic.title}
                    courseId={course.id}
                    topicId={topic.id}
                  />
              }
            </div>
          </div>
        </div>
      )}

      {/* ── TAB: PRACTICE ───────────────────────────────── */}
      {activeTab === "practice" && (
        <div className="animate-fade-up">
          <div className="flex items-center gap-2 mb-4">
            <FlaskConical size={16} className="text-brand-400" />
            <h3 className="font-semibold text-white">Practice Questions</h3>
          </div>
          <PracticeSection questions={topic.practiceQuestions} conceptSteps={topic.conceptSteps} />
        </div>
      )}

      {/* ── TAB: NOTES ──────────────────────────────────── */}
      {activeTab === "notes" && (
        <div className="space-y-3 animate-fade-up">
          <div className="flex items-center gap-2 mb-2">
            <StickyNote size={16} className="text-brand-400" />
            <h3 className="font-semibold text-white">My Notes</h3>
          </div>
          <textarea
            rows={12}
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            placeholder="Write your notes here... Use markdown-style formatting."
            className="w-full glass rounded-2xl p-4 text-sm text-slate-300 placeholder-slate-600 border border-white/8 focus:outline-none focus:border-brand-500/50 focus:bg-white/5 transition-all resize-none"
          />
          <div className="flex justify-end">
            <button
              onClick={saveNote}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                noteSaved
                  ? "bg-accent-green/20 text-accent-green border border-accent-green/30"
                  : "btn-primary"
              }`}
            >
              {noteSaved ? "✓ Saved" : "Save Notes"}
            </button>
          </div>
        </div>
      )}

      {/* ── Topic navigation ─────────────────────────────── */}
      <div className="flex items-center justify-between pt-4 border-t border-white/5">
        {topic.prev ? (
          <button className="flex items-center gap-2 px-4 py-2.5 glass rounded-xl border border-white/8 text-sm text-slate-400 hover:text-white transition-colors">
            <ChevronLeft size={16} />
            Previous
          </button>
        ) : <div />}
        <button
          onClick={() => markTopicDone(course.id, topic.id)}
          className="btn-primary px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2"
        >
          {isDone ? "Continue →" : "Mark Done & Next"}
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}

/* ─── Main CoursePage ──────────────────────────────────────── */
export default function CoursePage() {
  const { currentCourse, navigate } = useStore();
  const course = currentCourse;
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTopic,  setActiveTopic]  = useState(
    course?.sections?.[0]?.topics?.[0] || null
  );
  const [activeSection, setActiveSection] = useState(
    course?.sections?.[0] || null
  );

  const handleTopicSelect = (topic, section) => {
    setActiveTopic(topic);
    setActiveSection(section);
    setSidebarOpen(false);
  };

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-500">
        <div className="text-center">
          <p className="text-xl mb-4">No course selected</p>
          <button onClick={() => navigate("home")} className="btn-primary px-6 py-3 rounded-xl">
            Browse Courses
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-900 pt-16 flex">

      {/* ── Sidebar ──────────────────────────────────── */}
      <Sidebar
        course={course}
        activeTopic={activeTopic}
        onSelect={handleTopicSelect}
        open={sidebarOpen}
        onToggle={() => setSidebarOpen((v) => !v)}
      />

      {/* ── Main content ─────────────────────────────── */}
      <main className="flex-1 min-w-0 max-w-4xl mx-auto px-4 py-8">
        {/* Mobile sidebar toggle */}
        <button
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden flex items-center gap-2 mb-6 glass px-4 py-2.5 rounded-xl border border-white/8 text-sm text-slate-400 hover:text-white"
        >
          <Menu size={16} />
          Course Menu
        </button>

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-6">
          <button onClick={() => navigate("home")} className="hover:text-white transition-colors">
            Home
          </button>
          <ChevronRight size={14} />
          <span className="text-white">{course.title}</span>
          {activeTopic && (
            <>
              <ChevronRight size={14} />
              <span className="text-brand-400">{activeTopic.title}</span>
            </>
          )}
        </div>

        {/* Topic Content — resolve from registry */}
        {activeTopic ? (() => {
          const resolved = resolveTopicContent(course, activeSection, activeTopic.id);
          return resolved
            ? <TopicContent topic={resolved} course={course} />
            : (
              <div className="text-center py-20 text-slate-500">
                <BookOpen size={40} className="mx-auto mb-3 opacity-30" />
                <h3 className="text-white text-lg font-semibold mb-2">{activeTopic.title}</h3>
                <p className="text-sm">Full content for this topic is being prepared.</p>
                <p className="text-xs mt-2 text-slate-600">
                  Available: Complete Java Roadmap — Phase 1 to Phase 5
                </p>
              </div>
            );
        })() : (
          <div className="text-center py-20 text-slate-500">
            <p>Select a topic from the sidebar to start learning.</p>
          </div>
        )}
      </main>
    </div>
  );
}
