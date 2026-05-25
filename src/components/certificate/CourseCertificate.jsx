/**
 * CourseCertificate.jsx
 * Renders a printable certificate — single course or Master (all courses).
 * Props: course, studentName, completionDate, certId, allCourses (for master)
 */

import React from "react";
import { X, Download, Award } from "lucide-react";

/* ── derive modules list from course sections ─────────────────────── */
function getModules(course) {
  if (!course?.sections) return [];
  return course.sections.map(s => s.label || s.id).filter(Boolean);
}

/* ── format date ──────────────────────────────────────────────────── */
function fmtDate(iso) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric", month: "long", year: "numeric",
  });
}

/* ═══════════════════════════════════════════════════════════════════
   CERTIFICATE COMPONENT
   ═══════════════════════════════════════════════════════════════════ */
export default function CourseCertificate({ course, studentName, completionDate, certId, allCourses, onClose }) {
  const isMaster    = !course && Array.isArray(allCourses) && allCourses.length > 0;
  const courseName  = isMaster ? "Complete Learning Path" : course?.title || "Course";
  const modules     = isMaster
    ? allCourses.map(c => c.title)
    : getModules(course);
  const dateStr     = fmtDate(completionDate || new Date().toISOString());
  const id          = certId || `CERT-${Math.random().toString(36).slice(2, 9).toUpperCase()}`;

  const handlePrint = () => window.print();

  return (
    <div className="cert-overlay">
      {/* ── action bar (hidden on print) ──────────────────────────── */}
      <div className="cert-actions no-print">
        <button className="cert-btn cert-btn-outline" onClick={onClose}>
          <X size={16} /> Close
        </button>
        <button className="cert-btn cert-btn-primary" onClick={handlePrint}>
          <Download size={16} /> Download / Print
        </button>
      </div>

      {/* ══════════════════════════════════════════════════════════
          THE CERTIFICATE — this is what prints
          ══════════════════════════════════════════════════════════ */}
      <div className="cert-paper" id="cert-print">

        {/* decorative top border stripe */}
        <div className="cert-stripe" />

        {/* ── logo row ────────────────────────────────────────────── */}
        <div className="cert-logo-row">
          <div className="cert-logo-icon">
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <polygon points="18,3 33,12 33,24 18,33 3,24 3,12" fill="#1d4ed8" opacity=".15"/>
              <polygon points="18,8 28,14 28,22 18,28 8,22 8,14" fill="#1d4ed8" opacity=".3"/>
              <polygon points="18,13 23,16 23,20 18,23 13,20 13,16" fill="#1d4ed8"/>
            </svg>
          </div>
          <div>
            <p className="cert-org-name">DevPath Academy</p>
            <p className="cert-org-sub">Interactive Learning Platform</p>
          </div>
        </div>

        {/* ── title ───────────────────────────────────────────────── */}
        <p className="cert-title">
          {isMaster ? "MASTER CERTIFICATE OF COMPLETION" : "CERTIFICATE OF COURSE COMPLETION"}
        </p>

        <div className="cert-divider" />

        {/* ── body ────────────────────────────────────────────────── */}
        <p className="cert-body-sm">This is to certify that</p>

        <p className="cert-student-name">{studentName}</p>

        <p className="cert-body-sm">has successfully completed the</p>

        <p className="cert-course-name">{courseName}</p>

        <p className="cert-body-md">
          {isMaster
            ? `course curriculum on DevPath Academy, successfully completing all courses and modules.`
            : `course on DevPath Academy, covering all topics and practical exercises.`
          }
        </p>

        {/* ── completion date ─────────────────────────────────────── */}
        <p className="cert-body-sm" style={{ marginTop: 8 }}>
          Completed on: <strong>{dateStr}</strong>
        </p>

        {/* ── modules ─────────────────────────────────────────────── */}
        {modules.length > 0 && (
          <div className="cert-modules-section">
            <p className="cert-modules-label">
              {isMaster ? "Courses completed:" : "Which includes modules:"}
            </p>
            <p className="cert-modules-list">
              {modules.slice(0, 8).join(" | ")}
            </p>
          </div>
        )}

        <div className="cert-divider" style={{ marginTop: 28 }} />

        {/* ── signatures ──────────────────────────────────────────── */}
        <div className="cert-signatures">
          <div className="cert-sig-block">
            <div className="cert-sig-line" />
            <p className="cert-sig-name">Platform Director</p>
            <p className="cert-sig-role">DevPath Academy</p>
          </div>
          <div className="cert-seal">
            <div className="cert-seal-inner">
              <Award size={28} color="#1d4ed8" />
              <span className="cert-seal-text">VERIFIED</span>
            </div>
          </div>
          <div className="cert-sig-block">
            <div className="cert-sig-line" />
            <p className="cert-sig-name">Course Lead</p>
            <p className="cert-sig-role">DevPath Academy</p>
          </div>
        </div>

        {/* ── certificate id ──────────────────────────────────────── */}
        <p className="cert-id">Certificate ID: {id}</p>

        {/* decorative bottom border stripe */}
        <div className="cert-stripe cert-stripe-bottom" />
      </div>

      <style>{`
        /* ── overlay ────────────────────────────────────────────── */
        .cert-overlay {
          position: fixed; inset: 0; z-index: 9999;
          background: rgba(0,0,0,.85);
          display: flex; flex-direction: column; align-items: center;
          justify-content: flex-start; overflow-y: auto;
          padding: 24px 16px 48px;
          backdrop-filter: blur(6px);
        }

        /* ── action bar ─────────────────────────────────────────── */
        .cert-actions {
          display: flex; gap: 12px; margin-bottom: 20px;
        }
        .cert-btn {
          display: inline-flex; align-items: center; gap: 7px;
          padding: 10px 22px; border-radius: 10px;
          font-size: 14px; font-weight: 600; cursor: pointer;
          transition: all .2s; border: none;
        }
        .cert-btn-primary {
          background: #1d4ed8; color: #fff;
          box-shadow: 0 4px 16px rgba(29,78,216,.35);
        }
        .cert-btn-primary:hover { background: #1e40af; }
        .cert-btn-outline {
          background: rgba(255,255,255,.08); color: rgba(255,255,255,.7);
          border: 1px solid rgba(255,255,255,.15);
        }
        .cert-btn-outline:hover { background: rgba(255,255,255,.14); }

        /* ── paper ──────────────────────────────────────────────── */
        .cert-paper {
          background: #ffffff;
          width: 820px; max-width: 100%;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 24px 80px rgba(0,0,0,.55);
          position: relative;
          padding: 0 0 0 0;
          font-family: 'Georgia', 'Times New Roman', serif;
        }

        /* ── stripes ────────────────────────────────────────────── */
        .cert-stripe {
          height: 10px;
          background: linear-gradient(90deg, #1d4ed8 0%, #3b82f6 50%, #1d4ed8 100%);
        }
        .cert-stripe-bottom {
          margin-top: 0;
        }

        /* ── logo row ───────────────────────────────────────────── */
        .cert-logo-row {
          display: flex; align-items: center; justify-content: center;
          gap: 14px; padding: 28px 48px 12px;
        }
        .cert-logo-icon { flex-shrink: 0; }
        .cert-org-name {
          font-size: 20px; font-weight: 800; color: #1e3a8a;
          letter-spacing: .06em; font-family: 'Arial', sans-serif;
          margin: 0; line-height: 1.2;
        }
        .cert-org-sub {
          font-size: 11px; color: #6b7280; letter-spacing: .08em;
          font-family: 'Arial', sans-serif; margin: 2px 0 0;
          text-transform: uppercase;
        }

        /* ── divider ────────────────────────────────────────────── */
        .cert-divider {
          height: 2px;
          background: linear-gradient(90deg, transparent, #1d4ed8, transparent);
          margin: 12px 48px;
          opacity: .35;
        }

        /* ── title ──────────────────────────────────────────────── */
        .cert-title {
          text-align: center; padding: 8px 48px 0;
          font-size: 22px; font-weight: 900; letter-spacing: .1em;
          color: #1d4ed8; font-family: 'Arial Black', 'Arial', sans-serif;
          text-transform: uppercase; margin: 0;
        }

        /* ── body text ──────────────────────────────────────────── */
        .cert-body-sm {
          text-align: center; font-size: 14px; color: #6b7280;
          margin: 16px 48px 0; font-family: 'Arial', sans-serif;
        }
        .cert-body-md {
          text-align: center; font-size: 14px; color: #374151;
          margin: 6px 80px 0; line-height: 1.6;
          font-family: 'Arial', sans-serif;
        }

        /* ── student name ───────────────────────────────────────── */
        .cert-student-name {
          text-align: center; font-size: 38px; font-weight: 700;
          color: #111827; margin: 8px 48px 0;
          font-family: 'Georgia', serif; letter-spacing: .02em;
        }

        /* ── course name ────────────────────────────────────────── */
        .cert-course-name {
          text-align: center; font-size: 20px; font-weight: 700;
          color: #1d4ed8; margin: 10px 48px 0;
          font-family: 'Arial', sans-serif;
        }

        /* ── modules ────────────────────────────────────────────── */
        .cert-modules-section {
          margin: 20px 80px 0; text-align: center;
        }
        .cert-modules-label {
          font-size: 13px; font-weight: 700; color: #374151;
          font-family: 'Arial', sans-serif; margin: 0 0 6px;
          text-transform: uppercase; letter-spacing: .07em;
        }
        .cert-modules-list {
          font-size: 13px; color: #6b7280;
          font-family: 'Arial', sans-serif; margin: 0;
          line-height: 1.7;
        }

        /* ── signatures ─────────────────────────────────────────── */
        .cert-signatures {
          display: flex; align-items: flex-end; justify-content: space-between;
          padding: 20px 80px 16px; gap: 24px;
        }
        .cert-sig-block {
          flex: 1; text-align: center;
        }
        .cert-sig-line {
          height: 1.5px; background: #374151; margin: 0 auto 8px; width: 140px;
        }
        .cert-sig-name {
          font-size: 13px; font-weight: 700; color: #111827;
          font-family: 'Arial', sans-serif; margin: 0;
        }
        .cert-sig-role {
          font-size: 11px; color: #6b7280;
          font-family: 'Arial', sans-serif; margin: 2px 0 0;
        }

        /* ── seal ───────────────────────────────────────────────── */
        .cert-seal {
          flex-shrink: 0;
        }
        .cert-seal-inner {
          width: 80px; height: 80px; border-radius: 50%;
          border: 3px solid #1d4ed8; display: flex; flex-direction: column;
          align-items: center; justify-content: center; gap: 4px;
          background: rgba(29,78,216,.05);
        }
        .cert-seal-text {
          font-size: 9px; font-weight: 900; color: #1d4ed8;
          letter-spacing: .15em; font-family: 'Arial', sans-serif;
        }

        /* ── cert id ────────────────────────────────────────────── */
        .cert-id {
          text-align: center; font-size: 10px; color: #9ca3af;
          font-family: 'Arial', sans-serif; margin: 6px 48px 14px;
          letter-spacing: .04em;
        }

        /* ── print styles ───────────────────────────────────────── */
        @media print {
          .no-print { display: none !important; }
          .cert-overlay {
            position: static; background: none;
            padding: 0; backdrop-filter: none;
          }
          .cert-paper {
            box-shadow: none; width: 100%;
            border-radius: 0;
          }
          body > *:not(.cert-overlay) { display: none !important; }
        }
      `}</style>
    </div>
  );
}
