import { create } from "zustand";
import { persist } from "zustand/middleware";

const useStore = create(
  persist(
    (set, get) => ({
      // ── Navigation ────────────────────────────────────────────
      currentPage:     "home",
      currentCourse:   null,
      currentTopic:    null,
      activeSectionId: null,

      navigate: (page, course = null, topic = null, section = null) =>
        set({ currentPage: page, currentCourse: course, currentTopic: topic, activeSectionId: section }),

      // ── Search & Filter ───────────────────────────────────────
      searchQuery:    "",
      activeCategory: "All",
      setSearchQuery:    (q) => set({ searchQuery: q }),
      setActiveCategory: (c) => set({ activeCategory: c }),

      // ── Progress ──────────────────────────────────────────────
      progress: {},   // { [courseId]: { [topicId]: true } }
      markTopicDone: (courseId, topicId) =>
        set((s) => ({
          progress: {
            ...s.progress,
            [courseId]: { ...(s.progress[courseId] || {}), [topicId]: true },
          },
        })),

      getCourseProgress: (course) => {
        const done  = get().progress[course.id] || {};
        const total = course.sections.reduce((a, s) => a + s.topics.length, 0);
        const count = Object.keys(done).length;
        return total > 0 ? Math.round((count / total) * 100) : 0;
      },

      // ── Bookmarks ─────────────────────────────────────────────
      bookmarks: [],
      toggleBookmark: (id) =>
        set((s) => ({
          bookmarks: s.bookmarks.includes(id)
            ? s.bookmarks.filter((b) => b !== id)
            : [...s.bookmarks, id],
        })),

      // ── Notes ─────────────────────────────────────────────────
      notes: {},   // { [topicId]: string }
      setNote: (topicId, text) =>
        set((s) => ({ notes: { ...s.notes, [topicId]: text } })),

      // ── AI Assistant ──────────────────────────────────────────
      aiOpen:     false,
      aiMessages: [],
      toggleAI: () => set((s) => ({ aiOpen: !s.aiOpen })),
      addAIMessage: (role, content) =>
        set((s) => ({ aiMessages: [...s.aiMessages, { role, content, id: Date.now() }] })),
      clearAI: () => set({ aiMessages: [] }),

      // ── Sidebar ───────────────────────────────────────────────
      sidebarOpen: true,
      toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),

      // ── Theme ─────────────────────────────────────────────────
      theme: "dark",
    }),
    {
      name: "devpath-store",        // key in localStorage
      partialize: (state) => ({     // only these fields are saved
        progress:  state.progress,
        bookmarks: state.bookmarks,
        notes:     state.notes,
      }),
    }
  )
);

export default useStore;
