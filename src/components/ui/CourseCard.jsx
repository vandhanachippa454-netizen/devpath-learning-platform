import React from "react";
import { Code, BookOpen, BarChart2, Play, Bookmark, BookmarkCheck, ChevronRight } from "lucide-react";
import useStore from "../../store/useStore";

const FEATURE_ICONS = {
  Code:     <Code size={12} />,
  Diagrams: <BarChart2 size={12} />,
  Practice: <BookOpen size={12} />,
};

const DIFFICULTY_CLASSES = {
  Beginner:     "badge-beginner",
  Intermediate: "badge-intermediate",
  Advanced:     "badge-advanced",
};

export default function CourseCard({ course }) {
  const { navigate, bookmarks, toggleBookmark, getCourseProgress } = useStore();
  const bookmarked = bookmarks.includes(course.id);
  const progress   = getCourseProgress(course);

  return (
    <div
      className="glass rounded-2xl p-5 flex flex-col gap-4 card-hover border border-white/5 relative overflow-hidden group"
      style={{ "--glow": course.shadow }}
    >
      {/* ── Glow background ─────────────────────────────────── */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(circle at 30% 30%, ${course.shadow} 0%, transparent 70%)` }}
      />

      {/* ── Top row ─────────────────────────────────────────── */}
      <div className="flex items-start justify-between relative">
        {/* Icon + title */}
        <div className="flex items-center gap-3">
          <div
            className={`w-12 h-12 rounded-xl bg-gradient-to-br ${course.color} flex items-center justify-center text-2xl shadow-lg`}
            style={{ boxShadow: `0 4px 20px ${course.shadow}` }}
          >
            {course.icon}
          </div>
          <div>
            <h3 className="font-semibold text-white text-base leading-tight">{course.title}</h3>
            <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full mt-1 ${DIFFICULTY_CLASSES[course.difficulty]}`}>
              {course.difficulty}
            </span>
          </div>
        </div>

        {/* Bookmark */}
        <button
          onClick={(e) => { e.stopPropagation(); toggleBookmark(course.id); }}
          className="p-1.5 rounded-lg hover:bg-white/5 transition-colors text-slate-400 hover:text-brand-400"
        >
          {bookmarked
            ? <BookmarkCheck size={16} className="text-brand-400" />
            : <Bookmark size={16} />}
        </button>
      </div>

      {/* ── Description ─────────────────────────────────────── */}
      <p className="text-slate-400 text-sm leading-relaxed line-clamp-2">{course.description}</p>

      {/* ── Meta row ────────────────────────────────────────── */}
      <div className="flex items-center gap-3 text-xs text-slate-500">
        <span className="flex items-center gap-1">
          <BookOpen size={11} /> {course.topics} topics
        </span>
        <span className="flex items-center gap-1">
          {course.sections?.length} sections
        </span>
      </div>

      {/* ── Feature pills ───────────────────────────────────── */}
      <div className="flex items-center gap-2 flex-wrap">
        {course.features.map((f) => (
          <span
            key={f}
            className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/8 text-slate-400"
          >
            {FEATURE_ICONS[f]} {f}
          </span>
        ))}
      </div>

      {/* ── Progress bar (if started) ────────────────────────── */}
      {progress > 0 && (
        <div>
          <div className="flex justify-between text-xs text-slate-500 mb-1">
            <span>Progress</span>
            <span className="text-brand-400 font-medium">{progress}%</span>
          </div>
          <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
            <div className="progress-bar" style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}

      {/* ── CTA button ──────────────────────────────────────── */}
      <button
        onClick={() => navigate("course", course)}
        className="btn-primary w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 relative"
      >
        <Play size={14} />
        {progress > 0 ? "Continue Learning" : "Start Learning"}
        <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  );
}
