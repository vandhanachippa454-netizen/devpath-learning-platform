import React from "react";
import useStore from "./store/useStore";
import Navbar           from "./components/ui/Navbar";
import AIAssistant      from "./components/ui/AIAssistant";
import HomePage         from "./pages/HomePage";
import CoursePage       from "./pages/CoursePage";
import APILabPage       from "./pages/APILabPage";
import CertificatesPage from "./pages/CertificatesPage";

export default function App() {
  const { currentPage } = useStore();

  return (
    <div className="noise">
      <Navbar />

      {currentPage === "home"         && <HomePage />}
      {currentPage === "course"       && <CoursePage />}
      {currentPage === "apilab"       && <APILabPage />}
      {currentPage === "certificates" && <CertificatesPage />}

      {/* Placeholder pages */}
      {currentPage === "practice" && (
        <div className="min-h-screen flex items-center justify-center text-slate-500 pt-16">
          <p className="text-xl">Practice Arena — Coming Soon</p>
        </div>
      )}
      {currentPage === "projects" && (
        <div className="min-h-screen flex items-center justify-center text-slate-500 pt-16">
          <p className="text-xl">Projects Hub — Coming Soon</p>
        </div>
      )}

      {/* Floating AI assistant */}
      <AIAssistant />
    </div>
  );
}
