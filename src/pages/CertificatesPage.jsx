import React, { useState } from "react";
import { Award, Trophy, Download, ChevronRight, Star, Lock } from "lucide-react";
import useStore from "../store/useStore";
import { COURSES } from "../data/courses";
import CourseCertificate from "../components/certificate/CourseCertificate";

/* ── derive student name from email ──────────────────────────────── */
function deriveStudentName(email = "chippa.vandana@temenos.com") {
  const local = email.split("@")[0] || "Learner";
  return local.split(".").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}

const STUDENT_NAME = deriveStudentName("chippa.vandana@temenos.com");

/* ── tiny stat card ──────────────────────────────────────────────── */
function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="glass rounded-2xl p-5 border border-white/8 flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
        <Icon size={22} className="text-white" />
      </div>
      <div>
        <p className="text-2xl font-black text-white">{value}</p>
        <p className="text-xs text-slate-500">{label}</p>
      </div>
    </div>
  );
}

/* ── certificate card ────────────────────────────────────────────── */
function CertCard({ course, pct, onView }) {
  const earned = pct === 100;
  return (
    <div className={`glass rounded-2xl border transition-all overflow-hidden ${
      earned ? "border-brand-500/30 hover:border-brand-500/50" : "border-white/8 opacity-60"
    }`}>
      {/* top stripe */}
      <div className={`h-1.5 w-full ${earned ? "bg-gradient-brand" : "bg-white/10"}`} />

      <div className="p-5 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{course.icon}</span>
            <div>
              <p className="font-bold text-white text-sm">{course.title}</p>
              <p className="text-xs text-slate-500">{course.category}</p>
            </div>
          </div>
          {earned
            ? <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-accent-green/15 border border-accent-green/30 text-accent-green text-xs font-bold">
                <Award size={12} /> Earned
              </span>
            : <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-500 text-xs font-medium">
                <Lock size={11} /> {pct}%
              </span>
          }
        </div>

        {/* progress bar */}
        <div>
          <div className="flex justify-between text-xs text-slate-500 mb-1.5">
            <span>Progress</span><span>{pct}%</span>
          </div>
          <div className="h-1.5 rounded-full bg-white/8 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ${earned ? "bg-gradient-brand" : "bg-white/20"}`}
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* modules preview */}
        <div className="flex flex-wrap gap-1.5">
          {course.sections.slice(0, 4).map(s => (
            <span key={s.id} className="px-2 py-0.5 rounded-md bg-white/5 text-[10px] text-slate-500 border border-white/8">
              {s.label || s.id}
            </span>
          ))}
          {course.sections.length > 4 && (
            <span className="px-2 py-0.5 rounded-md bg-white/5 text-[10px] text-slate-500 border border-white/8">
              +{course.sections.length - 4} more
            </span>
          )}
        </div>

        <button
          onClick={earned ? onView : undefined}
          disabled={!earned}
          className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all ${
            earned
              ? "bg-gradient-brand text-white hover:opacity-90 shadow-lg shadow-brand-500/25"
              : "bg-white/4 text-slate-600 cursor-not-allowed"
          }`}
        >
          {earned ? <><Download size={14} /> View Certificate</> : <><Lock size={14} /> Complete course to unlock</>}
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════════════════════════ */
export default function CertificatesPage() {
  const { progress, getCourseProgress, navigate } = useStore();
  const [activeCert, setActiveCert]   = useState(null);  /* course or "master" */
  const [showMaster, setShowMaster]   = useState(false);

  /* compute per-course progress */
  const courseData = COURSES.map(c => ({
    course: c,
    pct:    getCourseProgress(c),
  }));
  const earned     = courseData.filter(d => d.pct === 100);
  const inProgress = courseData.filter(d => d.pct > 0 && d.pct < 100);
  const locked     = courseData.filter(d => d.pct === 0);
  const allDone    = earned.length === COURSES.length;

  return (
    <div className="min-h-screen pt-20 pb-16 px-4 max-w-7xl mx-auto">

      {/* ── page header ──────────────────────────────────────────── */}
      <div className="flex items-start justify-between gap-4 mb-10">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-brand flex items-center justify-center">
              <Award size={20} className="text-white" />
            </div>
            <h1 className="text-3xl font-black text-white">My Certificates</h1>
          </div>
          <p className="text-slate-400 text-sm">Complete courses to earn verified certificates of achievement.</p>
        </div>
        <button
          onClick={() => navigate("home")}
          className="btn-outline px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2"
        >
          ← Back to Home
        </button>
      </div>

      {/* ── stats row ────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <StatCard icon={Award}       label="Certificates Earned" value={earned.length}     color="bg-gradient-brand" />
        <StatCard icon={Star}        label="In Progress"          value={inProgress.length} color="bg-amber-500/20 border border-amber-500/30" />
        <StatCard icon={Trophy}      label="Total Courses"        value={COURSES.length}    color="bg-accent-cyan/20 border border-accent-cyan/30" />
        <StatCard icon={ChevronRight}label="Completion Rate"      value={`${Math.round((earned.length/COURSES.length)*100)}%`} color="bg-accent-green/20 border border-accent-green/30" />
      </div>

      {/* ── master certificate banner ─────────────────────────────── */}
      <div className={`rounded-2xl p-6 border mb-10 flex items-center justify-between gap-4 transition-all ${
        allDone
          ? "bg-gradient-to-r from-brand-500/20 to-accent-purple/20 border-brand-500/40"
          : "bg-white/3 border-white/8"
      }`}>
        <div className="flex items-center gap-4">
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl ${allDone ? "bg-gradient-brand shadow-lg shadow-brand-500/30" : "bg-white/8"}`}>
            🏆
          </div>
          <div>
            <p className="text-white font-bold text-lg">Master Certificate — Complete Learning Path</p>
            <p className="text-sm text-slate-400 mt-0.5">
              {allDone
                ? "🎉 Congratulations! You've completed the entire curriculum."
                : `Complete all ${COURSES.length} courses to unlock your Master Certificate. ${earned.length}/${COURSES.length} done.`
              }
            </p>
          </div>
        </div>
        <button
          onClick={() => allDone && setShowMaster(true)}
          disabled={!allDone}
          className={`shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
            allDone
              ? "bg-gradient-brand text-white shadow-lg shadow-brand-500/25 hover:opacity-90"
              : "bg-white/5 text-slate-600 cursor-not-allowed border border-white/8"
          }`}
        >
          {allDone ? <><Download size={15} /> Download Master</> : <><Lock size={14} /> Locked</>}
        </button>
      </div>

      {/* ── earned ───────────────────────────────────────────────── */}
      {earned.length > 0 && (
        <section className="mb-10">
          <h2 className="text-sm font-bold text-accent-green uppercase tracking-widest mb-4 flex items-center gap-2">
            <Award size={14} /> Earned ({earned.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {earned.map(({ course, pct }) => (
              <CertCard
                key={course.id}
                course={course}
                pct={pct}
                onView={() => setActiveCert(course)}
              />
            ))}
          </div>
        </section>
      )}

      {/* ── in progress ──────────────────────────────────────────── */}
      {inProgress.length > 0 && (
        <section className="mb-10">
          <h2 className="text-sm font-bold text-accent-amber uppercase tracking-widest mb-4 flex items-center gap-2">
            <Star size={14} /> In Progress ({inProgress.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {inProgress.map(({ course, pct }) => (
              <CertCard key={course.id} course={course} pct={pct} />
            ))}
          </div>
        </section>
      )}

      {/* ── not started ──────────────────────────────────────────── */}
      {locked.length > 0 && (
        <section>
          <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
            <Lock size={14} /> Not Started ({locked.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {locked.map(({ course, pct }) => (
              <CertCard key={course.id} course={course} pct={pct} />
            ))}
          </div>
        </section>
      )}

      {/* ── no progress message ───────────────────────────────────── */}
      {earned.length === 0 && inProgress.length === 0 && (
        <div className="glass rounded-2xl p-12 border border-white/8 text-center space-y-4 mt-8">
          <span className="text-5xl">🎓</span>
          <p className="text-white font-bold text-xl">No certificates yet</p>
          <p className="text-slate-400 text-sm">Start learning and complete your first course to earn a certificate!</p>
          <button onClick={() => navigate("home")} className="btn-primary px-6 py-2.5 rounded-xl text-sm font-bold mt-2">
            Browse Courses
          </button>
        </div>
      )}

      {/* ── certificate modal ─────────────────────────────────────── */}
      {activeCert && (
        <CourseCertificate
          course={activeCert}
          studentName={STUDENT_NAME}
          completionDate={new Date().toISOString()}
          certId={`${activeCert.id.toUpperCase()}-${Date.now().toString(36).toUpperCase()}`}
          onClose={() => setActiveCert(null)}
        />
      )}
      {showMaster && (
        <CourseCertificate
          allCourses={COURSES}
          studentName={STUDENT_NAME}
          completionDate={new Date().toISOString()}
          certId={`MASTER-${Date.now().toString(36).toUpperCase()}`}
          onClose={() => setShowMaster(false)}
        />
      )}
    </div>
  );
}
