# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm start        # Dev server at http://localhost:3000
npm run build    # Production bundle
```

There is no lint script or test runner configured. Node.js must be on PATH; if `npm` is not found, locate it via `Get-ChildItem "C:\Program Files\nodejs"`.

## Architecture

### Navigation (no react-router)

`src/App.jsx` switches between pages by reading `currentPage` from Zustand. All navigation happens through `useStore().navigate(page, course, topic, section)`. Pages: `"home"` → `HomePage`, `"course"` → `CoursePage`, `"apilab"` → `APILabPage`. The `"practice"` and `"projects"` pages are stubs.

### Zustand Store (`src/store/useStore.js`)

Single store with these domains:
- **Navigation:** `currentPage`, `currentCourse`, `currentTopic`, `activeSectionId`
- **Search/filter:** `searchQuery`, `activeCategory`, `setSearchQuery()`, `setActiveCategory()`
- **Progress:** `progress: { [courseId]: { [topicId]: true } }`, `markTopicDone()`, `getCourseProgress()`
- **Features:** `bookmarks[]`, `notes: { [topicId]: string }`, `aiOpen`, `aiMessages[]`, `sidebarOpen`

Progress is session-only (resets on page reload — no backend persistence).

### Topic Content Registry Pattern

Topic content is spread across 11 data files. `resolveTopicContent(course, section, topicId)` in `CoursePage.jsx` tries all 11 getters with the active section ID, then retries with ~80 legacy section ID fallbacks so old and new section naming both resolve correctly. JVM is special-cased first: returns `JVM_TOPIC` from `courses.js`.

| File | Getter | Covers |
|------|--------|--------|
| `src/data/topics.js` | `getBasicTopicContent` | Java Phase 1 basics |
| `src/data/topicsCore.js` | `getCoreTopicContent` | Core Java, DSA, Spring/SQL intro |
| `src/data/topicsExtended.js` | `getExtendedTopicContent` | kafka, aws, kubernetes, ai-agents |
| `src/data/topicsJavaRoadmap.js` | `getJavaRoadmapContent` | Java roadmap phase1–phase5 |
| `src/data/topicsSpringBoot.js` | `getSpringBootContent` | Spring Boot (original) |
| `src/data/topicsBasicJava.js` | `getBasicJavaContent` | Basic Java content |
| `src/data/topicsCoreJava.js` | `getCoreJavaContent` | Core Java content |
| `src/data/topicsAdvancedJava.js` | `getAdvancedJavaContent` | Advanced Java content |
| `src/data/topicsSpringBootBasics.js` | `getSpringBootBasicsContent` | Spring Boot basics sections |
| `src/data/topicsSpringBootCore.js` | `getSpringBootCoreContent` | Spring Boot core sections |
| `src/data/topicsSpringBootAdvanced.js` | `getSpringBootAdvancedContent` | Spring Boot advanced sections |

**To add a new topic:** add the topic object to any registry file, add its key to that file's registry map, and optionally add a diagram component to `TopicDiagram.jsx`.

### Topic Object Shape

```js
{
  id, title, courseId, section, prev, next,
  introduction,                        // string
  realWorldAnalogy: { title, body },
  conceptSteps: [{ step, title, explanation, code }],  // 3–5 steps
  keyTakeaways: [],
  practiceQuestions: [mcq(...), coding(...)],
  visualNotes?: {                      // optional; enables the Visual Notes tab
    headline: string,
    sections: [{ type, ... }]          // types: definition, comparison, goals, components, flow, realworld, equation, tips
  }
}
```

`VisualNotesPanel.jsx` renders the `visualNotes` data as color-coded cards. Only `JVM_TOPIC` currently has this field populated.

Use the `mcq(id, question, options, answerIndex, explanation)` and `coding(id, question, starterCode, sampleSolution)` helper functions defined at the top of each data file.

### Diagram System (`src/components/diagram/TopicDiagram.jsx`)

`DIAGRAM_REGISTRY` maps `"courseId::topicId"` (no section) to SVG diagram components. All diagrams use a 760×420 SVG viewBox with the shared `Arrow` and `Box` primitives defined at the top of the file. Topics not in the registry get `FallbackDiagram`, which auto-generates a concept map from the topic's `conceptSteps`. The JVM topic bypasses this system and renders `JVMDiagram.jsx` (Three.js / `@react-three/fiber`).

### Styling Conventions

Custom Tailwind tokens defined in `tailwind.config.js`:
- **Dark surface scale:** `surface-900` (#0a0a0f) → `surface-300` (#3a3a5c)
- **Brand indigo:** `brand-400/500/600` centered on #6366f1
- **Accents:** `accent-cyan`, `accent-purple`, `accent-pink`, `accent-green`, `accent-amber`, `accent-red`
- **Gradients as bg-image utilities:** `bg-gradient-brand`, `bg-gradient-cyan`, `bg-gradient-warm`

Custom CSS classes in `src/index.css`: `.glass` / `.glass-strong` (glassmorphism), `.btn-primary`, `.btn-outline`, `.card-hover`, `.sidebar-item`, `.badge-beginner/intermediate/advanced`, `.pill`, `.gradient-text`.

### Course Data (`src/data/courses.js`)

Exports `COURSES` array and `JVM_TOPIC`. The `java-basic` course has 85 topics across 7 sections (phase1–phase5 + projects + interview). All other courses (spring-boot, dsa, sql, kafka, aws, kubernetes, ai-agents) keep their original section IDs (`basics`, `core`, `advanced`, `services`, `trees`, `algorithms`).

### 3D JVM Diagram

`src/components/diagram/JVMDiagram.jsx` uses `@react-three/fiber` Canvas with standard `mesh` + `boxGeometry` + `meshStandardMaterial`. Labels use the `Html` component from `@react-three/drei` (not the `Text` component, which requires font loading). Do not use `RoundedBox` or `Edges` from drei — they caused rendering failures in this project.
