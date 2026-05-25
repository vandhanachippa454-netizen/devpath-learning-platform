# DevPath Learning Platform — Architecture

## Project Structure

```
learning-platform/
├── public/
│   └── index.html
├── src/
│   ├── App.jsx                        # Root router (page-based, no react-router needed)
│   ├── index.js                       # React entry point
│   ├── index.css                      # Global styles (Tailwind + custom)
│   │
│   ├── store/
│   │   └── useStore.js                # Zustand global state (navigation, progress, notes)
│   │
│   ├── data/
│   │   └── courses.js                 # All course data, topic content, JVM full topic
│   │
│   ├── pages/
│   │   ├── HomePage.jsx               # Search, filters, course grid, learning paths
│   │   └── CoursePage.jsx             # Sidebar + topic content (Learn/Diagram/Code/Practice/Notes)
│   │
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Navbar.jsx             # Fixed top nav with search, AI button, profile
│   │   │   ├── CourseCard.jsx         # Course card with progress, features, difficulty
│   │   │   └── AIAssistant.jsx        # Floating AI chat widget
│   │   │
│   │   ├── editor/
│   │   │   └── CodeEditor.jsx         # Monaco editor + run button + output console
│   │   │
│   │   ├── diagram/
│   │   │   └── JVMDiagram.jsx         # Three.js 3D JVM architecture diagram
│   │   │
│   │   └── practice/
│   │       └── PracticeSection.jsx    # MCQ quiz + coding challenges
│   │
│   └── hooks/                         # Custom React hooks (future: useProgress, useSearch)
│
├── package.json
├── tailwind.config.js
└── ARCHITECTURE.md
```

---

## Component Hierarchy

```
App
├── Navbar
│   ├── Logo (→ home)
│   ├── Search bar
│   ├── Nav links
│   ├── AI button (→ AIAssistant.aiOpen)
│   └── Profile dropdown
│
├── HomePage
│   ├── Hero section (headline + stats + CTAs)
│   ├── Search + CategoryPills (→ Zustand filter state)
│   ├── CourseGrid
│   │   └── CourseCard[] (8 courses)
│   │       ├── Difficulty badge
│   │       ├── Feature pills
│   │       ├── Progress bar
│   │       └── Start Learning CTA
│   ├── LearningPaths (4 career tracks)
│   └── FeatureHighlights + CTA Banner
│
├── CoursePage
│   ├── Sidebar
│   │   ├── CourseHeader (title + progress bar)
│   │   └── SidebarSection[] (Basics/Core/Advanced/Projects/Interview)
│   │       └── SidebarItem[] (topics with done state)
│   └── TopicContent (JVM_TOPIC)
│       ├── TopicHeader (title + bookmark + mark-done)
│       ├── TabBar [Learn | Diagram | Code | Practice | Notes]
│       │
│       ├── [Learn tab]
│       │   ├── Introduction card
│       │   ├── RealWorldAnalogy card
│       │   ├── ConceptSteps (accordion, each with CodeEditor)
│       │   └── KeyTakeaways
│       │
│       ├── [Diagram tab]
│       │   ├── JVMDiagram (Three.js Canvas)
│       │   │   ├── FloatingBox[] (components)
│       │   │   ├── Arrows
│       │   │   ├── Particles
│       │   │   └── OrbitControls
│       │   └── DiagramPrompt card
│       │
│       ├── [Code tab]
│       │   └── CodeEditor[] (per concept step)
│       │       ├── Language selector
│       │       ├── Monaco Editor
│       │       └── Output Console
│       │
│       ├── [Practice tab]
│       │   └── PracticeSection
│       │       ├── MCQ mode (quiz with scoring)
│       │       └── Coding mode (challenge + solution reveal)
│       │
│       └── [Notes tab]
│           └── Textarea (saved to Zustand)
│
└── AIAssistant (floating)
    ├── Chat messages
    ├── Suggestion chips
    └── Input + Send
```

---

## State Management (Zustand)

```js
{
  // Navigation
  currentPage: "home" | "course" | "topic",
  currentCourse: CourseObject | null,
  currentTopic: TopicObject | null,
  navigate(page, course, topic),

  // Search & Filters
  searchQuery: string,
  activeCategory: string,

  // Progress (persists per session)
  progress: { [courseId]: { [topicId]: true } },
  markTopicDone(courseId, topicId),
  getCourseProgress(course) → number (0-100),

  // Features
  bookmarks: string[],
  notes: { [topicId]: string },
  aiOpen: boolean,
  aiMessages: Message[],
}
```

---

## Page Navigation Flow

```
Home
  └── [Click "Start Learning"] → CoursePage
        ├── Sidebar topic click → Topic content renders
        │     ├── [Learn tab]    → Step-by-step explanation
        │     ├── [Diagram tab]  → 3D visualization
        │     ├── [Code tab]     → Monaco editor + run
        │     ├── [Practice tab] → MCQ + coding
        │     └── [Notes tab]    → Personal notes
        └── [Next →] → Next topic in sequence
```

---

## Tech Stack

| Layer       | Technology                          | Purpose                          |
|-------------|-------------------------------------|----------------------------------|
| Frontend    | React 18 + Tailwind CSS             | UI framework + styling           |
| 3D          | Three.js + @react-three/fiber       | JVM/architecture diagrams        |
| Code Editor | @monaco-editor/react                | VS Code-like in-browser editor   |
| State       | Zustand                             | Global app state                 |
| Animation   | Framer Motion + CSS animations      | Smooth transitions               |
| Icons       | Lucide React                        | Consistent icon set              |
| Backend     | Spring Boot (Java)                  | REST API + code execution        |
| Database    | PostgreSQL                          | Courses, users, progress         |
| Auth        | JWT (Spring Security)               | Secure sessions                  |
| Deployment  | Docker + Kubernetes                 | Container orchestration          |

---

## Backend API Design (Spring Boot)

### Endpoints

```
GET  /api/courses                    → List all courses
GET  /api/courses/{id}               → Course detail + sections
GET  /api/courses/{id}/topics/{tid}  → Full topic content
POST /api/progress                   → Save topic completion
GET  /api/progress/{userId}          → User progress summary
POST /api/run-code                   → Execute code (Java sandbox)
GET  /api/search?q=                  → Full-text search
POST /api/ai/chat                    → AI assistant proxy
```

### PostgreSQL Schema (simplified)

```sql
-- Users
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Courses
CREATE TABLE courses (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT,
  difficulty TEXT,
  description TEXT
);

-- Topics
CREATE TABLE topics (
  id TEXT PRIMARY KEY,
  course_id TEXT REFERENCES courses(id),
  section_id TEXT,
  title TEXT,
  order_index INT,
  content JSONB  -- stores all structured content
);

-- Progress
CREATE TABLE user_progress (
  user_id UUID REFERENCES users(id),
  topic_id TEXT REFERENCES topics(id),
  completed_at TIMESTAMPTZ DEFAULT now(),
  PRIMARY KEY (user_id, topic_id)
);

-- Notes
CREATE TABLE user_notes (
  user_id UUID REFERENCES users(id),
  topic_id TEXT REFERENCES topics(id),
  content TEXT,
  updated_at TIMESTAMPTZ DEFAULT now(),
  PRIMARY KEY (user_id, topic_id)
);
```

---

## Scalability Plan

### Phase 1 (Current — MVP)
- 8 courses, static data in JS
- Client-side code execution simulation
- No auth, local state only

### Phase 2 (API Integration)
- Spring Boot REST API
- PostgreSQL for persistence
- Real code execution via Docker sandbox
- JWT authentication

### Phase 3 (Scale)
- CDN-delivered content (S3 + CloudFront)
- Redis caching for course content
- WebSocket for real-time features
- Kubernetes deployment with HPA

### Phase 4 (AI Features)
- Real AI assistant (Claude/GPT API)
- Auto-generate 3D diagram prompts
- Personalized learning path recommendations
- Automated practice question generation

---

## Getting Started

```bash
# Install dependencies
cd learning-platform
npm install

# Start development server
npm start

# Open in browser
http://localhost:3000
```

### Environment Variables

```env
REACT_APP_API_URL=http://localhost:8080
REACT_APP_AI_API_KEY=your_key_here
```
