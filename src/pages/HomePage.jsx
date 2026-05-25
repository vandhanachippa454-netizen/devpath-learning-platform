import React, { useMemo } from "react";
import { Search, TrendingUp, Zap, Users, Star, ChevronRight, Code2, BookOpen, Award } from "lucide-react";
import useStore from "../store/useStore";
import { COURSES, CATEGORIES } from "../data/courses";
import CourseCard from "../components/ui/CourseCard";

/* ── Hero stat ────────────────────────────────────────────── */
function Stat({ icon, value, label }) {
  return (
    <div className="flex flex-col items-center gap-1 px-6">
      <div className="text-brand-400 mb-1">{icon}</div>
      <span className="text-2xl font-bold text-white">{value}</span>
      <span className="text-xs text-slate-500">{label}</span>
    </div>
  );
}

/* ── Learning path card ───────────────────────────────────── */
function PathCard({ title, steps, color, icon }) {
  return (
    <div className="glass rounded-2xl p-5 border border-white/5 card-hover">
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-xl`}>
          {icon}
        </div>
        <h4 className="font-semibold text-white">{title}</h4>
      </div>
      <div className="flex items-center gap-1 flex-wrap">
        {steps.map((step, i) => (
          <React.Fragment key={step}>
            <span className="text-xs px-2 py-1 glass rounded-lg border border-white/8 text-slate-400">{step}</span>
            {i < steps.length - 1 && <ChevronRight size={10} className="text-slate-600" />}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

/* ── Main HomePage ────────────────────────────────────────── */
export default function HomePage() {
  const { searchQuery, setSearchQuery, activeCategory, setActiveCategory, navigate } = useStore();

  const filtered = useMemo(() => {
    return COURSES.filter((c) => {
      const matchCat = activeCategory === "All" || c.category === activeCategory;
      const q = searchQuery.toLowerCase();
      const matchQ  = !q ||
        c.title.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [searchQuery, activeCategory]);

  return (
    <div className="min-h-screen bg-surface-900 pt-16">

      {/* ── Ambient background blobs ─────────────────────── */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-brand-600/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute top-1/3 -right-40 w-80 h-80 bg-accent-purple/8 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "2s" }} />
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-accent-cyan/6 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "4s" }} />
      </div>

      <div className="relative max-w-screen-xl mx-auto px-4 py-12 space-y-16">

        {/* ── HERO SECTION ─────────────────────────────── */}
        <section className="text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full border border-brand-500/20 text-sm text-brand-400">
            <Zap size={14} />
            <span>The Ultimate Developer Learning Platform</span>
          </div>

          {/* Headline */}
          <div>
            <h1 className="text-5xl md:text-7xl font-black text-white leading-tight">
              From{" "}
              <span className="gradient-text">Zero</span>
              <br />
              to{" "}
              <span className="gradient-text-warm">Job-Ready</span>
            </h1>
            <p className="mt-4 text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
              Interactive visual learning with 3D diagrams, real-time code execution,
              and AI-powered guidance — designed for complete beginners to advanced developers.
            </p>
          </div>

          {/* CTA buttons */}
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <button
              onClick={() => navigate("course", COURSES[0])}
              className="btn-primary px-8 py-3.5 rounded-2xl font-semibold text-base flex items-center gap-2"
            >
              <BookOpen size={18} />
              Start Free
            </button>
            <button className="btn-outline px-8 py-3.5 rounded-2xl font-semibold text-base flex items-center gap-2">
              <Code2 size={18} />
              View Curriculum
            </button>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-center gap-0 divide-x divide-white/5 flex-wrap">
            <Stat icon={<BookOpen size={18} />}  value="250+"   label="Topics" />
            <Stat icon={<Code2 size={18} />}     value="180+"   label="Code Examples" />
            <Stat icon={<TrendingUp size={18} />} value="3D"    label="Visual Diagrams" />
            <Stat icon={<Award size={18} />}     value="8"      label="Learning Paths" />
            <Stat icon={<Users size={18} />}     value="50K+"   label="Learners" />
          </div>
        </section>

        {/* ── SEARCH & FILTER ──────────────────────────── */}
        <section className="space-y-4">
          {/* Search bar */}
          <div className="relative max-w-2xl mx-auto">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search courses, topics, technologies..."
              className="search-input w-full pl-12 pr-4 py-3.5 rounded-2xl text-base text-slate-200 placeholder-slate-600"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
              >
                ✕
              </button>
            )}
          </div>

          {/* Category pills */}
          <div className="flex gap-2 flex-wrap justify-center">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`pill px-3.5 py-1.5 rounded-full text-sm border transition-all ${
                  activeCategory === cat
                    ? "active text-white border-transparent"
                    : "glass border-white/10 text-slate-400"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* ── COURSE GRID ──────────────────────────────── */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">
              {activeCategory === "All" ? "All Courses" : activeCategory}
              <span className="ml-2 text-sm font-normal text-slate-500">({filtered.length})</span>
            </h2>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Star size={14} className="text-accent-amber" />
              Sorted by popularity
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-20 text-slate-500">
              <Search size={40} className="mx-auto mb-3 opacity-30" />
              <p>No courses match "{searchQuery}"</p>
              <button onClick={() => { setSearchQuery(""); setActiveCategory("All"); }} className="mt-3 text-brand-400 hover:underline text-sm">
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          )}
        </section>

        {/* ── LEARNING PATHS ───────────────────────────── */}
        <section>
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-white">Structured Learning Paths</h2>
            <p className="text-slate-500 mt-2">Follow a curated sequence from beginner to job-ready</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <PathCard
              icon="☕"
              title="Full-Stack Java Developer"
              color="from-orange-500 to-amber-600"
              steps={["Basic Java", "Core Java", "Spring Boot", "Microservices", "Docker", "K8s"]}
            />
            <PathCard
              icon="📊"
              title="Big Data Engineer"
              color="from-yellow-500 to-orange-500"
              steps={["SQL", "Java", "Hadoop", "Spark", "Kafka", "AWS"]}
            />
            <PathCard
              icon="☁️"
              title="Cloud & DevOps Engineer"
              color="from-blue-500 to-cyan-600"
              steps={["Linux", "Docker", "K8s", "AWS", "Azure", "CI/CD"]}
            />
            <PathCard
              icon="🤖"
              title="AI Engineer"
              color="from-pink-500 to-rose-600"
              steps={["Python", "ML Basics", "Deep Learning", "LangChain", "AI Agents", "RAG"]}
            />
          </div>
        </section>

        {/* ── FEATURES HIGHLIGHT ───────────────────────── */}
        <section className="glass rounded-3xl p-8 border border-white/5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "🧊",
                title: "Interactive 3D Diagrams",
                description: "Rotate, zoom, and explore architectural diagrams built with Three.js. Visualize JVM internals, Kafka clusters, and microservice flows.",
                color: "text-accent-cyan",
              },
              {
                icon: "💻",
                title: "Live Code Execution",
                description: "Write and run Java, Python, SQL, and more directly in the browser using Monaco Editor — the same engine that powers VS Code.",
                color: "text-accent-green",
              },
              {
                icon: "🤖",
                title: "AI Learning Assistant",
                description: "Ask questions, get explanations, generate diagrams, and receive code suggestions from the built-in AI tutor powered by the latest models.",
                color: "text-brand-400",
              },
            ].map(({ icon, title, description, color }) => (
              <div key={title} className="text-center space-y-3">
                <span className="text-4xl">{icon}</span>
                <h3 className={`text-lg font-semibold ${color}`}>{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── CTA BANNER ───────────────────────────────── */}
        <section className="relative overflow-hidden rounded-3xl p-10 text-center"
          style={{ background: "linear-gradient(135deg, #1e1b4b, #2d1b4e, #1a2035)" }}>
          <div className="absolute inset-0 opacity-30"
            style={{ background: "radial-gradient(ellipse at 50% 0%, #6366f1 0%, transparent 70%)" }} />
          <div className="relative space-y-4">
            <h2 className="text-3xl font-black text-white">
              Ready to become a developer?
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              Join 50,000+ learners who went from zero experience to landing their first tech job using DevPath.
            </p>
            <button
              onClick={() => navigate("course", COURSES[0])}
              className="btn-primary px-8 py-3.5 rounded-2xl font-semibold text-base inline-flex items-center gap-2 mt-2"
            >
              Get Started — It's Free
              <ChevronRight size={18} />
            </button>
          </div>
        </section>

      </div>
    </div>
  );
}
