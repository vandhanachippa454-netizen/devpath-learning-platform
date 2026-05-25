import React, { useRef, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";
import * as THREE from "three";
import { Maximize2, Info, X } from "lucide-react";

/* ═══════════════════════════════════════════════════════════
   JVM COMPONENT DATA
   ═══════════════════════════════════════════════════════════ */
const JVM_BLOCKS = [
  {
    id: "classloader",
    label: "Class Loader",
    sublabel: "Bootstrap · Extension · Application",
    pos: [0, 3.2, 0],
    size: [3.6, 0.75, 1.5],
    color: "#3b82f6",
    glow: "#3b82f680",
    pulse: true,
  },
  {
    id: "method-area",
    label: "Method Area",
    sublabel: "Class metadata · Static vars",
    pos: [-2.4, 1.5, 0],
    size: [2.0, 0.65, 1.5],
    color: "#a855f7",
    glow: "#a855f780",
  },
  {
    id: "heap",
    label: "Heap",
    sublabel: "Young Gen + Old Gen · GC managed",
    pos: [0.5, 1.5, 0],
    size: [2.6, 0.65, 1.5],
    color: "#10b981",
    glow: "#10b98180",
  },
  {
    id: "stack",
    label: "Stack",
    sublabel: "Per Thread · Frames",
    pos: [2.8, 1.5, 0],
    size: [0.9, 0.65, 1.5],
    color: "#f59e0b",
    glow: "#f59e0b80",
  },
  {
    id: "pc",
    label: "PC",
    sublabel: "Register",
    pos: [3.8, 1.5, 0],
    size: [0.7, 0.65, 1.5],
    color: "#06b6d4",
    glow: "#06b6d480",
  },
  {
    id: "jit",
    label: "JIT Compiler",
    sublabel: "Bytecode → Native Code",
    pos: [-1.3, 0, 0],
    size: [2.2, 0.75, 1.5],
    color: "#ef4444",
    glow: "#ef444480",
    pulse: true,
  },
  {
    id: "interpreter",
    label: "Interpreter",
    sublabel: "Line-by-line execution",
    pos: [1.4, 0, 0],
    size: [1.8, 0.75, 1.5],
    color: "#f97316",
    glow: "#f9731680",
  },
  {
    id: "gc",
    label: "Garbage Collector",
    sublabel: "G1 GC · ZGC · Shenandoah",
    pos: [0, -1.3, 0],
    size: [3.6, 0.65, 1.5],
    color: "#10b981",
    glow: "#10b98160",
  },
  {
    id: "os",
    label: "Operating System / Hardware",
    sublabel: "",
    pos: [0, -2.4, 0],
    size: [5.0, 0.55, 1.5],
    color: "#475569",
    glow: "#47556950",
  },
];

/* ── Arrow helper ─────────────────────────────────────────── */
function Arrow({ from, to, color = "#6366f1" }) {
  const points = [new THREE.Vector3(...from), new THREE.Vector3(...to)];
  const geo    = new THREE.BufferGeometry().setFromPoints(points);
  return (
    <line geometry={geo}>
      <lineBasicMaterial color={color} transparent opacity={0.6} />
    </line>
  );
}

/* ── Floating particle field ──────────────────────────────── */
function Particles({ count = 120 }) {
  const ref  = useRef();
  const pos  = useRef(
    new Float32Array(
      Array.from({ length: count * 3 }, () => (Math.random() - 0.5) * 10)
    )
  );
  const geo  = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos.current, 3));

  useFrame((_, d) => {
    if (ref.current) ref.current.rotation.y += d * 0.04;
  });
  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial size={0.04} color="#6366f1" transparent opacity={0.35} />
    </points>
  );
}

/* ── Single JVM block ─────────────────────────────────────── */
function JVMBlock({ block }) {
  const meshRef = useRef();
  const t       = useRef(Math.random() * Math.PI * 2);

  useFrame((_, delta) => {
    t.current += delta;
    if (meshRef.current && block.pulse) {
      const s = 1 + Math.sin(t.current * 1.8) * 0.015;
      meshRef.current.scale.setScalar(s);
    }
  });

  const [hovered, setHovered] = useState(false);

  return (
    <group position={block.pos}>
      {/* Glow backdrop */}
      <mesh>
        <boxGeometry args={[block.size[0] + 0.3, block.size[1] + 0.3, block.size[2] + 0.3]} />
        <meshBasicMaterial color={block.color} transparent opacity={0.06} />
      </mesh>

      {/* Main box */}
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <boxGeometry args={block.size} />
        <meshStandardMaterial
          color={block.color}
          transparent
          opacity={hovered ? 0.92 : 0.78}
          roughness={0.25}
          metalness={0.4}
          emissive={block.color}
          emissiveIntensity={hovered ? 0.35 : 0.15}
        />
      </mesh>

      {/* Wireframe outline */}
      <mesh>
        <boxGeometry args={[block.size[0] + 0.01, block.size[1] + 0.01, block.size[2] + 0.01]} />
        <meshBasicMaterial color={block.color} wireframe transparent opacity={0.4} />
      </mesh>

      {/* HTML label — always faces camera */}
      <Html
        center
        position={[0, 0, block.size[2] / 2 + 0.05]}
        style={{ pointerEvents: "none" }}
      >
        <div
          style={{
            textAlign: "center",
            userSelect: "none",
            transform: "translateZ(0)",
          }}
        >
          <div
            style={{
              color: "#ffffff",
              fontSize: "11px",
              fontWeight: "700",
              fontFamily: "Inter, sans-serif",
              letterSpacing: "0.02em",
              textShadow: `0 0 8px ${block.color}`,
              whiteSpace: "nowrap",
            }}
          >
            {block.label}
          </div>
          {block.sublabel && (
            <div
              style={{
                color: "#94a3b8",
                fontSize: "8px",
                fontFamily: "Inter, sans-serif",
                marginTop: "1px",
                whiteSpace: "nowrap",
              }}
            >
              {block.sublabel}
            </div>
          )}
        </div>
      </Html>
    </group>
  );
}

/* ── Scene ────────────────────────────────────────────────── */
function JVMScene() {
  const { camera } = useThree();

  useEffect(() => {
    camera.position.set(3.5, 2, 6);
    camera.lookAt(0, 0.5, 0);
  }, [camera]);

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <pointLight position={[5,   5,  5]}  intensity={2.0} color="#6366f1" />
      <pointLight position={[-5,  4, -3]}  intensity={1.2} color="#a855f7" />
      <pointLight position={[0,  -2,  4]}  intensity={0.8} color="#06b6d4" />
      <directionalLight position={[0, 8, 4]} intensity={0.6} color="#ffffff" />

      {/* Particles */}
      <Particles />

      {/* JVM Blocks */}
      {JVM_BLOCKS.map((b) => (
        <JVMBlock key={b.id} block={b} />
      ))}

      {/* Connector arrows */}
      <Arrow from={[0, 2.85, 0]}  to={[0, 1.85, 0]}  color="#3b82f6" />
      <Arrow from={[0, 1.18, 0]}  to={[0, 0.40, 0]}  color="#6366f1" />
      <Arrow from={[0,-0.40, 0]}  to={[0,-1.0,  0]}  color="#a855f7" />
      <Arrow from={[0,-1.65, 0]}  to={[0,-2.12, 0]}  color="#10b981" />

      {/* Grid floor */}
      <gridHelper args={[12, 20, "#1e1b4b", "#1e1b4b"]} position={[0, -3.2, 0]} />

      <OrbitControls
        enablePan={false}
        minDistance={4}
        maxDistance={14}
        autoRotate
        autoRotateSpeed={0.5}
        enableDamping
        dampingFactor={0.06}
        maxPolarAngle={Math.PI * 0.75}
      />
    </>
  );
}

/* ═══════════════════════════════════════════════════════════
   LEGEND PANEL
   ═══════════════════════════════════════════════════════════ */
const LEGEND_ITEMS = [
  { color: "#3b82f6", label: "Class Loader Subsystem" },
  { color: "#a855f7", label: "Method Area / Metaspace" },
  { color: "#10b981", label: "Heap & Garbage Collector" },
  { color: "#f59e0b", label: "Stack (per thread)" },
  { color: "#06b6d4", label: "PC Register" },
  { color: "#ef4444", label: "JIT Compiler" },
  { color: "#f97316", label: "Interpreter" },
  { color: "#475569", label: "OS / Hardware Layer" },
];

/* ═══════════════════════════════════════════════════════════
   MAIN EXPORT
   ═══════════════════════════════════════════════════════════ */
export default function JVMDiagram() {
  const [fullscreen,  setFullscreen]  = useState(false);
  const [showLegend,  setShowLegend]  = useState(false);

  const height = fullscreen ? "100vh" : "440px";

  return (
    <div
      className={`relative rounded-2xl overflow-hidden border border-white/8 ${
        fullscreen ? "fixed inset-0 z-50 rounded-none border-0" : ""
      }`}
      style={{ height }}
    >
      {/* ── Canvas ───────────────────────────────────── */}
      <Canvas
        camera={{ position: [3.5, 2, 6], fov: 55 }}
        gl={{ antialias: true, alpha: false }}
        style={{
          background:
            "radial-gradient(ellipse at 35% 35%, #1a1a2e 0%, #0d0d18 60%, #0a0a0f 100%)",
          width: "100%",
          height: "100%",
        }}
      >
        <JVMScene />
      </Canvas>

      {/* ── Top-left hint ────────────────────────────── */}
      <div className="absolute top-3 left-3 pointer-events-none">
        <span
          className="text-xs text-slate-400 px-2.5 py-1.5 rounded-lg border border-white/10"
          style={{ background: "rgba(0,0,0,0.5)", backdropFilter: "blur(8px)" }}
        >
          Drag to rotate · Scroll to zoom
        </span>
      </div>

      {/* ── Top-right controls ───────────────────────── */}
      <div className="absolute top-3 right-3 flex items-center gap-2">
        <button
          onClick={() => setShowLegend((v) => !v)}
          className="p-2 rounded-xl border border-white/10 text-slate-400 hover:text-white transition-colors"
          style={{ background: "rgba(0,0,0,0.5)", backdropFilter: "blur(8px)" }}
          title="Toggle legend"
        >
          <Info size={14} />
        </button>
        <button
          onClick={() => setFullscreen((v) => !v)}
          className="p-2 rounded-xl border border-white/10 text-slate-400 hover:text-white transition-colors"
          style={{ background: "rgba(0,0,0,0.5)", backdropFilter: "blur(8px)" }}
          title={fullscreen ? "Exit fullscreen" : "Fullscreen"}
        >
          {fullscreen ? <X size={14} /> : <Maximize2 size={14} />}
        </button>
      </div>

      {/* ── Legend panel ─────────────────────────────── */}
      {showLegend && (
        <div
          className="absolute bottom-3 left-3 rounded-xl p-4 border border-white/10"
          style={{ background: "rgba(10,10,20,0.85)", backdropFilter: "blur(12px)" }}
        >
          <p className="text-xs font-semibold text-white mb-3 uppercase tracking-wider">
            JVM Components
          </p>
          <div className="space-y-2">
            {LEGEND_ITEMS.map(({ color, label }) => (
              <div key={label} className="flex items-center gap-2.5">
                <span
                  className="w-3 h-3 rounded-sm flex-shrink-0"
                  style={{ background: color, boxShadow: `0 0 6px ${color}` }}
                />
                <span className="text-xs text-slate-300">{label}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
