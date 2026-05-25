import React, { useState } from "react";
import JVMDiagram from "./JVMDiagram";

/* ═══════════════════════════════════════════════════════════
   SHARED SVG PRIMITIVES
   ═══════════════════════════════════════════════════════════ */

function Arrow({ x1, y1, x2, y2, color = "#6366f1", dashed = false }) {
  const dx = x2 - x1, dy = y2 - y1;
  const len = Math.sqrt(dx * dx + dy * dy);
  const ux = dx / len, uy = dy / len;
  const hx = x2 - ux * 12, hy = y2 - uy * 12;
  return (
    <g>
      <line x1={x1} y1={y1} x2={hx} y2={hy}
        stroke={color} strokeWidth={1.5} opacity={0.7}
        strokeDasharray={dashed ? "6 3" : "none"} />
      <polygon
        points={`${x2},${y2} ${hx - uy * 5},${hy + ux * 5} ${hx + uy * 5},${hy - ux * 5}`}
        fill={color} opacity={0.7} />
    </g>
  );
}

function Box({ x, y, w, h, color, label, sublabel, radius = 8 }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={radius}
        fill={color + "22"} stroke={color} strokeWidth={1.5} />
      <text x={x + w / 2} y={y + h / 2 - (sublabel ? 7 : 0)}
        textAnchor="middle" dominantBaseline="middle"
        fill="#ffffff" fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif">
        {label}
      </text>
      {sublabel && (
        <text x={x + w / 2} y={y + h / 2 + 10}
          textAnchor="middle" dominantBaseline="middle"
          fill="#94a3b8" fontSize="9" fontFamily="Inter, sans-serif">
          {sublabel}
        </text>
      )}
    </g>
  );
}

/* ═══════════════════════════════════════════════════════════
   DIAGRAM DEFINITIONS  — SVG 760 × 420 canvas
   ═══════════════════════════════════════════════════════════ */

/* ── Java Introduction: Platform Independence ─────────────── */
function DiagramJavaIntro() {
  return (
    <svg viewBox="0 0 760 420" style={{ width: "100%", height: "100%" }}>
      <defs>
        <radialGradient id="bg0" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stopColor="#1a1a2e" />
          <stop offset="100%" stopColor="#0a0a0f" />
        </radialGradient>
      </defs>
      <rect width="760" height="420" fill="url(#bg0)" />

      {/* Title */}
      <text x="380" y="30" textAnchor="middle" fill="#94a3b8" fontSize="13" fontFamily="Inter, sans-serif">
        Write Once, Run Anywhere — Java Platform Independence
      </text>

      {/* Source code box */}
      <Box x={20} y={60} w={140} h={55} color="#3b82f6" label="HelloWorld.java" sublabel="Source Code" />
      {/* Compiler */}
      <Box x={220} y={60} w={120} h={55} color="#8b5cf6" label="javac" sublabel="Java Compiler" />
      {/* Bytecode */}
      <Box x={400} y={60} w={150} h={55} color="#06b6d4" label="HelloWorld.class" sublabel="Bytecode (.class)" />

      {/* Arrow .java → compiler */}
      <Arrow x1={160} y1={87} x2={220} y2={87} color="#3b82f6" />
      {/* Arrow compiler → bytecode */}
      <Arrow x1={340} y1={87} x2={400} y2={87} color="#8b5cf6" />

      {/* JVM boxes */}
      <text x="380" y="165" textAnchor="middle" fill="#f59e0b" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600">
        Same .class file runs on ANY platform:
      </text>
      <Arrow x1={475} y1={115} x2={150} y2={195} color="#06b6d4" />
      <Arrow x1={475} y1={115} x2={380} y2={195} color="#06b6d4" />
      <Arrow x1={475} y1={115} x2={610} y2={195} color="#06b6d4" />

      <Box x={20}  y={195} w={160} h={60} color="#10b981" label="JVM (Windows)" sublabel="JVM for Windows" />
      <Box x={300} y={195} w={160} h={60} color="#10b981" label="JVM (macOS)" sublabel="JVM for macOS" />
      <Box x={580} y={195} w={160} h={60} color="#10b981" label="JVM (Linux)" sublabel="JVM for Linux" />

      {/* OS boxes */}
      <Arrow x1={100} y1={255} x2={100} y2={310} color="#10b981" />
      <Arrow x1={380} y1={255} x2={380} y2={310} color="#10b981" />
      <Arrow x1={660} y1={255} x2={660} y2={310} color="#10b981" />

      <Box x={20}  y={310} w={160} h={50} color="#475569" label="Windows OS" />
      <Box x={300} y={310} w={160} h={50} color="#475569" label="macOS / Darwin" />
      <Box x={580} y={310} w={160} h={50} color="#475569" label="Linux Kernel" />

      {/* Legend */}
      <text x="380" y="395" textAnchor="middle" fill="#6366f1" fontSize="11" fontFamily="Inter, sans-serif">
        JVM translates bytecode to native machine instructions per platform
      </text>
    </svg>
  );
}

/* ── JDK / JRE / JVM Setup ───────────────────────────────── */
function DiagramSetup() {
  return (
    <svg viewBox="0 0 760 420" style={{ width: "100%", height: "100%" }}>
      <rect width="760" height="420" fill="#0a0a0f" />
      <text x="380" y="30" textAnchor="middle" fill="#94a3b8" fontSize="13" fontFamily="Inter, sans-serif">
        JDK ⊃ JRE ⊃ JVM — The Java Installation Layers
      </text>

      {/* JDK outer box */}
      <rect x="40" y="50" width="680" height="340" rx="14" fill="#f59e0b0f" stroke="#f59e0b" strokeWidth="2" />
      <text x="380" y="78" textAnchor="middle" fill="#f59e0b" fontSize="14" fontWeight="700" fontFamily="Inter, sans-serif">
        JDK — Java Development Kit
      </text>
      <text x="380" y="96" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="Inter, sans-serif">
        javac · javadoc · jdb · jar · javap · jshell
      </text>

      {/* JRE inner box */}
      <rect x="80" y="110" width="600" height="230" rx="12" fill="#10b9810f" stroke="#10b981" strokeWidth="2" />
      <text x="380" y="134" textAnchor="middle" fill="#10b981" fontSize="13" fontWeight="700" fontFamily="Inter, sans-serif">
        JRE — Java Runtime Environment
      </text>
      <text x="380" y="152" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="Inter, sans-serif">
        Core Libraries: java.lang · java.util · java.io · java.net
      </text>

      {/* JVM inner box */}
      <rect x="120" y="170" width="520" height="150" rx="10" fill="#6366f10f" stroke="#6366f1" strokeWidth="2" />
      <text x="380" y="193" textAnchor="middle" fill="#6366f1" fontSize="13" fontWeight="700" fontFamily="Inter, sans-serif">
        JVM — Java Virtual Machine
      </text>

      {/* JVM components */}
      <Box x={140} y={205} w={130} h={45} color="#3b82f6" label="Class Loader" sublabel="loads .class files" />
      <Box x={290} y={205} w={130} h={45} color="#8b5cf6" label="Memory Areas" sublabel="Heap · Stack · etc" />
      <Box x={440} y={205} w={130} h={45} color="#ef4444" label="Exec Engine" sublabel="JIT + Interpreter" />

      {/* Arrows between JVM components */}
      <Arrow x1={270} y1={227} x2={290} y2={227} color="#6366f1" />
      <Arrow x1={420} y1={227} x2={440} y2={227} color="#6366f1" />

      {/* Use labels */}
      <text x="380" y="395" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="Inter, sans-serif">
        Install JDK to develop · Users need only JRE to run · JVM is inside JRE
      </text>
    </svg>
  );
}

/* ── Variables & Data Types ──────────────────────────────── */
function DiagramVariables() {
  const primitives = [
    { label: "byte",    sub: "8-bit · -128 to 127",       color: "#3b82f6", y: 80  },
    { label: "short",   sub: "16-bit · ±32767",           color: "#3b82f6", y: 135 },
    { label: "int",     sub: "32-bit · ±2.1B",            color: "#3b82f6", y: 190 },
    { label: "long",    sub: "64-bit · big numbers",      color: "#3b82f6", y: 245 },
    { label: "float",   sub: "32-bit decimal",            color: "#8b5cf6", y: 300 },
    { label: "double",  sub: "64-bit decimal",            color: "#8b5cf6", y: 355 },
  ];
  const others = [
    { label: "char",    sub: "single character",          color: "#06b6d4", y: 80  },
    { label: "boolean", sub: "true / false",              color: "#06b6d4", y: 135 },
    { label: "String",  sub: "Object · text (Reference)", color: "#10b981", y: 190 },
    { label: "int[]",   sub: "Array (Reference type)",    color: "#10b981", y: 245 },
    { label: "Object",  sub: "Any class instance",        color: "#f59e0b", y: 300 },
  ];
  return (
    <svg viewBox="0 0 760 420" style={{ width: "100%", height: "100%" }}>
      <rect width="760" height="420" fill="#0a0a0f" />
      <text x="380" y="28" textAnchor="middle" fill="#94a3b8" fontSize="13" fontFamily="Inter, sans-serif">
        Java Type System — Primitives vs Reference Types
      </text>
      <text x="200" y="60" textAnchor="middle" fill="#3b82f6" fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">Numeric Primitives</text>
      <text x="570" y="60" textAnchor="middle" fill="#06b6d4" fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">Other Types</text>

      {primitives.map((p) => (
        <Box key={p.label} x={80} y={p.y} w={240} h={42} color={p.color} label={p.label} sublabel={p.sub} />
      ))}
      {others.map((p) => (
        <Box key={p.label} x={440} y={p.y} w={240} h={42} color={p.color} label={p.label} sublabel={p.sub} />
      ))}

      {/* Memory note */}
      <rect x="140" y="355" width="480" height="45" rx="8" fill="#1e293b" stroke="#334155" strokeWidth="1" />
      <text x="380" y="373" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="Inter, sans-serif">
        Primitives: stored directly on Stack (fast) · Reference Types: pointer on Stack → Object on Heap
      </text>
      <text x="380" y="388" textAnchor="middle" fill="#6366f1" fontSize="10" fontFamily="Inter, sans-serif">
        Primitives have default values (0, false,  ) · Local variables must be initialized before use
      </text>
    </svg>
  );
}

/* ── Control Flow: if/else/switch ───────────────────────── */
function DiagramControlFlow() {
  return (
    <svg viewBox="0 0 760 420" style={{ width: "100%", height: "100%" }}>
      <rect width="760" height="420" fill="#0a0a0f" />
      <text x="380" y="25" textAnchor="middle" fill="#94a3b8" fontSize="13" fontFamily="Inter, sans-serif">
        Control Flow — Decision Making in Java
      </text>

      {/* IF/ELSE flow */}
      <text x="190" y="52" textAnchor="middle" fill="#f59e0b" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">
        if / else if / else
      </text>
      {/* Start */}
      <ellipse cx="190" cy="75" rx="55" ry="20" fill="#6366f120" stroke="#6366f1" strokeWidth="1.5" />
      <text x="190" y="79" textAnchor="middle" fill="#fff" fontSize="10" fontFamily="Inter, sans-serif">START</text>

      <Arrow x1={190} y1={95} x2={190} y2={125} color="#6366f1" />

      {/* Diamond */}
      <polygon points="190,130 250,165 190,200 130,165" fill="#f59e0b20" stroke="#f59e0b" strokeWidth="1.5" />
      <text x="190" y="162" textAnchor="middle" fill="#f59e0b" fontSize="9" fontFamily="Inter, sans-serif">condition</text>
      <text x="190" y="174" textAnchor="middle" fill="#f59e0b" fontSize="9" fontFamily="Inter, sans-serif">true?</text>

      {/* True path */}
      <Arrow x1={190} y1={200} x2={190} y2={230} color="#10b981" />
      <text x="200" y="218" fill="#10b981" fontSize="9" fontFamily="Inter, sans-serif">true</text>
      <rect x="130" y="230" width="120" height="40" rx="6" fill="#10b98120" stroke="#10b981" strokeWidth="1.5" />
      <text x="190" y="254" textAnchor="middle" fill="#10b981" fontSize="10" fontFamily="Inter, sans-serif">if block</text>

      {/* False path */}
      <Arrow x1={250} y1={165} x2={310} y2={165} color="#ef4444" />
      <text x="285" y="157" fill="#ef4444" fontSize="9" fontFamily="Inter, sans-serif">false</text>
      <rect x="310" y="130" width="120" height="70" rx="6" fill="#ef444420" stroke="#ef4444" strokeWidth="1.5" />
      <text x="370" y="162" textAnchor="middle" fill="#ef4444" fontSize="10" fontFamily="Inter, sans-serif">else if /</text>
      <text x="370" y="176" textAnchor="middle" fill="#ef4444" fontSize="10" fontFamily="Inter, sans-serif">else block</text>

      {/* Merge */}
      <Arrow x1={190} y1={270} x2={190} y2={310} color="#6366f1" />
      <Arrow x1={370} y1={200} x2={370} y2={310} color="#6366f1" />
      <line x1={190} y1={310} x2={370} y2={310} stroke="#6366f1" strokeWidth="1.5" opacity={0.7} />
      <Arrow x1={280} y1={310} x2={280} y2={350} color="#6366f1" />
      <ellipse cx="280" cy="365" rx="55" ry="20" fill="#6366f120" stroke="#6366f1" strokeWidth="1.5" />
      <text x="280" y="369" textAnchor="middle" fill="#fff" fontSize="10" fontFamily="Inter, sans-serif">CONTINUE</text>

      {/* Divider */}
      <line x1="490" y1="45" x2="490" y2="410" stroke="#334155" strokeWidth="1" strokeDasharray="4 4" />

      {/* Switch diagram */}
      <text x="625" y="52" textAnchor="middle" fill="#8b5cf6" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">
        switch / case
      </text>
      <ellipse cx="625" cy="75" rx="55" ry="20" fill="#8b5cf620" stroke="#8b5cf6" strokeWidth="1.5" />
      <text x="625" y="79" textAnchor="middle" fill="#fff" fontSize="10" fontFamily="Inter, sans-serif">expression</text>
      <Arrow x1={625} y1={95} x2={625} y2={125} color="#8b5cf6" />

      {/* Switch box */}
      <rect x="540" y="125" width="170" height="50" rx="6" fill="#8b5cf620" stroke="#8b5cf6" strokeWidth="1.5" />
      <text x="625" y="147" textAnchor="middle" fill="#8b5cf6" fontSize="10" fontFamily="Inter, sans-serif">switch(value)</text>
      <text x="625" y="162" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="Inter, sans-serif">pattern match</text>

      {/* Cases */}
      {[["case 1:", "#3b82f6", 195], ["case 2:", "#06b6d4", 250], ["default:", "#f59e0b", 305]].map(([lbl, col, y]) => (
        <g key={lbl}>
          <Arrow x1={625} y1={y-16} x2={625} y2={y} color={col} />
          <rect x="555" y={y} width="140" height="35" rx="5" fill={col + "20"} stroke={col} strokeWidth="1" />
          <text x="625" y={y + 12} textAnchor="middle" fill={col} fontSize="9" fontFamily="Inter, sans-serif">{lbl}</text>
          <text x="625" y={y + 24} textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="Inter, sans-serif">execute + break</text>
        </g>
      ))}
    </svg>
  );
}

/* ── Loops ────────────────────────────────────────────────── */
function DiagramLoops() {
  return (
    <svg viewBox="0 0 760 420" style={{ width: "100%", height: "100%" }}>
      <rect width="760" height="420" fill="#0a0a0f" />
      <text x="380" y="25" textAnchor="middle" fill="#94a3b8" fontSize="13" fontFamily="Inter, sans-serif">
        Java Loops — for vs while vs do-while
      </text>

      {/* FOR loop */}
      <text x="120" y="50" textAnchor="middle" fill="#3b82f6" fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">for loop</text>
      <Box x={50} y={60} w={140} h={35} color="#3b82f6" label="init; condition; update" />
      <Arrow x1={120} y1={95} x2={120} y2={120} color="#3b82f6" />
      <polygon points="120,125 165,155 120,185 75,155" fill="#f59e0b20" stroke="#f59e0b" strokeWidth="1.5" />
      <text x="120" y="155" textAnchor="middle" fill="#f59e0b" fontSize="9" fontFamily="Inter, sans-serif">condition?</text>
      <Arrow x1={120} y1={185} x2={120} y2={215} color="#10b981" />
      <text x="132" y="202" fill="#10b981" fontSize="8" fontFamily="Inter, sans-serif">true</text>
      <Box x={55} y={215} w={130} h={35} color="#10b981" label="loop body" />
      <text x="195" y={235} fill="#10b981" fontSize="8" fontFamily="Inter, sans-serif">→ update</text>
      <line x1={185} y1={232} x2={215} y2={232} stroke="#6366f1" strokeWidth="1.5" opacity={0.7} />
      <line x1={215} y1={232} x2={215} y2={140} stroke="#6366f1" strokeWidth="1.5" opacity={0.7} />
      <line x1={215} y1={140} x2={165} y2={140} stroke="#6366f1" strokeWidth="1.5" opacity={0.7} />
      <Arrow x1={75} y1={155} x2={50} y2={310} color="#ef4444" />
      <text x="38" y={278} fill="#ef4444" fontSize="8" fontFamily="Inter, sans-serif">false</text>
      <Box x={20} y={310} w={100} h={30} color="#6366f1" label="after loop" />

      {/* WHILE loop */}
      <text x="380" y="50" textAnchor="middle" fill="#8b5cf6" fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">while loop</text>
      <polygon points="380,65 430,100 380,135 330,100" fill="#f59e0b20" stroke="#f59e0b" strokeWidth="1.5" />
      <text x="380" y="96" textAnchor="middle" fill="#f59e0b" fontSize="9" fontFamily="Inter, sans-serif">condition?</text>
      <Arrow x1={380} y1={135} x2={380} y2={165} color="#10b981" />
      <text x="392" y="152" fill="#10b981" fontSize="8" fontFamily="Inter, sans-serif">true</text>
      <Box x={315} y={165} w={130} h={40} color="#8b5cf6" label="loop body" />
      <line x1={315} y1={185} x2={280} y2={185} stroke="#6366f1" strokeWidth="1.5" opacity={0.7} />
      <line x1={280} y1={185} x2={280} y2={85} stroke="#6366f1" strokeWidth="1.5" opacity={0.7} />
      <Arrow x1={280} y1={85} x2={330} y2={85} color="#6366f1" />
      <Arrow x1={430} y1={100} x2={485} y2={310} color="#ef4444" />
      <text x="462" y="222" fill="#ef4444" fontSize="8" fontFamily="Inter, sans-serif">false</text>
      <Box x={440} y={310} w={90} h={30} color="#6366f1" label="after loop" />

      {/* DO-WHILE */}
      <text x="630" y="50" textAnchor="middle" fill="#06b6d4" fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">do-while loop</text>
      <Box x={565} y={60} w={130} h={40} color="#06b6d4" label="loop body" sublabel="(runs at least once)" />
      <Arrow x1={630} y1={100} x2={630} y2={130} color="#06b6d4" />
      <polygon points="630,135 680,165 630,195 580,165" fill="#f59e0b20" stroke="#f59e0b" strokeWidth="1.5" />
      <text x="630" y="161" textAnchor="middle" fill="#f59e0b" fontSize="9" fontFamily="Inter, sans-serif">condition?</text>
      <Arrow x1={630} y1={195} x2={630} y2={310} color="#ef4444" />
      <text x="642" y="250" fill="#ef4444" fontSize="8" fontFamily="Inter, sans-serif">false</text>
      <Box x={565} y={310} w={130} h={30} color="#6366f1" label="after loop" />
      <line x1={580} y1={165} x2={540} y2={165} stroke="#10b981" strokeWidth="1.5" opacity={0.7} />
      <line x1={540} y1={165} x2={540} y2={80} stroke="#10b981" strokeWidth="1.5" opacity={0.7} />
      <Arrow x1={540} y1={80} x2={565} y2={80} color="#10b981" />
      <text x="524" y="125" fill="#10b981" fontSize="8" fontFamily="Inter, sans-serif">true</text>

      <text x="380" y="398" textAnchor="middle" fill="#6366f1" fontSize="10" fontFamily="Inter, sans-serif">
        Key difference: do-while ALWAYS executes the body at least once before checking condition
      </text>
    </svg>
  );
}

/* ── OOP Four Pillars ─────────────────────────────────────── */
function DiagramOOP() {
  const pillars = [
    { label: "Encapsulation", sub: "private fields\npublic methods\ndata hiding", color: "#3b82f6", x: 60 },
    { label: "Inheritance",   sub: "extends keyword\ncode reuse\nIS-A relationship", color: "#8b5cf6", x: 230 },
    { label: "Polymorphism",  sub: "same method\nmultiple behaviors\noverride/overload", color: "#10b981", x: 400 },
    { label: "Abstraction",   sub: "hide complexity\nshow only interface\nabstract/interface", color: "#f59e0b", x: 570 },
  ];
  return (
    <svg viewBox="0 0 760 420" style={{ width: "100%", height: "100%" }}>
      <rect width="760" height="420" fill="#0a0a0f" />
      <text x="380" y="28" textAnchor="middle" fill="#94a3b8" fontSize="13" fontFamily="Inter, sans-serif">
        The Four Pillars of Object-Oriented Programming
      </text>

      {/* Central OOP box */}
      <rect x="305" y="55" width="150" height="55" rx="12" fill="#6366f130" stroke="#6366f1" strokeWidth="2" />
      <text x="380" y="78" textAnchor="middle" fill="#6366f1" fontSize="15" fontWeight="700" fontFamily="Inter, sans-serif">OOP</text>
      <text x="380" y="97" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="Inter, sans-serif">Object-Oriented</text>

      {/* Arrows from OOP to pillars */}
      {[130, 295, 465, 635].map((px, i) => (
        <Arrow key={i} x1={380} y1={110} x2={px} y2={175} color="#6366f1" />
      ))}

      {/* Pillar boxes */}
      {pillars.map((p) => (
        <g key={p.label}>
          <rect x={p.x} y={175} width={130} height={85} rx="10" fill={p.color + "18"} stroke={p.color} strokeWidth="2" />
          <text x={p.x + 65} y={200} textAnchor="middle" fill={p.color} fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">
            {p.label}
          </text>
          {p.sub.split("\n").map((line, j) => (
            <text key={j} x={p.x + 65} y={218 + j * 14} textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="Inter, sans-serif">
              {line}
            </text>
          ))}
        </g>
      ))}

      {/* Example code boxes */}
      {[
        { x: 60,  code: "private int age;\npublic int getAge()\n{ return age; }", color: "#3b82f6" },
        { x: 230, code: "class Dog\nextends Animal\n{ ... }", color: "#8b5cf6" },
        { x: 400, code: "animal.speak();\n// Dog: Woof!\n// Cat: Meow!", color: "#10b981" },
        { x: 570, code: "interface Shape\n{ double area(); }\n// hide impl", color: "#f59e0b" },
      ].map((e, i) => (
        <g key={i}>
          <Arrow x1={e.x + 65} y1={260} x2={e.x + 65} y2={285} color={e.color} />
          <rect x={e.x} y={285} width={130} height={65} rx="6" fill="#1e293b" stroke={e.color + "60"} strokeWidth="1" />
          {e.code.split("\n").map((line, j) => (
            <text key={j} x={e.x + 10} y={302 + j * 15} fill="#94a3b8" fontSize="8.5" fontFamily="'Fira Code', monospace">
              {line}
            </text>
          ))}
        </g>
      ))}
      <text x="380" y="400" textAnchor="middle" fill="#6366f1" fontSize="10" fontFamily="Inter, sans-serif">
        Together these principles create maintainable, reusable, and scalable code
      </text>
    </svg>
  );
}

/* ── Inheritance Hierarchy ───────────────────────────────── */
function DiagramInheritance() {
  return (
    <svg viewBox="0 0 760 420" style={{ width: "100%", height: "100%" }}>
      <rect width="760" height="420" fill="#0a0a0f" />
      <text x="380" y="25" textAnchor="middle" fill="#94a3b8" fontSize="13" fontFamily="Inter, sans-serif">
        Inheritance — Class Hierarchy &amp; Method Resolution
      </text>

      {/* Animal — root */}
      <Box x={295} y={45} w={170} h={55} color="#8b5cf6" label="Animal (Parent)" sublabel="name, sound\nspeak() eat() move()" />

      {/* Arrows down */}
      <Arrow x1={295} y1={95} x2={175} y2={145} color="#8b5cf6" />
      <Arrow x1={380} y1={100} x2={380} y2={145} color="#8b5cf6" />
      <Arrow x1={465} y1={95} x2={585} y2={145} color="#8b5cf6" />

      {/* Children */}
      <Box x={80}  y={145} w={160} h={60} color="#3b82f6" label="Dog (Child)" sublabel="breed\nspeak()→'Woof'\nfetch()" />
      <Box x={300} y={145} w={160} h={60} color="#3b82f6" label="Cat (Child)" sublabel="indoor\nspeak()→'Meow'\npurr()" />
      <Box x={520} y={145} w={160} h={60} color="#3b82f6" label="Bird (Child)" sublabel="wingspan\nspeak()→'Tweet'\nfly()" />

      {/* Grandchildren */}
      <Arrow x1={160} y1={205} x2={120} y2={255} color="#06b6d4" />
      <Arrow x1={160} y1={205} x2={215} y2={255} color="#06b6d4" />

      <Box x={50}  y={255} w={130} h={55} color="#06b6d4" label="GoldenRetriever" sublabel="extends Dog\nguide()" />
      <Box x={195} y={255} w={130} h={55} color="#06b6d4" label="Labrador" sublabel="extends Dog\nswim()" />

      {/* super keyword annotation */}
      <rect x={420} y={260} w={300} h={100} rx="8" fill="#1e293b" stroke="#334155" strokeWidth="1" />
      <text x={570} y={282} textAnchor="middle" fill="#f59e0b" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">Key Rules:</text>
      {[
        "• extends = IS-A relationship",
        "• Child inherits all public/protected members",
        "• @Override to change parent behavior",
        "• super() calls parent constructor",
        "• Java allows single inheritance only",
      ].map((t, i) => (
        <text key={i} x={430} y={298 + i * 14} fill="#94a3b8" fontSize="9" fontFamily="Inter, sans-serif">{t}</text>
      ))}
    </svg>
  );
}

/* ── Collections Framework ───────────────────────────────── */
function DiagramCollections() {
  return (
    <svg viewBox="0 0 760 420" style={{ width: "100%", height: "100%" }}>
      <rect width="760" height="420" fill="#0a0a0f" />
      <text x="380" y="25" textAnchor="middle" fill="#94a3b8" fontSize="13" fontFamily="Inter, sans-serif">
        Java Collections Framework Hierarchy
      </text>

      {/* Iterable at top */}
      <Box x={300} y={38} w={160} h={35} color="#475569" label="Iterable<E>" sublabel="«interface»" />
      <Arrow x1={380} y1={73} x2={380} y2={100} color="#475569" />

      {/* Collection */}
      <Box x={295} y={100} w={170} h={35} color="#8b5cf6" label="Collection<E>" sublabel="«interface»" />

      {/* Three branches */}
      <Arrow x1={295} y1={133} x2={175} y2={163} color="#8b5cf6" />
      <Arrow x1={380} y1={135} x2={380} y2={163} color="#8b5cf6" />
      <Arrow x1={465} y1={133} x2={590} y2={163} color="#8b5cf6" />

      {/* List, Set, Queue interfaces */}
      <Box x={90}  y={163} w={150} h={35} color="#3b82f6" label="List<E>" sublabel="ordered, duplicates OK" />
      <Box x={295} y={163} w={170} h={35} color="#10b981" label="Set<E>" sublabel="no duplicates" />
      <Box x={510} y={163} w={160} h={35} color="#f59e0b" label="Queue<E>" sublabel="FIFO ordering" />

      {/* List implementations */}
      <Arrow x1={165} y1={198} x2={90}  y2={240} color="#3b82f6" />
      <Arrow x1={165} y1={198} x2={205} y2={240} color="#3b82f6" />
      <Box x={25}  y={240} w={130} h={45} color="#3b82f6" label="ArrayList" sublabel="dynamic array\nO(1) get, O(n) insert" />
      <Box x={160} y={240} w={130} h={45} color="#3b82f6" label="LinkedList" sublabel="doubly linked\nO(1) insert, O(n) get" />

      {/* Set implementations */}
      <Arrow x1={380} y1={198} x2={310} y2={240} color="#10b981" />
      <Arrow x1={380} y1={198} x2={430} y2={240} color="#10b981" />
      <Box x={245} y={240} w={120} h={45} color="#10b981" label="HashSet" sublabel="O(1) ops\nunordered" />
      <Box x={375} y={240} w={125} h={45} color="#10b981" label="TreeSet" sublabel="sorted\nO(log n)" />

      {/* Queue implementations */}
      <Arrow x1={590} y1={198} x2={510} y2={240} color="#f59e0b" />
      <Arrow x1={590} y1={198} x2={640} y2={240} color="#f59e0b" />
      <Box x={445} y={240} w={120} h={45} color="#f59e0b" label="ArrayDeque" sublabel="Stack/Queue\nno null" />
      <Box x={580} y={240} w={140} h={45} color="#f59e0b" label="PriorityQueue" sublabel="heap-ordered\nO(log n)" />

      {/* Map (separate hierarchy) */}
      <rect x={20} y={335} width={720} height={65} rx="8" fill="#6366f110" stroke="#6366f1" strokeWidth="1.5" />
      <text x={380} y={355} textAnchor="middle" fill="#6366f1" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">
        Map&lt;K,V&gt; — separate hierarchy (not Collection)
      </text>
      {[
        ["HashMap",    "#6366f1", "O(1) · unordered"],
        ["TreeMap",    "#8b5cf6", "sorted keys · O(log n)"],
        ["LinkedHashMap","#06b6d4","insertion order"],
        ["ConcurrentHashMap","#f97316","thread-safe"],
      ].map(([lbl, col, sub], i) => (
        <g key={lbl}>
          <rect x={30 + i * 185} y={363} width={165} height={30} rx="5" fill={col + "20"} stroke={col} strokeWidth="1" />
          <text x={112 + i * 185} y={374} textAnchor="middle" fill={col} fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">{lbl}</text>
          <text x={112 + i * 185} y={386} textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="Inter, sans-serif">{sub}</text>
        </g>
      ))}
    </svg>
  );
}

/* ── Exception Hierarchy ─────────────────────────────────── */
function DiagramExceptions() {
  return (
    <svg viewBox="0 0 760 420" style={{ width: "100%", height: "100%" }}>
      <rect width="760" height="420" fill="#0a0a0f" />
      <text x="380" y="25" textAnchor="middle" fill="#94a3b8" fontSize="13" fontFamily="Inter, sans-serif">
        Java Exception Hierarchy
      </text>

      <Box x={300} y={38} w={160} h={38} color="#94a3b8" label="Throwable" sublabel="getMessage() printStackTrace()" />
      <Arrow x1={290} y1={76} x2={190} y2={108} color="#94a3b8" />
      <Arrow x1={470} y1={76} x2={560} y2={108} color="#94a3b8" />

      <Box x={90}  y={108} w={200} h={38} color="#ef4444" label="Error" sublabel="JVM-level — do NOT catch" />
      <Box x={460} y={108} w={200} h={38} color="#f59e0b" label="Exception" sublabel="application-level" />

      {/* Error children */}
      <Arrow x1={190} y1={146} x2={100} y2={178} color="#ef4444" />
      <Arrow x1={190} y1={146} x2={220} y2={178} color="#ef4444" />
      <Box x={25}  y={178} w={145} h={38} color="#ef4444" label="OutOfMemoryError" />
      <Box x={150} y={178} width={150} h={38} color="#ef4444" label="StackOverflowError" />

      {/* Exception children */}
      <Arrow x1={555} y1={146} x2={445} y2={178} color="#f59e0b" />
      <Arrow x1={565} y1={146} x2={665} y2={178} color="#f59e0b" />
      <Box x={360} y={178} w={160} h={38} color="#10b981" label="Checked Exceptions" sublabel="must handle or declare" />
      <Box x={555} y={178} w={180} h={38} color="#ef4444" label="RuntimeException" sublabel="unchecked — optional catch" />

      {/* Checked examples */}
      <Arrow x1={440} y1={216} x2={360} y2={248} color="#10b981" />
      <Arrow x1={440} y1={216} x2={500} y2={248} color="#10b981" />
      <Box x={285} y={248} w={140} h={32} color="#10b981" label="IOException" />
      <Box x={440} y={248} w={140} h={32} color="#10b981" label="SQLException" />

      {/* Runtime examples */}
      <Arrow x1={645} y1={216} x2={565} y2={248} color="#ef4444" />
      <Arrow x1={645} y1={216} x2={665} y2={248} color="#ef4444" />
      <Arrow x1={645} y1={216} x2={720} y2={248} color="#ef4444" />
      <Box x={490} y={248} w={140} h={32} color="#ef4444" label="NullPointerEx." />
      <Box x={645} y={248} w={100} h={32} color="#ef4444" label="ArrayIndexEx." />

      {/* try-catch reminder */}
      <rect x={20} y={320} width={720} height={75} rx="8" fill="#1e293b" stroke="#334155" strokeWidth="1" />
      <text x={380} y={340} textAnchor="middle" fill="#f59e0b" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">
        try-catch-finally syntax
      </text>
      {[
        "try { risky code } catch (IOException e) { handle } catch (Exception e) { fallback } finally { always runs }",
        "Checked: compiler forces you to handle (throws clause or try-catch)",
        "Unchecked (RuntimeException): optional — indicates programming bugs",
      ].map((t, i) => (
        <text key={i} x={35} y={358 + i * 13} fill="#94a3b8" fontSize="9" fontFamily="Inter, sans-serif">{t}</text>
      ))}
    </svg>
  );
}

/* ── Thread Lifecycle ─────────────────────────────────────── */
function DiagramThreads() {
  return (
    <svg viewBox="0 0 760 420" style={{ width: "100%", height: "100%" }}>
      <rect width="760" height="420" fill="#0a0a0f" />
      <text x="380" y="25" textAnchor="middle" fill="#94a3b8" fontSize="13" fontFamily="Inter, sans-serif">
        Thread Lifecycle &amp; States in Java
      </text>

      {/* States */}
      <Box x={50}  y={60}  w={140} h={55} color="#6366f1" label="NEW"       sublabel="Thread created\nnot started" />
      <Box x={310} y={60}  w={140} h={55} color="#3b82f6" label="RUNNABLE"  sublabel="start() called\nwaiting for CPU" />
      <Box x={560} y={60}  w={160} h={55} color="#10b981" label="RUNNING"   sublabel="CPU assigned\nexecuting run()" />
      <Box x={310} y={200} w={140} h={55} color="#f59e0b" label="WAITING"   sublabel="wait() / join()\nno timeout" />
      <Box x={310} y={310} w={140} h={55} color="#f97316" label="TIMED_WAITING" sublabel="sleep(ms)\nwait(timeout)" />
      <Box x={560} y={200} w={160} h={55} color="#8b5cf6" label="BLOCKED"   sublabel="waiting for\nmonitor lock" />
      <Box x={50}  y={200} w={140} h={55} color="#ef4444" label="TERMINATED" sublabel="run() completed\nor exception" />

      {/* Arrows */}
      <Arrow x1={190} y1={87} x2={310} y2={87} color="#6366f1" />
      <text x={250} y={80} textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="Inter, sans-serif">start()</text>

      <Arrow x1={450} y1={87} x2={560} y2={87} color="#3b82f6" />
      <text x={505} y={80} textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="Inter, sans-serif">CPU schedules</text>

      <Arrow x1={640} y1={115} x2={640} y2={200} color="#ef4444" />
      <text x={655} y={162} fill="#94a3b8" fontSize="9" fontFamily="Inter, sans-serif">lock needed</text>

      <Arrow x1={560} y1={87} x2={450} y2={87} color="#10b981" />
      <text x={505} y={100} textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="Inter, sans-serif">preempted</text>

      <Arrow x1={380} y1={115} x2={380} y2={200} color="#f59e0b" />
      <text x={395} y={158} fill="#94a3b8" fontSize="9" fontFamily="Inter, sans-serif">wait()</text>

      <Arrow x1={380} y1={200} x2={380} y2={155} color="#f59e0b" />
      <text x={330} y={185} fill="#10b981" fontSize="9" fontFamily="Inter, sans-serif">notify()</text>

      <Arrow x1={380} y1={255} x2={380} y2={310} color="#f97316" />
      <text x={395} y={285} fill="#94a3b8" fontSize="9" fontFamily="Inter, sans-serif">sleep(ms)</text>

      <Arrow x1={380} y1={310} x2={380} y2={280} color="#f97316" />
      <text x={330} y={305} fill="#10b981" fontSize="9" fontFamily="Inter, sans-serif">timeout</text>

      <Arrow x1={640} y1={87} x2={190} y2={225} color="#10b981" />
      <text x={430} y={185} textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="Inter, sans-serif">run() ends</text>

      <text x="380" y="400" textAnchor="middle" fill="#6366f1" fontSize="10" fontFamily="Inter, sans-serif">
        Thread Scheduler (OS) decides transitions between RUNNABLE and RUNNING
      </text>
    </svg>
  );
}

/* ── Java 8 Streams Pipeline ─────────────────────────────── */
function DiagramStreams() {
  const stages = [
    { label: "Source",    sub: "Collection\nArray · File", color: "#3b82f6", x: 30  },
    { label: "filter()",  sub: "Predicate\nremoves elements", color: "#8b5cf6", x: 170 },
    { label: "map()",     sub: "Function\ntransforms type", color: "#8b5cf6", x: 310 },
    { label: "sorted()",  sub: "Comparator\nordering", color: "#8b5cf6", x: 450 },
    { label: "Terminal",  sub: "collect()\ncount · forEach", color: "#10b981", x: 590 },
  ];
  return (
    <svg viewBox="0 0 760 420" style={{ width: "100%", height: "100%" }}>
      <rect width="760" height="420" fill="#0a0a0f" />
      <text x="380" y="25" textAnchor="middle" fill="#94a3b8" fontSize="13" fontFamily="Inter, sans-serif">
        Java 8 Streams — Lazy Pipeline Processing
      </text>

      {/* Pipeline boxes */}
      {stages.map((s, i) => (
        <g key={s.label}>
          <rect x={s.x} y={60} width={120} height={60} rx="8" fill={s.color + "20"} stroke={s.color} strokeWidth="2" />
          <text x={s.x + 60} y={83} textAnchor="middle" fill={s.color} fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">{s.label}</text>
          {s.sub.split("\n").map((line, j) => (
            <text key={j} x={s.x + 60} y={97 + j * 13} textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="Inter, sans-serif">{line}</text>
          ))}
          {i < stages.length - 1 && (
            <Arrow x1={s.x + 120} y1={90} x2={s.x + 140} y2={90} color={s.color} />
          )}
        </g>
      ))}

      {/* Lazy evaluation note */}
      <rect x={30} y={150} width={700} height={40} rx="6" fill="#f59e0b10" stroke="#f59e0b" strokeWidth="1" />
      <text x={380} y={167} textAnchor="middle" fill="#f59e0b" fontSize="10" fontFamily="Inter, sans-serif">
        Intermediate ops (filter, map, sorted) are LAZY — they don't run until a terminal operation is called
      </text>
      <text x={380} y={181} textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="Inter, sans-serif">
        Stream pipeline is built first, then executed in one pass — elements flow through all stages one at a time
      </text>

      {/* Code example */}
      <rect x={30} y={205} width={700} height={175} rx="8" fill="#0f172a" stroke="#1e293b" strokeWidth="1" />
      <text x={50} y={228} fill="#8b5cf6" fontSize="11" fontFamily="'Fira Code', monospace">List&lt;String&gt; result = employees.stream()</text>
      <text x={50} y={248} fill="#3b82f6" fontSize="11" fontFamily="'Fira Code', monospace">    .filter(e -&gt; e.getSalary() &gt; 50_000)  // intermediate</text>
      <text x={50} y={268} fill="#3b82f6" fontSize="11" fontFamily="'Fira Code', monospace">    .map(Employee::getName)                // intermediate</text>
      <text x={50} y={288} fill="#3b82f6" fontSize="11" fontFamily="'Fira Code', monospace">    .sorted()                              // intermediate</text>
      <text x={50} y={308} fill="#10b981" fontSize="11" fontFamily="'Fira Code', monospace">    .collect(Collectors.toList());         // terminal — triggers</text>
      <text x={50} y={328} fill="#94a3b8" fontSize="10" fontFamily="'Fira Code', monospace">// Without collect(), nothing runs! Streams are lazy.</text>
      <text x={50} y={348} fill="#f59e0b" fontSize="10" fontFamily="'Fira Code', monospace">// Other terminals: count(), findFirst(), reduce(), toArray()</text>
    </svg>
  );
}

/* ── REST API Flow ────────────────────────────────────────── */
function DiagramRestAPI() {
  const layers = [
    { label: "Client (Browser/App)", sub: "HTTP Request: GET /api/products", color: "#3b82f6" },
    { label: "Controller Layer",     sub: "@RestController · @GetMapping · ResponseEntity", color: "#8b5cf6" },
    { label: "Service Layer",        sub: "@Service · Business Logic · Validation", color: "#10b981" },
    { label: "Repository Layer",     sub: "@Repository · JPA · Database Query", color: "#f59e0b" },
    { label: "Database",             sub: "PostgreSQL / MySQL · Returns rows", color: "#475569" },
  ];
  return (
    <svg viewBox="0 0 760 420" style={{ width: "100%", height: "100%" }}>
      <rect width="760" height="420" fill="#0a0a0f" />
      <text x="380" y="25" textAnchor="middle" fill="#94a3b8" fontSize="13" fontFamily="Inter, sans-serif">
        Spring Boot REST API — Request Lifecycle
      </text>

      {layers.map((l, i) => (
        <g key={l.label}>
          <rect x={80} y={45 + i * 70} width={600} height={50} rx="8"
            fill={l.color + "18"} stroke={l.color} strokeWidth={i === 0 || i === 4 ? 2 : 1.5} />
          <text x={380} y={63 + i * 70} textAnchor="middle" fill={l.color} fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">
            {l.label}
          </text>
          <text x={380} y={79 + i * 70} textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="Inter, sans-serif">
            {l.sub}
          </text>
          {i < layers.length - 1 && (
            <>
              <Arrow x1={380} y1={95 + i * 70} x2={380} y2={110 + i * 70} color={l.color} />
              <Arrow x1={420} y1={110 + i * 70} x2={420} y2={95 + i * 70} color="#94a3b8" dashed />
            </>
          )}
        </g>
      ))}

      <text x="680" y="90" textAnchor="middle" fill="#10b981" fontSize="9" fontFamily="Inter, sans-serif">
        Request ↓
      </text>
      <text x="680" y="340" textAnchor="middle" fill="#3b82f6" fontSize="9" fontFamily="Inter, sans-serif">
        Response ↑
      </text>
      <text x="380" y="408" textAnchor="middle" fill="#6366f1" fontSize="10" fontFamily="Inter, sans-serif">
        Separation of concerns: each layer has one responsibility · JSON serialized automatically
      </text>
    </svg>
  );
}

/* ── SQL JOINs ────────────────────────────────────────────── */
function DiagramJoins() {
  return (
    <svg viewBox="0 0 760 420" style={{ width: "100%", height: "100%" }}>
      <rect width="760" height="420" fill="#0a0a0f" />
      <text x="380" y="25" textAnchor="middle" fill="#94a3b8" fontSize="13" fontFamily="Inter, sans-serif">
        SQL JOINs — Visual Comparison
      </text>

      {[
        { label: "INNER JOIN",       desc: "Only matching rows", color: "#6366f1", cx1: 95, cx2: 130, fill: "url(#inner)", x: 20,  y: 45 },
        { label: "LEFT JOIN",        desc: "All left + matching right", color: "#3b82f6", cx1: 275, cx2: 310, fill: "url(#left)", x: 200, y: 45 },
        { label: "RIGHT JOIN",       desc: "All right + matching left", color: "#8b5cf6", cx1: 455, cx2: 490, fill: "url(#right)", x: 380, y: 45 },
        { label: "FULL OUTER JOIN",  desc: "All rows from both tables", color: "#f59e0b", cx1: 635, cx2: 670, fill: "url(#full)", x: 560, y: 45 },
      ].map((j, i) => {
        const bx = 20 + i * 180;
        const by = 55;
        const lcx = bx + 55, rcx = bx + 95, cy = by + 75, r = 45;
        const fill = i === 0 ? "#6366f160" : i === 1 ? "#3b82f6" : i === 2 ? "#8b5cf6" : "#f59e0b";
        return (
          <g key={j.label}>
            <text x={bx + 90} y={by} textAnchor="middle" fill={j.color} fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">{j.label}</text>
            {/* Left circle */}
            <circle cx={lcx} cy={cy} r={r} fill={i === 0 ? "none" : i === 1 ? fill + "40" : "none"}
              stroke={j.color} strokeWidth="1.5" opacity="0.8" />
            {/* Right circle */}
            <circle cx={rcx} cy={cy} r={r} fill={i === 0 ? "none" : i === 2 ? fill + "40" : i === 3 ? fill + "40" : "none"}
              stroke={j.color} strokeWidth="1.5" opacity="0.8" />
            {/* Intersection fill */}
            <clipPath id={`lclip${i}`}><circle cx={lcx} cy={cy} r={r} /></clipPath>
            <clipPath id={`rclip${i}`}><circle cx={rcx} cy={cy} r={r} /></clipPath>
            {(i === 0 || i === 3) && (
              <circle cx={rcx} cy={cy} r={r} fill={fill + "50"} clipPath={`url(#lclip${i})`} />
            )}
            {i !== 0 && i !== 3 && (
              <circle cx={rcx} cy={cy} r={r} fill={fill + "40"} clipPath={i === 1 ? `url(#rclip${i})` : `url(#lclip${i})`} />
            )}
            {/* Labels */}
            <text x={lcx - 10} y={cy + 4} textAnchor="middle" fill="#fff" fontSize="9" fontFamily="Inter, sans-serif">Left</text>
            <text x={rcx + 10} y={cy + 4} textAnchor="middle" fill="#fff" fontSize="9" fontFamily="Inter, sans-serif">Right</text>
            <text x={bx + 90} y={by + 140} textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="Inter, sans-serif">{j.desc}</text>
          </g>
        );
      })}

      {/* Example query */}
      <rect x={30} y={225} width={700} height={170} rx="8" fill="#0f172a" stroke="#1e293b" strokeWidth="1" />
      <text x={50} y={248} fill="#94a3b8" fontSize="11" fontFamily="'Fira Code', monospace">-- INNER: orders with customer names</text>
      <text x={50} y={266} fill="#6366f1" fontSize="11" fontFamily="'Fira Code', monospace">SELECT c.name, o.total FROM customers c INNER JOIN orders o ON c.id = o.customer_id;</text>
      <text x={50} y={290} fill="#94a3b8" fontSize="11" fontFamily="'Fira Code', monospace">-- LEFT: all customers, NULL if no orders</text>
      <text x={50} y={308} fill="#3b82f6" fontSize="11" fontFamily="'Fira Code', monospace">SELECT c.name, o.total FROM customers c LEFT JOIN orders o ON c.id = o.customer_id;</text>
      <text x={50} y={332} fill="#94a3b8" fontSize="11" fontFamily="'Fira Code', monospace">-- Anti-join: customers with NO orders</text>
      <text x={50} y={350} fill="#f59e0b" fontSize="11" fontFamily="'Fira Code', monospace">SELECT c.name FROM customers c LEFT JOIN orders o ON c.id=o.customer_id WHERE o.id IS NULL;</text>
      <text x={50} y={378} fill="#94a3b8" fontSize="9" fontFamily="Inter, sans-serif">Tip: Prefer LEFT JOIN over RIGHT JOIN (rewrite as LEFT by swapping table order)</text>
    </svg>
  );
}

/* ── Kafka Pub/Sub Architecture ──────────────────────────── */
function DiagramKafka() {
  return (
    <svg viewBox="0 0 760 420" style={{ width: "100%", height: "100%" }}>
      <rect width="760" height="420" fill="#0a0a0f" />
      <text x="380" y="25" textAnchor="middle" fill="#94a3b8" fontSize="13" fontFamily="Inter, sans-serif">
        Apache Kafka — Distributed Event Streaming Architecture
      </text>

      {/* Producers */}
      <text x="95" y="55" textAnchor="middle" fill="#3b82f6" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">Producers</text>
      {["Order Service", "Payment Svc", "User Service"].map((p, i) => (
        <g key={p}>
          <Box x={20} y={65 + i * 70} w={150} h={50} color="#3b82f6" label={p} sublabel="publishes events" />
          <Arrow x1={170} y1={90 + i * 70} x2={225} y2={90 + i * 70} color="#3b82f6" />
        </g>
      ))}

      {/* Kafka Cluster */}
      <rect x={225} y={50} width={310} height={300} rx="12" fill="#f59e0b0a" stroke="#f59e0b" strokeWidth="2" />
      <text x="380" y="73" textAnchor="middle" fill="#f59e0b" fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">Kafka Cluster</text>

      {/* Topics/Partitions */}
      {["orders (3 partitions)", "payments (2 partitions)", "users (2 partitions)"].map((t, i) => (
        <g key={t}>
          <rect x={240} y={85 + i * 85} width={280} height={65} rx="8" fill="#f59e0b15" stroke="#f59e0b80" strokeWidth="1" />
          <text x={380} y={104 + i * 85} textAnchor="middle" fill="#f59e0b" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">
            Topic: {t.split(" ")[0]}
          </text>
          {/* Partition visualization */}
          {[...Array(t.includes("3") ? 3 : 2)].map((_, j) => (
            <g key={j}>
              <rect x={245 + j * 88} y={112 + i * 85} width={80} height={28} rx="4" fill="#f59e0b25" stroke="#f59e0b50" strokeWidth="1" />
              <text x={285 + j * 88} y={130 + i * 85} textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="Inter, sans-serif">
                P{j} [0..N]
              </text>
            </g>
          ))}
        </g>
      ))}

      {/* Consumers */}
      <text x="665" y="55" textAnchor="middle" fill="#10b981" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">Consumer Groups</text>
      {[
        ["Fulfillment Grp", "#10b981"],
        ["Analytics Grp",   "#8b5cf6"],
        ["Notification Grp","#06b6d4"],
      ].map(([p, col], i) => (
        <g key={p}>
          <Arrow x1={535} y1={90 + i * 70} x2={590} y2={90 + i * 70} color={col} />
          <Box x={590} y={65 + i * 70} w={150} h={50} color={col} label={p} sublabel="offset tracked per group" />
        </g>
      ))}

      {/* Broker nodes */}
      <rect x={225} y={365} width={310} height={40} rx="6" fill="#1e293b" stroke="#334155" strokeWidth="1" />
      <text x={380} y={380} textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="Inter, sans-serif">
        3 Brokers · Replication factor=3 · ZooKeeper / KRaft coordination
      </text>
      <text x={380} y={393} textAnchor="middle" fill="#6366f1" fontSize="9" fontFamily="Inter, sans-serif">
        Messages retained 7 days · Each consumer group tracks own offset independently
      </text>
    </svg>
  );
}

/* ── Kubernetes Architecture ─────────────────────────────── */
function DiagramK8s() {
  return (
    <svg viewBox="0 0 760 420" style={{ width: "100%", height: "100%" }}>
      <rect width="760" height="420" fill="#0a0a0f" />
      <text x="380" y="25" textAnchor="middle" fill="#94a3b8" fontSize="13" fontFamily="Inter, sans-serif">
        Kubernetes Cluster Architecture
      </text>

      {/* Control Plane */}
      <rect x={30} y={40} width={700} height={130} rx="10" fill="#6366f10a" stroke="#6366f1" strokeWidth="2" />
      <text x={380} y={60} textAnchor="middle" fill="#6366f1" fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">
        Control Plane (Master)
      </text>
      {[
        { label: "API Server",         sub: "kubectl talks here\ncluster entry point", color: "#3b82f6", x: 50 },
        { label: "Scheduler",          sub: "assigns pods\nto nodes", color: "#8b5cf6", x: 220 },
        { label: "Controller Manager", sub: "watches desired\nvs actual state", color: "#10b981", x: 390 },
        { label: "etcd",               sub: "cluster state\nkey-value store", color: "#f59e0b", x: 570 },
      ].map((c) => (
        <Box key={c.label} x={c.x} y={70} w={150} h={85} color={c.color} label={c.label} sublabel={c.sub} />
      ))}

      {/* Worker Nodes */}
      <text x={380} y={200} textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="Inter, sans-serif">
        — Worker Nodes —
      </text>

      {["Node 1", "Node 2", "Node 3"].map((n, i) => (
        <g key={n}>
          <rect x={30 + i * 240} y={215} width={220} height={175} rx="8" fill="#3b82f610" stroke="#3b82f6" strokeWidth="1.5" />
          <text x={140 + i * 240} y={233} textAnchor="middle" fill="#3b82f6" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">{n}</text>
          <text x={140 + i * 240} y={247} textAnchor="middle" fill="#64748b" fontSize="8" fontFamily="Inter, sans-serif">kubelet · kube-proxy</text>
          {/* Pods */}
          {["Pod A", "Pod B"].map((p, j) => (
            <g key={p}>
              <rect x={45 + i * 240 + j * 100} y={258} width={88} height={55} rx="5" fill="#8b5cf620" stroke="#8b5cf6" strokeWidth="1" />
              <text x={89 + i * 240 + j * 100} y={277} textAnchor="middle" fill="#8b5cf6" fontSize="9" fontWeight="600" fontFamily="Inter, sans-serif">{p}</text>
              <text x={89 + i * 240 + j * 100} y={290} textAnchor="middle" fill="#94a3b8" fontSize="7" fontFamily="Inter, sans-serif">container1</text>
              <text x={89 + i * 240 + j * 100} y={302} textAnchor="middle" fill="#94a3b8" fontSize="7" fontFamily="Inter, sans-serif">container2</text>
            </g>
          ))}
          {/* Service */}
          <rect x={45 + i * 240} y={325} width={188} height={35} rx="4" fill="#10b98120" stroke="#10b981" strokeWidth="1" />
          <text x={139 + i * 240} y={338} textAnchor="middle" fill="#10b981" fontSize="9" fontFamily="Inter, sans-serif">Service (ClusterIP)</text>
          <text x={139 + i * 240} y={350} textAnchor="middle" fill="#94a3b8" fontSize="7" fontFamily="Inter, sans-serif">load-balances across pods</text>
        </g>
      ))}

      <text x="380" y="408" textAnchor="middle" fill="#6366f1" fontSize="10" fontFamily="Inter, sans-serif">
        kubectl → API Server → Scheduler assigns pods → kubelet runs containers on assigned node
      </text>
    </svg>
  );
}

/* ── AWS Cloud Service Models ──────────────────────────────── */
function DiagramAWS() {
  return (
    <svg viewBox="0 0 760 420" style={{ width: "100%", height: "100%" }}>
      <rect width="760" height="420" fill="#0a0a0f" />
      <text x="380" y="25" textAnchor="middle" fill="#94a3b8" fontSize="13" fontFamily="Inter, sans-serif">
        AWS Cloud Service Models &amp; Key Services
      </text>

      {/* IaaS */}
      <rect x={20} y={45} width={220} height={310} rx="10" fill="#f59e0b0a" stroke="#f59e0b" strokeWidth="2" />
      <text x={130} y={68} textAnchor="middle" fill="#f59e0b" fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">IaaS</text>
      <text x={130} y={84} textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="Inter, sans-serif">Infrastructure as a Service</text>
      {["EC2 (VMs)", "S3 (Storage)", "VPC (Network)", "EBS (Block Store)", "Elastic IP"].map((s, i) => (
        <g key={s}>
          <rect x={35} y={95 + i * 48} width={190} height={38} rx="6" fill="#f59e0b18" stroke="#f59e0b50" strokeWidth="1" />
          <text x={130} y={118 + i * 48} textAnchor="middle" fill="#f59e0b" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">{s}</text>
        </g>
      ))}

      {/* PaaS */}
      <rect x={270} y={45} width={220} height={310} rx="10" fill="#3b82f60a" stroke="#3b82f6" strokeWidth="2" />
      <text x={380} y={68} textAnchor="middle" fill="#3b82f6" fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">PaaS</text>
      <text x={380} y={84} textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="Inter, sans-serif">Platform as a Service</text>
      {["RDS (Managed DB)", "Elastic Beanstalk", "Lambda (FaaS)", "ECS / Fargate", "API Gateway"].map((s, i) => (
        <g key={s}>
          <rect x={285} y={95 + i * 48} width={190} height={38} rx="6" fill="#3b82f618" stroke="#3b82f650" strokeWidth="1" />
          <text x={380} y={118 + i * 48} textAnchor="middle" fill="#3b82f6" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">{s}</text>
        </g>
      ))}

      {/* SaaS / Management */}
      <rect x={520} y={45} width={220} height={310} rx="10" fill="#10b9810a" stroke="#10b981" strokeWidth="2" />
      <text x={630} y={68} textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">Security &amp; Ops</text>
      <text x={630} y={84} textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="Inter, sans-serif">Cross-cutting concerns</text>
      {["IAM (Auth/Roles)", "CloudWatch (Logs)", "Route 53 (DNS)", "CloudFront (CDN)", "KMS (Encryption)"].map((s, i) => (
        <g key={s}>
          <rect x={535} y={95 + i * 48} width={190} height={38} rx="6" fill="#10b98118" stroke="#10b98150" strokeWidth="1" />
          <text x={630} y={118 + i * 48} textAnchor="middle" fill="#10b981" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">{s}</text>
        </g>
      ))}

      <text x="380" y="408" textAnchor="middle" fill="#6366f1" fontSize="10" fontFamily="Inter, sans-serif">
        33+ Regions · 100+ AZs · Pay-as-you-go · Free tier available for learning
      </text>
    </svg>
  );
}

/* ── LLM Prompting Structure ──────────────────────────────── */
function DiagramLLM() {
  return (
    <svg viewBox="0 0 760 420" style={{ width: "100%", height: "100%" }}>
      <rect width="760" height="420" fill="#0a0a0f" />
      <text x="380" y="25" textAnchor="middle" fill="#94a3b8" fontSize="13" fontFamily="Inter, sans-serif">
        LLM Application Architecture — Prompt → Model → Response
      </text>

      {/* Input side */}
      <text x="145" y="55" textAnchor="middle" fill="#3b82f6" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">INPUT</text>
      <Box x={20}  y={65}  w={250} h={55} color="#3b82f6" label="System Prompt" sublabel="Sets persona, rules, output format" />
      <Box x={20}  y={135} w={250} h={55} color="#8b5cf6" label="Conversation History" sublabel="Previous messages (context window)" />
      <Box x={20}  y={205} w={250} h={55} color="#06b6d4" label="User Message" sublabel="Current request / question" />
      <Box x={20}  y={275} w={250} h={55} color="#10b981" label="Tools / Functions" sublabel="Available APIs the model can call" />

      {/* Arrows to model */}
      {[92, 162, 232, 302].map((y, i) => (
        <Arrow key={i} x1={270} y1={y} x2={335} y2={y} color="#6366f1" />
      ))}

      {/* LLM Model */}
      <rect x={335} y={55} width={200} height={310} rx="14" fill="#6366f118" stroke="#6366f1" strokeWidth="2.5" />
      <text x={435} y={85} textAnchor="middle" fill="#6366f1" fontSize="13" fontWeight="700" fontFamily="Inter, sans-serif">LLM</text>
      <text x={435} y={103} textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="Inter, sans-serif">Claude / GPT / Gemini</text>
      <text x={435} y={125} textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="Inter, sans-serif">Transformer Architecture</text>
      <text x={435} y={145} textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="Inter, sans-serif">Billions of parameters</text>

      {/* Parameters */}
      {[
        ["Temperature", "0.0–2.0 · creativity"],
        ["Max Tokens",  "output length limit"],
        ["Top P",       "nucleus sampling"],
        ["Stop Seqs",   "where to stop"],
      ].map(([k, v], i) => (
        <g key={k}>
          <rect x={350} y={165 + i * 45} width={170} height={35} rx="5" fill="#6366f120" stroke="#6366f140" strokeWidth="1" />
          <text x={435} y={179 + i * 45} textAnchor="middle" fill="#a78bfa" fontSize="9" fontWeight="600" fontFamily="Inter, sans-serif">{k}</text>
          <text x={435} y={192 + i * 45} textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="Inter, sans-serif">{v}</text>
        </g>
      ))}

      {/* Output side */}
      <text x="630" y="55" textAnchor="middle" fill="#10b981" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">OUTPUT</text>
      <Arrow x1={535} y1={180} x2={545} y2={180} color="#10b981" />
      <Arrow x1={535} y1={220} x2={545} y2={220} color="#f59e0b" />
      <Arrow x1={535} y1={260} x2={545} y2={260} color="#ef4444" />
      <Arrow x1={535} y1={300} x2={545} y2={300} color="#06b6d4" />
      <Box x={545} y={155} w={195} h={45} color="#10b981" label="Text Response" sublabel="generated completion" />
      <Box x={545} y={210} w={195} h={45} color="#f59e0b" label="JSON (structured)" sublabel="for programmatic use" />
      <Box x={545} y={265} w={195} h={45} color="#ef4444" label="Error / Refusal" sublabel="safety or policy block" />
      <Box x={545} y={320} w={195} h={45} color="#06b6d4" label="Tool Call Request" sublabel="model wants to use API" />

      <text x="380" y="408" textAnchor="middle" fill="#6366f1" fontSize="10" fontFamily="Inter, sans-serif">
        Context window = all tokens in one request (system + history + user) · tokens ≈ 4 chars each
      </text>
    </svg>
  );
}

/* ── DSA: Linked List ─────────────────────────────────────── */
function DiagramLinkedList() {
  return (
    <svg viewBox="0 0 760 420" style={{ width: "100%", height: "100%" }}>
      <rect width="760" height="420" fill="#0a0a0f" />
      <text x="380" y="25" textAnchor="middle" fill="#94a3b8" fontSize="13" fontFamily="Inter, sans-serif">
        Linked List — Singly vs Doubly Linked
      </text>

      {/* Singly Linked List */}
      <text x="380" y="52" textAnchor="middle" fill="#8b5cf6" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">
        Singly Linked List
      </text>
      <text x="60" y="80" textAnchor="middle" fill="#6366f1" fontSize="10" fontFamily="Inter, sans-serif">HEAD</text>
      {[10, 25, 40, 55, null].map((val, i) => {
        const x = 30 + i * 145;
        return (
          <g key={i}>
            {val !== null ? (
              <>
                <rect x={x} y={88} width={80} height={50} rx="5" fill="#8b5cf620" stroke="#8b5cf6" strokeWidth="1.5" />
                <text x={x + 30} y={110} textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700" fontFamily="Inter, sans-serif">{val}</text>
                <text x={x + 30} y={124} textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="Inter, sans-serif">data</text>
                <rect x={x + 60} y={88} width={20} height={50} rx="3" fill="#6366f130" stroke="#6366f1" strokeWidth="1" />
                <text x={x + 70} y={116} textAnchor="middle" fill="#6366f1" fontSize="8" fontFamily="Inter, sans-serif">→</text>
                {i < 3 && <Arrow x1={x + 80} y1={113} x2={x + 145} y2={113} color="#8b5cf6" />}
              </>
            ) : (
              <>
                <rect x={x} y={88} width={80} height={50} rx="5" fill="#47556920" stroke="#475569" strokeWidth="1.5" />
                <text x={x + 40} y={118} textAnchor="middle" fill="#475569" fontSize="11" fontFamily="Inter, sans-serif">NULL</text>
              </>
            )}
          </g>
        );
      })}

      {/* Doubly Linked List */}
      <text x="380" y="178" textAnchor="middle" fill="#3b82f6" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">
        Doubly Linked List
      </text>
      {[10, 25, 40, 55].map((val, i) => {
        const x = 80 + i * 155;
        return (
          <g key={i}>
            <rect x={x} y={188} width={20} height={55} rx="3" fill="#3b82f630" stroke="#3b82f6" strokeWidth="1" />
            <text x={x + 10} y={218} textAnchor="middle" fill="#3b82f6" fontSize="8" fontFamily="Inter, sans-serif">←</text>
            <rect x={x + 20} y={188} width={80} height={55} rx="0" fill="#3b82f618" stroke="#3b82f6" strokeWidth="1.5" />
            <text x={x + 60} y={214} textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700" fontFamily="Inter, sans-serif">{val}</text>
            <text x={x + 60} y={230} textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="Inter, sans-serif">data</text>
            <rect x={x + 100} y={188} width={20} height={55} rx="3" fill="#3b82f630" stroke="#3b82f6" strokeWidth="1" />
            <text x={x + 110} y={218} textAnchor="middle" fill="#3b82f6" fontSize="8" fontFamily="Inter, sans-serif">→</text>
            {i < 3 && (
              <>
                <Arrow x1={x + 120} y1={208} x2={x + 155} y2={208} color="#3b82f6" />
                <Arrow x1={x + 155} y1={220} x2={x + 120} y2={220} color="#6366f1" dashed />
              </>
            )}
          </g>
        );
      })}

      {/* Complexity table */}
      <rect x={30} y={275} width={700} height={115} rx="8" fill="#1e293b" stroke="#334155" strokeWidth="1" />
      <text x={380} y={295} textAnchor="middle" fill="#f59e0b" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">
        Linked List vs Array — Complexity Comparison
      </text>
      {[["Operation","Array","Singly LL","Doubly LL"],
        ["Access by index","O(1) ✓","O(n)","O(n)"],
        ["Insert at head","O(n) (shift)","O(1) ✓","O(1) ✓"],
        ["Insert at tail","O(1) amortized","O(n)","O(1) ✓"],
        ["Delete middle","O(n) (shift)","O(n)","O(n)"],
      ].map((row, i) => (
        row.map((cell, j) => (
          <text key={`${i}-${j}`} x={50 + j * 168} y={312 + i * 18}
            fill={i === 0 ? "#94a3b8" : cell.includes("✓") ? "#10b981" : "#6b7280"}
            fontSize={i === 0 ? "9" : "10"} fontWeight={i === 0 ? "600" : "400"}
            fontFamily="Inter, sans-serif">
            {cell}
          </text>
        ))
      ))}
    </svg>
  );
}

/* ── DSA: Stacks & Queues ─────────────────────────────────── */
function DiagramStacksQueues() {
  return (
    <svg viewBox="0 0 760 420" style={{ width: "100%", height: "100%" }}>
      <rect width="760" height="420" fill="#0a0a0f" />
      <text x="380" y="25" textAnchor="middle" fill="#94a3b8" fontSize="13" fontFamily="Inter, sans-serif">
        Stack (LIFO) vs Queue (FIFO)
      </text>

      {/* STACK */}
      <text x="185" y="55" textAnchor="middle" fill="#8b5cf6" fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">
        STACK — Last In, First Out
      </text>
      {/* Stack container */}
      <rect x={120} y={65} width={130} height={230} rx="4" fill="none" stroke="#8b5cf6" strokeWidth="2" />
      {/* Stack items */}
      {[["D (top)", "#8b5cf6"], ["C", "#8b5cf690"], ["B", "#8b5cf660"], ["A (bottom)", "#8b5cf640"]].map(([lbl, col], i) => (
        <g key={lbl}>
          <rect x={122} y={67 + i * 56} width={126} height={54} rx="0" fill={col + "30"} stroke={col} strokeWidth="1" />
          <text x={185} y={97 + i * 56} textAnchor="middle" fill="#fff" fontSize="12" fontWeight={i === 0 ? "700" : "400"} fontFamily="Inter, sans-serif">
            {lbl}
          </text>
        </g>
      ))}
      {/* Push arrow */}
      <Arrow x1={310} y1={90} x2={255} y2={90} color="#10b981" />
      <text x={340} y={93} fill="#10b981" fontSize="10" fontFamily="Inter, sans-serif">push()</text>
      <Arrow x1={255} y1={115} x2={315} y2={115} color="#ef4444" />
      <text x={320} y={118} fill="#ef4444" fontSize="10" fontFamily="Inter, sans-serif">pop()</text>
      <Arrow x1={255} y1={140} x2={315} y2={140} color="#f59e0b" dashed />
      <text x={320} y={143} fill="#f59e0b" fontSize="10" fontFamily="Inter, sans-serif">peek()</text>

      {/* Stack use cases */}
      <rect x={110} y={310} width={250} height={90} rx="6" fill="#1e293b" stroke="#334155" strokeWidth="1" />
      <text x={235} y={328} textAnchor="middle" fill="#f59e0b" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">Stack Use Cases</text>
      {["• Function call stack (JVM)", "• Undo/Redo operations", "• Balanced bracket checking", "• DFS graph traversal", "• Expression evaluation"].map((t, i) => (
        <text key={i} x={120} y={343 + i * 12} fill="#94a3b8" fontSize="9" fontFamily="Inter, sans-serif">{t}</text>
      ))}

      {/* Divider */}
      <line x1="410" y1="45" x2="410" y2="410" stroke="#334155" strokeWidth="1" strokeDasharray="4 4" />

      {/* QUEUE */}
      <text x="590" y="55" textAnchor="middle" fill="#3b82f6" fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">
        QUEUE — First In, First Out
      </text>
      <text x="590" y="72" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="Inter, sans-serif">
        enqueue (rear) → → → dequeue (front)
      </text>

      {/* Queue items (horizontal) */}
      {[["A (front)", "#3b82f6"], ["B", "#3b82f690"], ["C", "#3b82f660"], ["D (rear)", "#3b82f640"]].map(([lbl, col], i) => (
        <g key={lbl}>
          <rect x={432 + i * 82} y={90} width={80} height={55} rx="0" fill={col + "30"} stroke={col} strokeWidth="1.5" />
          <text x={472 + i * 82} y={121} textAnchor="middle" fill="#fff" fontSize="11" fontWeight={i === 0 ? "700" : "400"} fontFamily="Inter, sans-serif">
            {lbl}
          </text>
        </g>
      ))}
      <rect x={432} y={90} width={4} height={55} fill="#3b82f6" />
      <rect x={758} y={90} width={4} height={55} fill="#3b82f6" />

      {/* Queue arrows */}
      <Arrow x1={760} y1={78} x2={720} y2={78} color="#10b981" />
      <text x={770} y={81} fill="#10b981" fontSize="9" fontFamily="Inter, sans-serif">offer()</text>
      <Arrow x1={432} y1={165} x2={410} y2={165} color="#ef4444" />
      <text x={420} y={183} fill="#ef4444" fontSize="9" fontFamily="Inter, sans-serif">poll()</text>

      {/* Priority Queue */}
      <rect x={430} y={200} width={320} height={95} rx="8" fill="#f59e0b0a" stroke="#f59e0b" strokeWidth="1.5" />
      <text x={590} y={220} textAnchor="middle" fill="#f59e0b" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">PriorityQueue (min-heap)</text>
      <text x={590} y={236} textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="Inter, sans-serif">Poll always returns smallest (or custom comparator)</text>
      <text x={440} y={256} fill="#94a3b8" fontSize="9" fontFamily="Inter, sans-serif">offer(30) offer(10) offer(20)</text>
      <text x={440} y={272} fill="#10b981" fontSize="9" fontFamily="Inter, sans-serif">→ poll() → 10, poll() → 20, poll() → 30</text>
      <text x={440} y={288} fill="#94a3b8" fontSize="9" fontFamily="Inter, sans-serif">(natural order, not insertion order)</text>

      {/* Queue use cases */}
      <rect x={430} y={310} width={320} height={90} rx="6" fill="#1e293b" stroke="#334155" strokeWidth="1" />
      <text x={590} y={328} textAnchor="middle" fill="#f59e0b" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">Queue Use Cases</text>
      {["• Print job queue (OS)", "• BFS graph traversal", "• Task scheduling", "• Message queues (Kafka)", "• Rate limiting / sliding window"].map((t, i) => (
        <text key={i} x={440} y={343 + i * 12} fill="#94a3b8" fontSize="9" fontFamily="Inter, sans-serif">{t}</text>
      ))}
    </svg>
  );
}

/* ── JDBC Architecture ────────────────────────────────────── */
function DiagramJDBC() {
  const layers = [
    { label: "Your Java Application", sub: "DAO classes · Business Logic", color: "#3b82f6" },
    { label: "JDBC API",              sub: "java.sql.Connection · Statement · ResultSet", color: "#8b5cf6" },
    { label: "JDBC Driver Manager",   sub: "DriverManager.getConnection(url, user, pass)", color: "#6366f1" },
    { label: "JDBC Driver",           sub: "MySQL Connector · PostgreSQL Driver · Oracle OCI", color: "#f59e0b" },
    { label: "Database Server",       sub: "MySQL · PostgreSQL · Oracle · SQL Server", color: "#10b981" },
  ];
  return (
    <svg viewBox="0 0 760 420" style={{ width: "100%", height: "100%" }}>
      <rect width="760" height="420" fill="#0a0a0f" />
      <text x="380" y="25" textAnchor="middle" fill="#94a3b8" fontSize="13" fontFamily="Inter, sans-serif">
        JDBC Architecture — Java to Database Connection Layers
      </text>
      {layers.map((l, i) => (
        <g key={l.label}>
          <rect x={100} y={40 + i * 68} width={560} height={50} rx="8"
            fill={l.color + "18"} stroke={l.color} strokeWidth={i === 0 || i === 4 ? 2 : 1.5} />
          <text x={380} y={60 + i * 68} textAnchor="middle" fill={l.color} fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">
            {l.label}
          </text>
          <text x={380} y={76 + i * 68} textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="Inter, sans-serif">
            {l.sub}
          </text>
          {i < layers.length - 1 && (
            <>
              <Arrow x1={380} y1={90 + i * 68} x2={380} y2={105 + i * 68} color={l.color} />
              <Arrow x1={420} y1={105 + i * 68} x2={420} y2={90 + i * 68} color="#94a3b8" dashed />
            </>
          )}
        </g>
      ))}
      <text x="680" y="70" textAnchor="middle" fill="#10b981" fontSize="9" fontFamily="Inter, sans-serif">SQL ↓</text>
      <text x="680" y="350" textAnchor="middle" fill="#3b82f6" fontSize="9" fontFamily="Inter, sans-serif">ResultSet ↑</text>

      <rect x={100} y={392} width={560} height={22} rx="4" fill="#1e293b" />
      <text x={380} y={407} textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="Inter, sans-serif">
        Switch DB by changing JDBC URL · Same API for all databases · PreparedStatement prevents SQL injection
      </text>
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════
   GENERIC FALLBACK — concept-map style
   ═══════════════════════════════════════════════════════════ */
function FallbackDiagram({ topic }) {
  const steps = topic?.conceptSteps || [];
  const cols = Math.min(steps.length, 3);
  const boxW = 200, boxH = 80, gapX = 240, gapY = 110;
  const startX = (760 - cols * gapX + gapX - boxW) / 2;

  return (
    <svg viewBox="0 0 760 420" style={{ width: "100%", height: "100%" }}>
      <rect width="760" height="420" fill="#0a0a0f" />
      <text x="380" y="28" textAnchor="middle" fill="#94a3b8" fontSize="13" fontFamily="Inter, sans-serif">
        {topic?.title || "Concept Map"}
      </text>

      {/* Topic title node */}
      <rect x={280} y={45} width={200} height={50} rx="10" fill="#6366f128" stroke="#6366f1" strokeWidth="2" />
      <text x={380} y={74} textAnchor="middle" fill="#6366f1" fontSize="13" fontWeight="700" fontFamily="Inter, sans-serif">
        {topic?.title || "Topic"}
      </text>

      {/* Step nodes */}
      {steps.slice(0, 6).map((step, i) => {
        const row = Math.floor(i / cols), col = i % cols;
        const bx = startX + col * gapX;
        const by = 130 + row * gapY;
        const colors = ["#3b82f6","#8b5cf6","#10b981","#f59e0b","#06b6d4","#ef4444"];
        const c = colors[i % colors.length];
        return (
          <g key={step.step}>
            <Arrow x1={380} y1={95} x2={bx + boxW / 2} y2={by} color={c} />
            <rect x={bx} y={by} width={boxW} height={boxH} rx="8" fill={c + "18"} stroke={c} strokeWidth="1.5" />
            <circle cx={bx + 18} cy={by + 20} r={10} fill={c + "40"} stroke={c} strokeWidth="1" />
            <text x={bx + 18} y={by + 25} textAnchor="middle" fill={c} fontSize="10" fontWeight="700" fontFamily="Inter, sans-serif">
              {step.step}
            </text>
            <text x={bx + 30} y={by + 23} fill="#fff" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">
              {step.title}
            </text>
            <foreignObject x={bx + 10} y={by + 33} width={boxW - 20} height={40}>
              <div xmlns="http://www.w3.org/1999/xhtml" style={{
                fontSize: "8px", color: "#94a3b8", lineHeight: "1.4",
                overflow: "hidden", maxHeight: "38px"
              }}>
                {step.explanation?.slice(0, 80)}...
              </div>
            </foreignObject>
          </g>
        );
      })}

      {steps.length === 0 && (
        <text x="380" y="220" textAnchor="middle" fill="#475569" fontSize="14" fontFamily="Inter, sans-serif">
          Diagram for this topic is being prepared
        </text>
      )}
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════
   DIAGRAM REGISTRY
   ═══════════════════════════════════════════════════════════ */
const DIAGRAM_REGISTRY = {
  // Java — by topic ID (works regardless of section/phase)
  "java-basic::intro":           DiagramJavaIntro,
  "java-basic::setup":           DiagramSetup,
  "java-basic::variables":       DiagramVariables,
  "java-basic::control-flow":    DiagramControlFlow,
  "java-basic::loops":           DiagramLoops,
  "java-basic::oop":             DiagramOOP,
  "java-basic::inheritance":     DiagramInheritance,
  "java-basic::collections":     DiagramCollections,
  "java-basic::exceptions":      DiagramExceptions,
  "java-basic::threads":         DiagramThreads,
  "java-basic::streams":         DiagramStreams,
  "java-basic::jdbc":            DiagramJDBC,
  // Core Java (java-core course) — maps to same diagram components
  "java-core::oop-inheritance":      DiagramInheritance,
  "java-core::oop-polymorphism":     DiagramOOP,
  "java-core::coll-hashmap":         DiagramCollections,
  "java-core::coll-arraylist":       DiagramCollections,
  "java-core::thread-class":         DiagramThreads,
  "java-core::runnable-interface":   DiagramThreads,
  "java-core::thread-lifecycle":     DiagramThreads,
  "java-core::stream-api":           DiagramStreams,
  "java-core::lambda":               DiagramStreams,
  "java-core::jdbc-architecture":    DiagramJDBC,
  "java-core::jdbc-connectivity":    DiagramJDBC,
  // Basic Java (java-basics course) — maps to same diagram components
  "java-basics::intro":          DiagramJavaIntro,
  "java-basics::setup":          DiagramSetup,
  "java-basics::syntax":         DiagramVariables,
  "java-basics::control-stmts":  DiagramControlFlow,
  "java-basics::oop-basics":     DiagramOOP,
  "java-basics::inheritance":    DiagramInheritance,
  "java-basics::polymorphism":   DiagramOOP,
  "java-basics::collections":    DiagramCollections,
  "java-basics::exceptions":     DiagramExceptions,
  "java-basics::threads":        DiagramThreads,
  "java-basics::java8":          DiagramStreams,
  "java-basics::jdbc":           DiagramJDBC,
  // DSA
  "dsa::linked-list":            DiagramLinkedList,
  "dsa::stacks":                 DiagramStacksQueues,
  "dsa::queues":                 DiagramStacksQueues,
  // Spring Boot
  "spring-boot::rest-api":       DiagramRestAPI,
  // SQL
  "sql::joins":                  DiagramJoins,
  // Other courses
  "kafka::intro-kafka":          DiagramKafka,
  "aws::cloud-intro":            DiagramAWS,
  "kubernetes::k8s-intro":       DiagramK8s,
  "ai-agents::llm-intro":        DiagramLLM,
};

/* ═══════════════════════════════════════════════════════════
   MAIN EXPORT
   ═══════════════════════════════════════════════════════════ */
export default function TopicDiagram({ topic, course }) {
  const [fullscreen, setFullscreen] = useState(false);

  if (!topic || !course) return null;

  // JVM gets the 3D diagram
  if (topic.id === "jvm" && course.id === "java-basic") {
    return <JVMDiagram />;
  }

  // Look up topic-specific SVG diagram
  const key = `${course.id}::${topic.id}`;
  const DiagramComponent = DIAGRAM_REGISTRY[key] || null;

  const height = fullscreen ? "100vh" : "440px";

  return (
    <div
      className={`relative rounded-2xl overflow-hidden border border-white/8 ${
        fullscreen ? "fixed inset-0 z-50 rounded-none border-0" : ""
      }`}
      style={{ height, background: "#0a0a0f" }}
    >
      {/* SVG Diagram or fallback */}
      <div style={{ width: "100%", height: "100%", padding: "4px" }}>
        {DiagramComponent ? <DiagramComponent /> : <FallbackDiagram topic={topic} />}
      </div>

      {/* Fullscreen toggle */}
      <button
        onClick={() => setFullscreen((v) => !v)}
        className="absolute top-3 right-3 p-2 rounded-xl border border-white/10 text-slate-400 hover:text-white transition-colors"
        style={{ background: "rgba(0,0,0,0.5)", backdropFilter: "blur(8px)" }}
        title={fullscreen ? "Exit fullscreen" : "Fullscreen"}
      >
        {fullscreen ? (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M8 3v3a2 2 0 01-2 2H3m18 0h-3a2 2 0 01-2-2V3m0 18v-3a2 2 0 012-2h3M3 16h3a2 2 0 012 2v3"/>
          </svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3m0 18h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3"/>
          </svg>
        )}
      </button>

      {/* Topic label */}
      <div className="absolute top-3 left-3 pointer-events-none">
        <span
          className="text-xs text-slate-400 px-2.5 py-1.5 rounded-lg border border-white/10"
          style={{ background: "rgba(0,0,0,0.5)", backdropFilter: "blur(8px)" }}
        >
          {course.title} — {topic.title}
        </span>
      </div>
    </div>
  );
}
