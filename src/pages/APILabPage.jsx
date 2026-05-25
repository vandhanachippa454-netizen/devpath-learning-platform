import React, { useState, useRef, useCallback } from "react";
import {
  Send, Plus, Trash2, Copy, Check, ChevronDown, ChevronRight,
  Play, Clock, Database, Globe, Code2, BookOpen, Terminal,
  Zap, CheckCircle2, AlertCircle, Info, ExternalLink, RefreshCw,
  Download, Upload, Search, Settings, X, Save
} from "lucide-react";

/* ── API base URL — set REACT_APP_API_URL env var for production ── */
const API_BASE = (process.env.REACT_APP_API_URL || "http://localhost:8080").replace(/\/$/, "");

/* ── Constants ─────────────────────────────────────────────────── */
const METHODS = ["GET", "POST", "PUT", "DELETE", "PATCH"];
const METHOD_COLORS = {
  GET: "text-accent-green",
  POST: "text-accent-cyan",
  PUT: "text-accent-amber",
  DELETE: "text-accent-red",
  PATCH: "text-accent-purple",
};
const METHOD_BG = {
  GET: "bg-accent-green/10 border-accent-green/30",
  POST: "bg-accent-cyan/10 border-accent-cyan/30",
  PUT: "bg-amber-500/10 border-amber-500/30",
  DELETE: "bg-accent-red/10 border-accent-red/30",
  PATCH: "bg-purple-500/10 border-purple-500/30",
};

const SAMPLE_COLLECTION = [
  {
    id: "col-health",
    name: "Health Check",
    method: "GET",
    url: `${API_BASE}/api/health`,
    headers: [],
    params: [],
    body: "",
    description: "Check if the API server is running",
  },
  {
    id: "col-list",
    name: "Get All Products",
    method: "GET",
    url: `${API_BASE}/api/products`,
    headers: [],
    params: [],
    body: "",
    description: "Retrieve all products from the database",
  },
  {
    id: "col-get-one",
    name: "Get Product by ID",
    method: "GET",
    url: `${API_BASE}/api/products/1`,
    headers: [],
    params: [],
    body: "",
    description: "Retrieve a single product by its ID",
  },
  {
    id: "col-create",
    name: "Create Product",
    method: "POST",
    url: `${API_BASE}/api/products`,
    headers: [{ key: "Content-Type", value: "application/json", enabled: true }],
    params: [],
    body: JSON.stringify({
      name: "New Spring Boot Course",
      price: 89.99,
      category: "Technology",
      stock: 50,
      description: "Learn Spring Boot from scratch to enterprise level",
    }, null, 2),
    description: "Create a new product with JSON body",
  },
  {
    id: "col-update",
    name: "Update Product",
    method: "PUT",
    url: `${API_BASE}/api/products/1`,
    headers: [{ key: "Content-Type", value: "application/json", enabled: true }],
    params: [],
    body: JSON.stringify({
      name: "Spring Boot Mastery (Updated)",
      price: 79.99,
      category: "Technology",
      stock: 200,
      description: "Updated Spring Boot mastery course",
    }, null, 2),
    description: "Update an existing product",
  },
  {
    id: "col-delete",
    name: "Delete Product",
    method: "DELETE",
    url: `${API_BASE}/api/products/1`,
    headers: [],
    params: [],
    body: "",
    description: "Delete a product by its ID",
  },
  {
    id: "col-search",
    name: "Search Products",
    method: "GET",
    url: `${API_BASE}/api/products/search`,
    headers: [],
    params: [
      { key: "name", value: "Spring", enabled: true },
      { key: "category", value: "Technology", enabled: true },
    ],
    body: "",
    description: "Search products by name, category, price range",
  },
  {
    id: "col-categories",
    name: "Get Categories",
    method: "GET",
    url: `${API_BASE}/api/products/categories`,
    headers: [],
    params: [],
    body: "",
    description: "Get all unique product categories",
  },
];

/* ── Mock Data ─────────────────────────────────────────────────── */
const MOCK_PRODUCTS = [
  { id: 1, name: "Spring Boot Mastery", price: 89.99, category: "Technology", stock: 150, description: "Complete Spring Boot guide from basics to enterprise microservices", createdAt: "2024-01-01T00:00:00", updatedAt: "2024-01-01T00:00:00" },
  { id: 2, name: "Java 21 Fundamentals", price: 79.99, category: "Technology", stock: 200, description: "Modern Java programming with records, sealed classes, and virtual threads", createdAt: "2024-01-01T00:00:00", updatedAt: "2024-01-01T00:00:00" },
  { id: 3, name: "React 18 Deep Dive", price: 94.99, category: "Technology", stock: 120, description: "Build modern React applications with hooks, context, and server components", createdAt: "2024-01-01T00:00:00", updatedAt: "2024-01-01T00:00:00" },
  { id: 4, name: "Docker & Kubernetes", price: 109.99, category: "DevOps", stock: 80, description: "Container orchestration from development to production deployment", createdAt: "2024-01-01T00:00:00", updatedAt: "2024-01-01T00:00:00" },
  { id: 5, name: "AWS Solutions Architect", price: 129.99, category: "Cloud", stock: 60, description: "Prepare for AWS Solutions Architect certification exam", createdAt: "2024-01-01T00:00:00", updatedAt: "2024-01-01T00:00:00" },
  { id: 6, name: "System Design Interview", price: 74.99, category: "Career", stock: 300, description: "Ace system design interviews at top tech companies", createdAt: "2024-01-01T00:00:00", updatedAt: "2024-01-01T00:00:00" },
  { id: 7, name: "Apache Kafka Streaming", price: 99.99, category: "Technology", stock: 90, description: "Real-time event streaming with Apache Kafka and Spring Boot", createdAt: "2024-01-01T00:00:00", updatedAt: "2024-01-01T00:00:00" },
  { id: 8, name: "PostgreSQL Advanced", price: 69.99, category: "Database", stock: 110, description: "Advanced PostgreSQL techniques: indexing, partitioning, and optimization", createdAt: "2024-01-01T00:00:00", updatedAt: "2024-01-01T00:00:00" },
  { id: 9, name: "Clean Code Principles", price: 49.99, category: "Software Engineering", stock: 400, description: "Write maintainable, readable code following SOLID principles", createdAt: "2024-01-01T00:00:00", updatedAt: "2024-01-01T00:00:00" },
  { id: 10, name: "Microservices Patterns", price: 119.99, category: "Architecture", stock: 70, description: "Design and implement production-ready microservices architectures", createdAt: "2024-01-01T00:00:00", updatedAt: "2024-01-01T00:00:00" },
];

function getMockResponse(method, url, body) {
  let pathname = "";
  let searchParams = {};
  try {
    const u = new URL(url);
    pathname = u.pathname;
    u.searchParams.forEach((v, k) => { searchParams[k] = v; });
  } catch {
    pathname = url.split("?")[0];
  }

  if (pathname === "/api/health") {
    return { status: 200, body: { status: "UP", service: "DevPath Sample API (Mock)", version: "1.0.0", timestamp: new Date().toISOString(), database: "Mock Data — start Docker for real data" } };
  }

  if (pathname === "/api/products/categories") {
    const cats = [...new Set(MOCK_PRODUCTS.map(p => p.category))].sort();
    return { status: 200, body: { success: true, message: "Categories retrieved", data: cats } };
  }

  if (pathname === "/api/products/search") {
    let results = [...MOCK_PRODUCTS];
    if (searchParams.name) results = results.filter(p => p.name.toLowerCase().includes(searchParams.name.toLowerCase()));
    if (searchParams.category) results = results.filter(p => p.category.toLowerCase() === searchParams.category.toLowerCase());
    if (searchParams.minPrice) results = results.filter(p => p.price >= parseFloat(searchParams.minPrice));
    if (searchParams.maxPrice) results = results.filter(p => p.price <= parseFloat(searchParams.maxPrice));
    return { status: 200, body: { success: true, message: `Found ${results.length} matching products`, data: results } };
  }

  const idMatch = pathname.match(/\/api\/products\/(\d+)$/);
  if (idMatch) {
    const id = parseInt(idMatch[1]);
    if (method === "GET") {
      const found = MOCK_PRODUCTS.find(p => p.id === id);
      if (found) return { status: 200, body: { success: true, message: "Product found", data: found } };
      return { status: 404, body: { success: false, message: `Product not found with id: ${id}`, data: null } };
    }
    if (method === "PUT") {
      let reqBody = {};
      try { reqBody = JSON.parse(body); } catch {}
      return { status: 200, body: { success: true, message: "Product updated successfully", data: { id, ...reqBody, updatedAt: new Date().toISOString() } } };
    }
    if (method === "DELETE") {
      const exists = MOCK_PRODUCTS.some(p => p.id === id);
      if (exists) return { status: 200, body: { success: true, message: "Product deleted successfully", data: null } };
      return { status: 404, body: { success: false, message: `Product not found with id: ${id}`, data: null } };
    }
  }

  if (pathname === "/api/products") {
    if (method === "GET") {
      return { status: 200, body: { success: true, message: `Found ${MOCK_PRODUCTS.length} products`, data: MOCK_PRODUCTS } };
    }
    if (method === "POST") {
      let reqBody = {};
      try { reqBody = JSON.parse(body); } catch {}
      if (!reqBody.name || !reqBody.price || !reqBody.category) {
        return { status: 400, body: { success: false, message: "Validation failed", errors: { name: !reqBody.name ? "Name is required" : undefined, price: !reqBody.price ? "Price is required" : undefined, category: !reqBody.category ? "Category is required" : undefined } } };
      }
      const newId = Math.floor(Math.random() * 900) + 100;
      return { status: 201, body: { success: true, message: "Product created successfully", data: { id: newId, ...reqBody, stock: reqBody.stock || 0, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() } } };
    }
  }

  return { status: 404, body: { success: false, message: `No mock available for ${method} ${pathname}`, data: null } };
}

const API_DOCS = [
  {
    method: "GET",
    path: "/api/health",
    description: "Check API server health status",
    params: [],
    requestBody: null,
    response: {
      "200 OK": { status: "UP", service: "DevPath Sample API", version: "1.0.0", timestamp: "...", database: "H2 In-Memory" },
    },
  },
  {
    method: "GET",
    path: "/api/products",
    description: "Retrieve all products in the catalog",
    params: [],
    requestBody: null,
    response: {
      "200 OK": { success: true, message: "Found 10 products", data: [{ id: 1, name: "...", price: 89.99, category: "Technology", stock: 150 }] },
    },
  },
  {
    method: "GET",
    path: "/api/products/{id}",
    description: "Get a single product by its numeric ID",
    params: [{ name: "id", type: "Long", required: true, description: "Product ID" }],
    requestBody: null,
    response: {
      "200 OK": { success: true, message: "Product found", data: { id: 1, name: "Spring Boot Mastery" } },
      "404 Not Found": { success: false, message: "Product not found with id: 99" },
    },
  },
  {
    method: "POST",
    path: "/api/products",
    description: "Create a new product. All fields except description are required.",
    params: [],
    requestBody: { name: "string (required, 2-100 chars)", price: "number (required, > 0)", category: "string (required)", stock: "integer (optional, >= 0)", description: "string (optional, max 500)" },
    response: {
      "201 Created": { success: true, message: "Product created successfully", data: { id: 11, name: "..." } },
      "400 Bad Request": { success: false, message: "Validation failed", errors: { name: "Name is required" } },
    },
  },
  {
    method: "PUT",
    path: "/api/products/{id}",
    description: "Update an existing product. All fields in body will be updated.",
    params: [{ name: "id", type: "Long", required: true, description: "Product ID to update" }],
    requestBody: { name: "string", price: "number", category: "string", stock: "integer", description: "string" },
    response: {
      "200 OK": { success: true, message: "Product updated successfully", data: { id: 1, name: "Updated Name" } },
      "404 Not Found": { success: false, message: "Product not found with id: 99" },
    },
  },
  {
    method: "DELETE",
    path: "/api/products/{id}",
    description: "Permanently delete a product by ID",
    params: [{ name: "id", type: "Long", required: true, description: "Product ID to delete" }],
    requestBody: null,
    response: {
      "200 OK": { success: true, message: "Product deleted successfully" },
      "404 Not Found": { success: false, message: "Product not found with id: 99" },
    },
  },
  {
    method: "GET",
    path: "/api/products/search",
    description: "Search products with optional filters. All parameters are optional.",
    params: [
      { name: "name", type: "String", required: false, description: "Partial name match (case-insensitive)" },
      { name: "category", type: "String", required: false, description: "Exact category match" },
      { name: "minPrice", type: "Double", required: false, description: "Minimum price filter" },
      { name: "maxPrice", type: "Double", required: false, description: "Maximum price filter" },
    ],
    requestBody: null,
    response: {
      "200 OK": { success: true, message: "Found 3 matching products", data: [] },
    },
  },
  {
    method: "GET",
    path: "/api/products/categories",
    description: "Get a list of all distinct product categories",
    params: [],
    requestBody: null,
    response: {
      "200 OK": { success: true, message: "Categories retrieved", data: ["Architecture", "Career", "Cloud", "Database", "DevOps", "Software Engineering", "Technology"] },
    },
  },
];

/* ── Helpers ───────────────────────────────────────────────────── */
function formatBytes(bytes) {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(2) + " MB";
}

function formatJson(str) {
  try {
    return JSON.stringify(JSON.parse(str), null, 2);
  } catch {
    return str;
  }
}

function getStatusColor(status) {
  if (!status) return "text-slate-400";
  if (status >= 200 && status < 300) return "text-accent-green";
  if (status >= 300 && status < 400) return "text-accent-cyan";
  if (status >= 400 && status < 500) return "text-accent-amber";
  return "text-accent-red";
}

function getStatusBg(status) {
  if (!status) return "bg-slate-700/50";
  if (status >= 200 && status < 300) return "bg-accent-green/10 border-accent-green/30";
  if (status >= 300 && status < 400) return "bg-cyan-500/10 border-cyan-500/30";
  if (status >= 400 && status < 500) return "bg-amber-500/10 border-amber-500/30";
  return "bg-red-500/10 border-red-500/30";
}

/* ── JSON Highlighter ──────────────────────────────────────────── */
function JsonHighlighter({ json }) {
  if (!json) return null;
  const highlighted = json
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(
      /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,
      (match) => {
        let cls = "text-accent-cyan"; // number
        if (/^"/.test(match)) {
          if (/:$/.test(match)) cls = "text-brand-400"; // key
          else cls = "text-accent-green"; // string value
        } else if (/true|false/.test(match)) cls = "text-accent-purple";
        else if (/null/.test(match)) cls = "text-slate-500";
        return `<span class="${cls}">${match}</span>`;
      }
    );
  return (
    <pre
      className="text-sm font-mono leading-relaxed text-slate-300 whitespace-pre-wrap break-words"
      dangerouslySetInnerHTML={{ __html: highlighted }}
    />
  );
}

/* ── KeyValueEditor ────────────────────────────────────────────── */
function KeyValueEditor({ rows, onChange, placeholder }) {
  const addRow = () => onChange([...rows, { key: "", value: "", enabled: true }]);
  const removeRow = (i) => onChange(rows.filter((_, idx) => idx !== i));
  const updateRow = (i, field, val) => {
    const next = rows.map((r, idx) => idx === i ? { ...r, [field]: val } : r);
    onChange(next);
  };

  return (
    <div className="space-y-2">
      {rows.map((row, i) => (
        <div key={i} className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={row.enabled}
            onChange={(e) => updateRow(i, "enabled", e.target.checked)}
            className="w-3.5 h-3.5 accent-indigo-500 shrink-0"
          />
          <input
            value={row.key}
            onChange={(e) => updateRow(i, "key", e.target.value)}
            placeholder={placeholder ? `${placeholder} key` : "Key"}
            className="flex-1 bg-surface-800 border border-surface-700 rounded-lg px-3 py-1.5 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-brand-500"
          />
          <input
            value={row.value}
            onChange={(e) => updateRow(i, "value", e.target.value)}
            placeholder={placeholder ? `${placeholder} value` : "Value"}
            className="flex-1 bg-surface-800 border border-surface-700 rounded-lg px-3 py-1.5 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-brand-500"
          />
          <button
            onClick={() => removeRow(i)}
            className="p-1.5 rounded-lg hover:bg-red-500/10 text-slate-600 hover:text-accent-red transition-colors shrink-0"
          >
            <X size={14} />
          </button>
        </div>
      ))}
      <button
        onClick={addRow}
        className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-brand-400 transition-colors"
      >
        <Plus size={13} />
        Add {placeholder || "row"}
      </button>
    </div>
  );
}

/* ── Method Badge ──────────────────────────────────────────────── */
function MethodBadge({ method, size = "sm" }) {
  const textSize = size === "xs" ? "text-xs" : "text-xs";
  return (
    <span className={`inline-block px-2 py-0.5 rounded font-bold border ${textSize} ${METHOD_BG[method] || "bg-slate-700/50 border-slate-600"} ${METHOD_COLORS[method] || "text-slate-400"}`}>
      {method}
    </span>
  );
}

/* ── Collection Panel ──────────────────────────────────────────── */
function CollectionPanel({ onSelect, history }) {
  const [activeTab, setActiveTab] = useState("collection");
  const [searchQ, setSearchQ] = useState("");

  const filtered = SAMPLE_COLLECTION.filter(r =>
    r.name.toLowerCase().includes(searchQ.toLowerCase()) ||
    r.url.toLowerCase().includes(searchQ.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full">
      <div className="flex border-b border-white/5 shrink-0">
        {["collection", "history"].map(t => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className={`flex-1 py-2.5 text-xs font-medium capitalize transition-colors ${
              activeTab === t
                ? "text-brand-400 border-b border-brand-500"
                : "text-slate-500 hover:text-slate-300"
            }`}
          >
            {t === "collection" ? "Sample API" : "History"}
          </button>
        ))}
      </div>

      {activeTab === "collection" && (
        <div className="flex flex-col flex-1 min-h-0">
          <div className="p-2 shrink-0">
            <div className="relative">
              <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-600" />
              <input
                value={searchQ}
                onChange={e => setSearchQ(e.target.value)}
                placeholder="Search requests..."
                className="w-full pl-7 pr-3 py-1.5 text-xs bg-surface-800 border border-surface-700 rounded-lg text-slate-300 placeholder-slate-600 focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto px-2 pb-2 space-y-1">
            <p className="text-xs text-slate-600 px-1 py-1 font-medium">Spring Boot Product API</p>
            {filtered.map(req => (
              <button
                key={req.id}
                onClick={() => onSelect(req)}
                className="w-full text-left p-2.5 rounded-lg hover:bg-white/5 transition-colors group"
              >
                <div className="flex items-center gap-2 mb-0.5">
                  <MethodBadge method={req.method} size="xs" />
                  <span className="text-xs text-slate-300 group-hover:text-white truncate flex-1">
                    {req.name}
                  </span>
                </div>
                <p className="text-xs text-slate-600 truncate pl-1">{req.description}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {activeTab === "history" && (
        <div className="flex-1 overflow-y-auto px-2 py-2 space-y-1">
          {history.length === 0 ? (
            <div className="text-center py-8">
              <Clock size={24} className="text-slate-700 mx-auto mb-2" />
              <p className="text-xs text-slate-600">No requests yet</p>
            </div>
          ) : (
            history.slice().reverse().map((h, i) => (
              <button
                key={i}
                onClick={() => onSelect({ method: h.method, url: h.url, headers: [], params: [], body: "" })}
                className="w-full text-left p-2.5 rounded-lg hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center gap-2 mb-0.5">
                  <MethodBadge method={h.method} size="xs" />
                  <span className={`text-xs font-mono ${getStatusColor(h.status)}`}>{h.status}</span>
                  <span className="text-xs text-slate-600 ml-auto">{h.duration}ms</span>
                </div>
                <p className="text-xs text-slate-500 truncate">{h.url}</p>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}

/* ── API Docs Panel ────────────────────────────────────────────── */
function ApiDocsPanel({ onTryIt }) {
  const [expandedIdx, setExpandedIdx] = useState(null);

  return (
    <div className="h-full overflow-y-auto">
      <div className="p-6">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-white mb-1">API Reference</h2>
          <p className="text-sm text-slate-400">
            DevPath Sample API — Spring Boot 3.3 + H2 Database running at{" "}
            <code className="text-brand-400 bg-brand-500/10 px-1.5 py-0.5 rounded text-xs">{API_BASE}</code>
          </p>
        </div>

        <div className="space-y-2">
          {API_DOCS.map((endpoint, idx) => (
            <div key={idx} className="rounded-xl border border-white/5 overflow-hidden">
              <button
                onClick={() => setExpandedIdx(expandedIdx === idx ? null : idx)}
                className="w-full flex items-center gap-3 p-4 hover:bg-white/3 transition-colors text-left"
              >
                <MethodBadge method={endpoint.method} />
                <code className="text-sm text-white font-mono flex-1">{endpoint.path}</code>
                <span className="text-xs text-slate-500 hidden sm:block">{endpoint.description}</span>
                {expandedIdx === idx ? <ChevronDown size={16} className="text-slate-500 shrink-0" /> : <ChevronRight size={16} className="text-slate-500 shrink-0" />}
              </button>

              {expandedIdx === idx && (
                <div className="border-t border-white/5 p-4 bg-surface-900/50 space-y-4">
                  <p className="text-sm text-slate-300">{endpoint.description}</p>

                  {endpoint.params.length > 0 && (
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Parameters</p>
                      <div className="space-y-2">
                        {endpoint.params.map((p, pi) => (
                          <div key={pi} className="flex items-start gap-3 p-2.5 bg-surface-800 rounded-lg">
                            <code className="text-brand-400 text-xs font-mono shrink-0">{p.name}</code>
                            <span className="text-xs text-slate-600">{p.type}</span>
                            {p.required && <span className="text-xs text-accent-red">required</span>}
                            <span className="text-xs text-slate-400 flex-1">{p.description}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {endpoint.requestBody && (
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Request Body</p>
                      <div className="bg-surface-800 rounded-lg p-3">
                        <JsonHighlighter json={JSON.stringify(endpoint.requestBody, null, 2)} />
                      </div>
                    </div>
                  )}

                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Responses</p>
                    <div className="space-y-2">
                      {Object.entries(endpoint.response).map(([code, body]) => (
                        <div key={code}>
                          <span className={`text-xs font-mono font-bold ${code.startsWith("2") ? "text-accent-green" : code.startsWith("4") ? "text-accent-amber" : "text-accent-red"}`}>{code}</span>
                          <div className="mt-1 bg-surface-800 rounded-lg p-3">
                            <JsonHighlighter json={JSON.stringify(body, null, 2)} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      const sample = SAMPLE_COLLECTION.find(
                        s => s.method === endpoint.method && s.url.endsWith(endpoint.path.replace(/{id}/, "1"))
                      ) || { method: endpoint.method, url: `${API_BASE}${endpoint.path.replace(/{id}/, "1")}`, headers: [], params: [], body: "" };
                      onTryIt(sample);
                    }}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-500/20 text-brand-400 border border-brand-500/30 hover:bg-brand-500/30 transition-colors text-sm font-medium"
                  >
                    <Play size={14} />
                    Try it in API Tester
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Setup Panel ───────────────────────────────────────────────── */
function SetupPanel() {
  const [copied, setCopied] = useState("");
  const copy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(""), 2000);
  };

  const CodeBlock = ({ id, code, lang }) => (
    <div className="relative">
      <pre className="bg-surface-900 border border-white/5 rounded-xl p-4 text-sm font-mono text-slate-300 overflow-x-auto">
        {code}
      </pre>
      <button
        onClick={() => copy(code, id)}
        className="absolute top-2 right-2 p-1.5 rounded-lg hover:bg-white/10 text-slate-500 hover:text-white transition-colors"
      >
        {copied === id ? <Check size={14} className="text-accent-green" /> : <Copy size={14} />}
      </button>
    </div>
  );

  return (
    <div className="h-full overflow-y-auto">
      <div className="p-6 max-w-3xl mx-auto space-y-8">
        <div>
          <h2 className="text-xl font-bold text-white mb-1">Spring Boot API Setup</h2>
          <p className="text-sm text-slate-400">Get the sample backend running in 3 steps so you can test APIs from the API Tester tab.</p>
        </div>

        {/* Prerequisites */}
        <div className="glass rounded-2xl p-5">
          <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
            <CheckCircle2 size={18} className="text-accent-green" />
            Prerequisites
          </h3>
          <div className="space-y-2">
            {[
              { name: "Java 21+", check: "java -version" },
              { name: "Maven 3.8+", check: "mvn -version" },
            ].map(({ name, check }) => (
              <div key={name} className="flex items-center gap-3 p-3 bg-surface-800 rounded-lg">
                <span className="text-sm text-slate-300 flex-1">{name}</span>
                <code className="text-xs text-brand-400 bg-brand-500/10 px-2 py-1 rounded">{check}</code>
              </div>
            ))}
          </div>
        </div>

        {/* Step 1 */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-full bg-brand-500/20 border border-brand-500/40 flex items-center justify-center shrink-0">
              <span className="text-xs font-bold text-brand-400">1</span>
            </div>
            <h3 className="font-semibold text-white">Navigate to the API project</h3>
          </div>
          <CodeBlock id="step1" code={`# Primary: Docker (recommended — no Java/Node install needed)\ndocker-compose up`} />
        </div>

        {/* Step 2 */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-full bg-brand-500/20 border border-brand-500/40 flex items-center justify-center shrink-0">
              <span className="text-xs font-bold text-brand-400">2</span>
            </div>
            <h3 className="font-semibold text-white">Start the Spring Boot server</h3>
          </div>
          <CodeBlock id="step2" code={`# Alternative: Run services separately (requires Java 21 + Maven + Node)\nnpm run dev`} />
          <p className="text-xs text-slate-500 pl-1">
            First run downloads ~50MB of Maven dependencies. Subsequent runs start in ~3 seconds.
          </p>
        </div>

        {/* Step 3 */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-full bg-accent-green/20 border border-accent-green/40 flex items-center justify-center shrink-0">
              <span className="text-xs font-bold text-accent-green">3</span>
            </div>
            <h3 className="font-semibold text-white">Verify it's running</h3>
          </div>
          <CodeBlock id="step3" code={`curl ${API_BASE}/api/health`} />
          <div className="bg-accent-green/5 border border-accent-green/20 rounded-xl p-4">
            <p className="text-xs text-accent-green font-medium mb-2">Expected response:</p>
            <JsonHighlighter json={JSON.stringify({ status: "UP", service: "DevPath Sample API", version: "1.0.0", database: "H2 In-Memory" }, null, 2)} />
          </div>
        </div>

        {/* Useful URLs */}
        <div className="glass rounded-2xl p-5">
          <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
            <Globe size={18} className="text-brand-400" />
            Useful URLs
          </h3>
          <div className="space-y-2">
            {[
              { label: "API Base URL",        url: `${API_BASE}/api` },
              { label: "Swagger UI",          url: `${API_BASE}/swagger-ui.html` },
              { label: "OpenAPI JSON",        url: `${API_BASE}/api-docs` },
              { label: "H2 Database Console", url: `${API_BASE}/h2-console` },
            ].map(({ label, url }) => (
              <div key={url} className="flex items-center justify-between gap-3 p-3 bg-surface-800 rounded-lg">
                <span className="text-sm text-slate-400">{label}</span>
                <div className="flex items-center gap-2">
                  <code className="text-xs text-brand-400">{url}</code>
                  <button
                    onClick={() => copy(url, url)}
                    className="p-1 rounded hover:bg-white/10 text-slate-600 hover:text-white transition-colors"
                  >
                    {copied === url ? <Check size={12} className="text-accent-green" /> : <Copy size={12} />}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Project structure */}
        <div className="glass rounded-2xl p-5">
          <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
            <Code2 size={18} className="text-accent-cyan" />
            Project Structure
          </h3>
          <pre className="text-xs font-mono text-slate-400 leading-relaxed">
{`spring-api/
├── pom.xml                          # Maven dependencies
└── src/main/
    ├── java/com/devpath/api/
    │   ├── DevPathApiApplication.java   # Entry point
    │   ├── config/
    │   │   ├── CorsConfig.java          # CORS for localhost:3000
    │   │   └── OpenApiConfig.java       # Swagger config
    │   ├── controller/
    │   │   ├── ProductController.java   # REST endpoints
    │   │   └── HealthController.java    # Health check
    │   ├── model/Product.java           # JPA entity
    │   ├── dto/
    │   │   ├── ProductRequest.java      # Validated request DTO
    │   │   └── ApiResponse.java         # Standard response wrapper
    │   ├── repository/ProductRepository.java  # JPA queries
    │   ├── service/ProductService.java  # Business logic
    │   └── exception/GlobalExceptionHandler.java
    └── resources/
        ├── application.properties       # H2, port, Swagger config
        └── data.sql                     # 10 seed products`}
          </pre>
        </div>
      </div>
    </div>
  );
}

/* ── Main APILabPage ────────────────────────────────────────────── */
export default function APILabPage() {
  const [mainTab, setMainTab] = useState("tester");
  const [method, setMethod] = useState("GET");
  const [url, setUrl] = useState(`${API_BASE}/api/health`);
  const [reqTab, setReqTab] = useState("params");
  const [params, setParams] = useState([]);
  const [headers, setHeaders] = useState([{ key: "Accept", value: "application/json", enabled: true }]);
  const [bodyContent, setBodyContent] = useState("");
  const [bodyType, setBodyType] = useState("json");
  const [sending, setSending] = useState(false);
  const [response, setResponse] = useState(null);
  const [resTab, setResTab] = useState("body");
  const [resView, setResView] = useState("pretty");
  const [history, setHistory] = useState([]);
  const [copiedRes, setCopiedRes] = useState(false);
  const [methodOpen, setMethodOpen] = useState(false);
  const [serverOnline, setServerOnline] = useState(null); // null=checking, true=online, false=offline
  const [mockMode, setMockMode] = useState(false);
  const methodRef = useRef(null);

  const buildUrl = useCallback(() => {
    const activeParams = params.filter(p => p.enabled && p.key.trim());
    if (activeParams.length === 0) return url;
    try {
      const u = new URL(url);
      activeParams.forEach(p => u.searchParams.set(p.key, p.value));
      return u.toString();
    } catch {
      const qs = activeParams.map(p => `${encodeURIComponent(p.key)}=${encodeURIComponent(p.value)}`).join("&");
      return url + (url.includes("?") ? "&" : "?") + qs;
    }
  }, [url, params]);

  // Poll Spring Boot health every 5s
  React.useEffect(() => {
    const check = async () => {
      try {
        const ctrl = new AbortController();
        const t = setTimeout(() => ctrl.abort(), 2500);
        const res = await fetch(`${API_BASE}/api/health`, { signal: ctrl.signal });
        clearTimeout(t);
        setServerOnline(res.ok);
      } catch {
        setServerOnline(false);
      }
    };
    check();
    const iv = setInterval(check, 5000);
    return () => clearInterval(iv);
  }, []);

  const sendRequest = async () => {
    setSending(true);
    setResponse(null);
    const start = performance.now();
    const finalUrl = buildUrl();

    // Mock mode — return simulated responses without hitting the real server
    if (mockMode) {
      await new Promise(r => setTimeout(r, 150 + Math.random() * 350));
      const mock = getMockResponse(method, finalUrl, bodyContent);
      const duration = Math.round(performance.now() - start);
      const bodyStr = JSON.stringify(mock.body, null, 2);
      setResponse({
        status: mock.status,
        statusText: mock.status < 300 ? (mock.status === 201 ? "Created" : "OK") : mock.status === 404 ? "Not Found" : "Bad Request",
        duration,
        size: new Blob([bodyStr]).size,
        body: bodyStr,
        prettyBody: bodyStr,
        headers: { "content-type": "application/json", "x-devpath-mode": "mock", "x-response-time": duration + "ms" },
        isJson: true,
        ok: mock.status < 300,
        error: null,
        isMocked: true,
      });
      setHistory(h => [...h.slice(-49), { method, url: finalUrl, status: mock.status, duration }]);
      setSending(false);
      setResTab("body");
      return;
    }

    try {
      const reqHeaders = {};
      headers.filter(h => h.enabled && h.key.trim()).forEach(h => {
        reqHeaders[h.key] = h.value;
      });

      const hasBody = method !== "GET" && method !== "DELETE" && bodyContent.trim();
      if (hasBody && bodyType === "json" && !reqHeaders["Content-Type"]) {
        reqHeaders["Content-Type"] = "application/json";
      }

      const fetchOptions = {
        method,
        headers: reqHeaders,
        ...(hasBody ? { body: bodyContent } : {}),
      };

      const res = await fetch(finalUrl, fetchOptions);
      const duration = Math.round(performance.now() - start);
      const text = await res.text();
      let parsed = null;
      let isJson = false;

      try {
        parsed = JSON.parse(text);
        isJson = true;
      } catch {}

      const resHeaders = {};
      res.headers.forEach((v, k) => { resHeaders[k] = v; });
      const size = new Blob([text]).size;

      const resData = {
        status: res.status,
        statusText: res.statusText,
        duration,
        size,
        body: text,
        prettyBody: isJson ? JSON.stringify(parsed, null, 2) : text,
        headers: resHeaders,
        isJson,
        ok: res.ok,
        error: null,
      };
      setResponse(resData);
      setResTab("body");
      setHistory(h => [...h.slice(-49), { method, url: finalUrl, status: res.status, duration }]);
    } catch (err) {
      const duration = Math.round(performance.now() - start);
      setResponse({
        status: null,
        statusText: "Error",
        duration,
        size: 0,
        body: err.message,
        prettyBody: err.message,
        headers: {},
        isJson: false,
        ok: false,
        error: err.message.includes("fetch") || err.message.includes("CORS") || err.message.includes("network")
          ? "Could not connect to " + finalUrl + ". Make sure the Spring Boot API is running: cd spring-api && mvn spring-boot:run"
          : err.message,
      });
    } finally {
      setSending(false);
    }
  };

  const loadRequest = (req) => {
    setMethod(req.method);
    setUrl(req.url);
    setParams(req.params || []);
    setHeaders(req.headers.length > 0 ? req.headers : [{ key: "Accept", value: "application/json", enabled: true }]);
    setBodyContent(req.body || "");
    setMainTab("tester");
    setResponse(null);
  };

  const copyResponse = () => {
    if (response) {
      navigator.clipboard.writeText(response.prettyBody);
      setCopiedRes(true);
      setTimeout(() => setCopiedRes(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-surface-900 pt-16 flex flex-col">
      {/* Header */}
      <div className="border-b border-white/5 bg-surface-900/95 backdrop-blur-md shrink-0">
        <div className="max-w-screen-2xl mx-auto px-4">
          <div className="flex items-center gap-4 h-12">
            {/* Logo + title */}
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-brand-500 to-accent-cyan flex items-center justify-center">
                <Terminal size={13} className="text-white" />
              </div>
              <span className="font-bold text-white text-sm">API Lab</span>
              <span className="text-xs text-slate-600 hidden sm:block">— Spring Boot REST API Playground</span>
            </div>

            {/* Server status indicator */}
            <div className="flex items-center gap-2 ml-2">
              <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-medium ${
                serverOnline === null
                  ? "bg-slate-700/30 border-slate-600/30 text-slate-500"
                  : serverOnline
                  ? "bg-accent-green/10 border-accent-green/30 text-accent-green"
                  : "bg-red-500/10 border-red-500/30 text-red-400"
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full ${
                  serverOnline === null ? "bg-slate-500" :
                  serverOnline ? "bg-accent-green animate-pulse" : "bg-red-400"
                }`} />
                {serverOnline === null ? "Checking..." : serverOnline ? "API Online" : "API Offline"}
              </div>

              {/* Mock mode toggle */}
              <button
                onClick={() => setMockMode(m => !m)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-medium transition-all ${
                  mockMode
                    ? "bg-accent-amber/20 border-accent-amber/40 text-accent-amber"
                    : "bg-surface-800 border-surface-700 text-slate-500 hover:text-slate-300"
                }`}
                title={mockMode ? "Switch to Live mode (requires Docker)" : "Switch to Mock mode (no server needed)"}
              >
                <Database size={11} />
                {mockMode ? "Mock ON" : "Mock OFF"}
              </button>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 ml-auto">
              {[
                { id: "tester", label: "API Tester", icon: <Zap size={13} /> },
                { id: "docs",   label: "API Docs",   icon: <BookOpen size={13} /> },
                { id: "setup",  label: "Setup Guide", icon: <Terminal size={13} /> },
              ].map(({ id, label, icon }) => (
                <button
                  key={id}
                  onClick={() => setMainTab(id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    mainTab === id
                      ? "bg-brand-500/20 text-brand-400 border border-brand-500/30"
                      : "text-slate-500 hover:text-slate-300 hover:bg-white/5"
                  }`}
                >
                  {icon}{label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {mainTab === "docs" && (
        <div className="flex-1 overflow-hidden max-w-screen-2xl mx-auto w-full px-4 py-4">
          <div className="h-full" style={{ height: "calc(100vh - 8rem)" }}>
            <ApiDocsPanel onTryIt={(req) => { loadRequest(req); setMainTab("tester"); }} />
          </div>
        </div>
      )}

      {mainTab === "setup" && (
        <div className="flex-1 overflow-hidden max-w-screen-2xl mx-auto w-full px-4 py-4">
          <div className="h-full" style={{ height: "calc(100vh - 8rem)" }}>
            <SetupPanel />
          </div>
        </div>
      )}

      {mainTab === "tester" && (
        <div className="flex-1 flex overflow-hidden max-w-screen-2xl mx-auto w-full" style={{ height: "calc(100vh - 7rem)" }}>

          {/* Left sidebar */}
          <div className="w-56 xl:w-64 shrink-0 border-r border-white/5 flex flex-col bg-surface-900 hidden lg:flex">
            <CollectionPanel onSelect={loadRequest} history={history} />
          </div>

          {/* Main area */}
          <div className="flex-1 flex flex-col min-w-0">

            {/* URL Bar */}
            <div className="p-3 border-b border-white/5 shrink-0">
              <div className="flex gap-2">
                {/* Method selector */}
                <div className="relative" ref={methodRef}>
                  <button
                    onClick={() => setMethodOpen(v => !v)}
                    className={`flex items-center gap-1.5 px-3 py-2.5 rounded-xl border font-bold text-sm transition-all ${METHOD_BG[method] || "bg-surface-800 border-surface-700"} ${METHOD_COLORS[method] || "text-slate-300"}`}
                  >
                    {method}
                    <ChevronDown size={14} />
                  </button>
                  {methodOpen && (
                    <div className="absolute top-full left-0 mt-1 glass-strong rounded-xl p-1 z-50 min-w-28 shadow-2xl border border-white/10">
                      {METHODS.map(m => (
                        <button
                          key={m}
                          onClick={() => { setMethod(m); setMethodOpen(false); }}
                          className={`w-full text-left px-3 py-2 rounded-lg text-sm font-bold transition-colors hover:bg-white/5 ${METHOD_COLORS[m]}`}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* URL input */}
                <input
                  type="text"
                  value={url}
                  onChange={e => setUrl(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && sendRequest()}
                  placeholder="https://api.example.com/endpoint"
                  className="flex-1 bg-surface-800 border border-surface-700 rounded-xl px-4 py-2.5 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-brand-500 font-mono"
                />

                {/* Send button */}
                <button
                  onClick={sendRequest}
                  disabled={sending || !url.trim()}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                    sending || !url.trim()
                      ? "bg-surface-700 text-slate-500 cursor-not-allowed"
                      : "bg-brand-500 hover:bg-brand-600 text-white shadow-lg hover:shadow-brand-500/30 active:scale-95"
                  }`}
                >
                  {sending ? (
                    <RefreshCw size={15} className="animate-spin" />
                  ) : (
                    <Send size={15} />
                  )}
                  {sending ? "Sending..." : "Send"}
                </button>
              </div>
            </div>

              {/* Offline banner — shown when server is offline and mock mode is off */}
              {!mockMode && serverOnline === false && (
                <div className="mx-3 mt-2 rounded-xl bg-amber-500/8 border border-amber-500/20 p-3 flex items-start gap-3 shrink-0">
                  <AlertCircle size={16} className="text-accent-amber shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-accent-amber">Spring Boot API is offline</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Start with Docker: <code className="text-brand-400">docker-compose up</code>
                      <span className="mx-2 text-slate-700">|</span>
                      Or enable <button onClick={() => setMockMode(true)} className="text-accent-amber underline underline-offset-2 hover:no-underline">Mock Mode</button> to test without a server
                    </p>
                  </div>
                </div>
              )}
              {mockMode && (
                <div className="mx-3 mt-2 rounded-xl bg-amber-500/8 border border-amber-500/20 p-2.5 flex items-center gap-2 shrink-0">
                  <Database size={14} className="text-accent-amber shrink-0" />
                  <p className="text-xs text-amber-400/80 flex-1">
                    <span className="font-semibold">Mock Mode</span> — Requests return simulated data instantly. No server needed.
                  </p>
                  <button onClick={() => setMockMode(false)} className="text-xs text-slate-500 hover:text-slate-300 px-2 py-1 rounded hover:bg-white/5">Switch to Live</button>
                </div>
              )}

            {/* Request / Response split */}
            <div className="flex-1 flex flex-col min-h-0 overflow-hidden">

              {/* Request tabs */}
              <div className="shrink-0">
                <div className="flex items-center border-b border-white/5 px-3">
                  {[
                    { id: "params", label: `Params${params.filter(p => p.enabled && p.key).length > 0 ? ` (${params.filter(p => p.enabled && p.key).length})` : ""}` },
                    { id: "headers", label: `Headers${headers.filter(h => h.enabled && h.key).length > 0 ? ` (${headers.filter(h => h.enabled && h.key).length})` : ""}` },
                    { id: "body", label: "Body" },
                  ].map(({ id, label }) => (
                    <button
                      key={id}
                      onClick={() => setReqTab(id)}
                      className={`px-3 py-2.5 text-xs font-medium border-b-2 transition-colors ${
                        reqTab === id
                          ? "text-brand-400 border-brand-500"
                          : "text-slate-500 border-transparent hover:text-slate-300"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className="p-3 max-h-40 overflow-y-auto">
                  {reqTab === "params" && (
                    <KeyValueEditor rows={params} onChange={setParams} placeholder="param" />
                  )}
                  {reqTab === "headers" && (
                    <KeyValueEditor rows={headers} onChange={setHeaders} placeholder="header" />
                  )}
                  {reqTab === "body" && (
                    <div className="space-y-2">
                      <div className="flex gap-2">
                        {["none", "json", "raw"].map(t => (
                          <button
                            key={t}
                            onClick={() => setBodyType(t)}
                            className={`px-3 py-1 rounded-lg text-xs transition-colors ${
                              bodyType === t
                                ? "bg-brand-500/20 text-brand-400 border border-brand-500/30"
                                : "text-slate-500 hover:text-slate-300 hover:bg-white/5"
                            }`}
                          >
                            {t === "json" ? "JSON" : t === "none" ? "None" : "Raw Text"}
                          </button>
                        ))}
                      </div>
                      {bodyType !== "none" && (
                        <textarea
                          value={bodyContent}
                          onChange={e => setBodyContent(e.target.value)}
                          placeholder={bodyType === "json" ? '{\n  "key": "value"\n}' : "Request body..."}
                          rows={5}
                          className="w-full bg-surface-900 border border-surface-700 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-brand-500 font-mono resize-none"
                        />
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Divider */}
              <div className="flex items-center gap-3 px-3 py-2 border-t border-b border-white/5 bg-surface-800/30 shrink-0">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Response</span>
                {response && (
                  <div className="flex items-center gap-3 flex-1">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold border ${getStatusBg(response.status)}`}>
                      <span className={getStatusColor(response.status)}>
                        {response.status ? `${response.status} ${response.statusText}` : "Error"}
                      </span>
                    </span>
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <Clock size={12} />
                      {response.duration}ms
                    </span>
                    <span className="text-xs text-slate-500">
                      {formatBytes(response.size)}
                    </span>
                    <div className="ml-auto flex items-center gap-1">
                      <button
                        onClick={copyResponse}
                        className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs text-slate-500 hover:text-white hover:bg-white/5 transition-colors"
                      >
                        {copiedRes ? <Check size={13} className="text-accent-green" /> : <Copy size={13} />}
                        {copiedRes ? "Copied!" : "Copy"}
                      </button>
                      {response.isMocked && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-accent-amber font-medium">
                          MOCK
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Response content */}
              <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
                {!response && !sending && (
                  <div className="flex-1 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-12 h-12 rounded-2xl bg-surface-800 border border-white/5 flex items-center justify-center mx-auto mb-3">
                        <Send size={20} className="text-slate-700" />
                      </div>
                      <p className="text-sm text-slate-600">Send a request to see the response</p>
                      <p className="text-xs text-slate-700 mt-1">Click a sample request on the left to get started</p>
                    </div>
                  </div>
                )}

                {sending && (
                  <div className="flex-1 flex items-center justify-center">
                    <div className="text-center">
                      <RefreshCw size={24} className="text-brand-400 animate-spin mx-auto mb-3" />
                      <p className="text-sm text-slate-400">Waiting for response...</p>
                    </div>
                  </div>
                )}

                {response && !sending && (
                  <div className="flex flex-col flex-1 min-h-0">
                    {/* Response sub-tabs */}
                    <div className="flex items-center border-b border-white/5 px-3 shrink-0">
                      {[
                        { id: "body", label: "Body" },
                        { id: "headers", label: `Headers (${Object.keys(response.headers).length})` },
                      ].map(({ id, label }) => (
                        <button
                          key={id}
                          onClick={() => setResTab(id)}
                          className={`px-3 py-2 text-xs font-medium border-b-2 transition-colors ${
                            resTab === id
                              ? "text-brand-400 border-brand-500"
                              : "text-slate-500 border-transparent hover:text-slate-300"
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                      {resTab === "body" && response.isJson && (
                        <div className="ml-auto flex gap-1 pb-1">
                          {["pretty", "raw"].map(v => (
                            <button
                              key={v}
                              onClick={() => setResView(v)}
                              className={`px-2 py-1 rounded text-xs transition-colors ${
                                resView === v
                                  ? "bg-brand-500/20 text-brand-400"
                                  : "text-slate-600 hover:text-slate-300"
                              }`}
                            >
                              {v.charAt(0).toUpperCase() + v.slice(1)}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex-1 overflow-y-auto p-4">
                      {resTab === "body" && (
                        <div>
                          {response.error ? (
                            <div className="rounded-xl bg-red-500/5 border border-red-500/20 p-4">
                              <div className="flex items-start gap-3">
                                <AlertCircle size={18} className="text-accent-red shrink-0 mt-0.5" />
                                <div>
                                  <p className="text-sm font-medium text-accent-red mb-1">Connection Error</p>
                                  <p className="text-sm text-slate-400">{response.error}</p>
                                  <div className="mt-3 p-3 bg-surface-800 rounded-lg">
                                    <p className="text-xs text-slate-500 font-medium mb-1">To start the API:</p>
                                    <code className="text-xs text-brand-400 block">cd spring-api</code>
                                    <code className="text-xs text-brand-400 block">mvn spring-boot:run</code>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div>
                              {response.isJson && resView === "pretty" ? (
                                <JsonHighlighter json={response.prettyBody} />
                              ) : (
                                <pre className="text-sm font-mono text-slate-300 whitespace-pre-wrap break-words">
                                  {response.body}
                                </pre>
                              )}
                            </div>
                          )}
                        </div>
                      )}

                      {resTab === "headers" && (
                        <div className="space-y-1.5">
                          {Object.entries(response.headers).map(([k, v]) => (
                            <div key={k} className="flex items-start gap-3 p-2.5 bg-surface-800 rounded-lg text-sm">
                              <span className="text-brand-400 font-mono shrink-0 w-48 truncate">{k}</span>
                              <span className="text-slate-300 font-mono break-all">{v}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
