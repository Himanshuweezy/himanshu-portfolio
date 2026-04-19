"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { problemSolverSteps } from "@/lib/data";

// ─── SVG Visuals ──────────────────────────────────────────────────────────────

function ChaosVisual() {
  const nodes = ["POS Data", "Payments", "Reports", "Invoices", "Manual", "Sheets", "AR/AP"];
  const positions: [number, number][] = [
    [40, 40], [260, 30], [160, 80], [80, 160], [240, 150], [130, 200], [290, 190],
  ];
  const lines: [number, number, number, number][] = [
    [40, 40, 160, 80], [160, 80, 260, 30], [80, 160, 160, 80],
    [160, 80, 240, 150], [240, 150, 130, 200], [130, 200, 290, 190],
    [80, 160, 130, 200], [40, 40, 80, 160],
  ];
  return (
    <svg viewBox="0 0 320 240" className="w-full" style={{ maxHeight: 240 }}>
      <defs>
        <marker id="ag" markerWidth={6} markerHeight={6} refX={3} refY={3} orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#333" />
        </marker>
      </defs>
      {lines.map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#333" strokeWidth={1} strokeDasharray="4,3" markerEnd="url(#ag)" />
      ))}
      {positions.map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 28} y={y - 14} width={56} height={28} rx={4} fill="#1A1A1A" stroke="#333" strokeWidth={1} />
          <text x={x} y={y + 4} textAnchor="middle" fill="#666" fontSize={9}>{nodes[i]}</text>
        </g>
      ))}
    </svg>
  );
}

function WrongAnswerVisual() {
  return (
    <svg viewBox="0 0 320 240" className="w-full" style={{ maxHeight: 240 }}>
      <defs>
        <marker id="ag2" markerWidth={6} markerHeight={6} refX={3} refY={3} orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#2A2A2A" />
        </marker>
      </defs>
      {([
        [40, 40, 160, 80], [160, 80, 260, 30], [80, 160, 160, 80],
        [160, 80, 240, 150], [240, 150, 130, 200],
      ] as [number, number, number, number][]).map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#2A2A2A" strokeWidth={1} strokeDasharray="4,3" markerEnd="url(#ag2)" />
      ))}
      {(["POS Data", "Payments", "Reports", "Invoices", "Manual"] as string[]).map((label, i) => {
        const pos: [number, number][] = [[40, 40], [260, 30], [160, 80], [80, 160], [240, 150]];
        const [x, y] = pos[i];
        return (
          <g key={i}>
            <rect x={x - 28} y={y - 14} width={56} height={28} rx={4} fill="#1A1A1A" stroke="#2A2A2A" strokeWidth={1} />
            <text x={x} y={y + 4} textAnchor="middle" fill="#444" fontSize={9}>{label}</text>
          </g>
        );
      })}
      <rect x={110} y={100} width={100} height={44} rx={6} fill="#1A1A1A" stroke="#555" strokeWidth={1.5} />
      <text x={160} y={120} textAnchor="middle" fill="#A0A0A0" fontSize={11} fontWeight="600">Dashboard?</text>
      <line x1={145} y1={135} x2={175} y2={135} stroke="#ef4444" strokeWidth={2} />
      <text x={186} y={140} fill="#ef4444" fontSize={14} fontWeight="700">✕</text>
    </svg>
  );
}

function DiscoveryVisual() {
  return (
    <svg viewBox="0 0 320 240" className="w-full" style={{ maxHeight: 240 }}>
      <defs>
        <marker id="agold" markerWidth={6} markerHeight={6} refX={3} refY={3} orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#D4A853" />
        </marker>
        <marker id="amuted" markerWidth={6} markerHeight={6} refX={3} refY={3} orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#666" />
        </marker>
      </defs>
      <text x={160} y={28} textAnchor="middle" fill="#D4A853" fontSize={11} fontWeight="600">Root Cause Found</text>
      <text x={160} y={46} textAnchor="middle" fill="#666" fontSize={9}>Card reconciliation missing</text>
      <rect x={20} y={100} width={72} height={40} rx={6} fill="#1A1A1A" stroke="#D4A853" strokeWidth={1.5} />
      <text x={56} y={116} textAnchor="middle" fill="#D4A853" fontSize={9} fontWeight="600">POS</text>
      <text x={56} y={130} textAnchor="middle" fill="#D4A853" fontSize={8}>System</text>
      <rect x={124} y={90} width={72} height={60} rx={6} fill="rgba(239,68,68,0.08)" stroke="#ef4444" strokeWidth={1.5} strokeDasharray="4,3" />
      <text x={160} y={116} textAnchor="middle" fill="#ef4444" fontSize={10} fontWeight="700">GAP</text>
      <text x={160} y={132} textAnchor="middle" fill="#ef4444" fontSize={8}>Manual Recon</text>
      <rect x={228} y={100} width={72} height={40} rx={6} fill="#1A1A1A" stroke="#666" strokeWidth={1} />
      <text x={264} y={116} textAnchor="middle" fill="#A0A0A0" fontSize={9}>Vendor</text>
      <text x={264} y={130} textAnchor="middle" fill="#A0A0A0" fontSize={8}>Payments</text>
      <line x1={92} y1={120} x2={124} y2={120} stroke="#D4A853" strokeWidth={2} markerEnd="url(#agold)" />
      <line x1={196} y1={120} x2={228} y2={120} stroke="#666" strokeWidth={1.5} markerEnd="url(#amuted)" />
    </svg>
  );
}

function SolutionVisual() {
  return (
    <svg viewBox="0 0 320 240" className="w-full" style={{ maxHeight: 240 }}>
      <defs>
        <marker id="agold2" markerWidth={6} markerHeight={6} refX={3} refY={3} orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#D4A853" />
        </marker>
      </defs>
      <text x={160} y={28} textAnchor="middle" fill="#D4A853" fontSize={11} fontWeight="600">Automated Flow</text>
      <text x={160} y={46} textAnchor="middle" fill="#666" fontSize={9}>No more manual reconciliation</text>
      <rect x={10} y={100} width={72} height={40} rx={6} fill="#1A1A1A" stroke="#D4A853" strokeWidth={1.5} />
      <text x={46} y={116} textAnchor="middle" fill="#D4A853" fontSize={9} fontWeight="600">POS</text>
      <text x={46} y={130} textAnchor="middle" fill="#D4A853" fontSize={8}>Auto-extract</text>
      <rect x={124} y={88} width={72} height={64} rx={6} fill="rgba(212,168,83,0.1)" stroke="#D4A853" strokeWidth={1.5} />
      <text x={160} y={112} textAnchor="middle" fill="#D4A853" fontSize={10} fontWeight="700">Sumo</text>
      <text x={160} y={128} textAnchor="middle" fill="#D4A853" fontSize={10} fontWeight="700">Ledger</text>
      <text x={160} y={143} textAnchor="middle" fill="#8B7335" fontSize={7}>API-driven</text>
      <rect x={238} y={100} width={72} height={40} rx={6} fill="#1A1A1A" stroke="#D4A853" strokeWidth={1.5} />
      <text x={274} y={116} textAnchor="middle" fill="#D4A853" fontSize={9}>Vendor</text>
      <text x={274} y={130} textAnchor="middle" fill="#D4A853" fontSize={8}>Auto-match</text>
      <line x1={82} y1={120} x2={124} y2={120} stroke="#D4A853" strokeWidth={2} markerEnd="url(#agold2)" />
      <line x1={196} y1={120} x2={238} y2={120} stroke="#D4A853" strokeWidth={2} markerEnd="url(#agold2)" />
    </svg>
  );
}

function ResultVisual() {
  const cards = [
    { x: 20, y: 40, value: "$20K", label: "saved / store" },
    { x: 170, y: 40, value: "80%", label: "reports automated" },
    { x: 20, y: 140, value: "60%", label: "AP traceability" },
    { x: 170, y: 140, value: "90%", label: "AR traceability" },
  ];
  return (
    <svg viewBox="0 0 320 240" className="w-full" style={{ maxHeight: 240 }}>
      {cards.map((card, i) => (
        <g key={i}>
          <rect x={card.x} y={card.y} width={130} height={70} rx={8} fill="rgba(212,168,83,0.08)" stroke="rgba(212,168,83,0.3)" strokeWidth={1.5} />
          <text x={card.x + 65} y={card.y + 34} textAnchor="middle" fill="#D4A853" fontSize={22} fontWeight="700">{card.value}</text>
          <text x={card.x + 65} y={card.y + 54} textAnchor="middle" fill="#666" fontSize={9}>{card.label}</text>
        </g>
      ))}
    </svg>
  );
}

const VISUALS = {
  chaos: ChaosVisual,
  wrongAnswer: WrongAnswerVisual,
  discovery: DiscoveryVisual,
  solution: SolutionVisual,
  result: ResultVisual,
};

// ─── Step content with AnimatePresence ────────────────────────────────────────

const stepVariants = {
  enter: { opacity: 0, y: 20 },
  center: { opacity: 1, y: 0, transition: { duration: 0.45 } },
  exit: { opacity: 0, y: -16, transition: { duration: 0.3 } },
};

// ─── Main component ───────────────────────────────────────────────────────────

export default function ProblemSolver() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const total = problemSolverSteps.length;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Derive active step from scroll position
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(Math.floor(v * total), total - 1);
    setActiveStep(idx);
  });

  // Clicking a dot scrolls to that step's position inside the section
  const goToStep = (idx: number) => {
    const el = containerRef.current;
    if (!el) return;
    const top = el.offsetTop + (el.offsetHeight * idx) / total;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const step = problemSolverSteps[activeStep];
  const Visual = VISUALS[step.visualType as keyof typeof VISUALS];

  return (
    <section
      id="problem"
      ref={containerRef}
      style={{ height: `${total * 100}vh`, backgroundColor: "#0A0A0A" }}
    >
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        {/* Section label */}
        <div className="absolute top-8 left-0 right-0 flex justify-center">
          <span
            className="text-xs font-semibold tracking-widest uppercase"
            style={{ color: "#D4A853", fontFamily: "var(--font-space-grotesk)" }}
          >
            A Real Problem I Solved
          </span>
        </div>

        <div className="max-w-6xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center">
          {/* Narrative */}
          <div className="space-y-5">
            {/* Progress bar */}
            <div className="flex gap-2">
              {Array.from({ length: total }).map((_, i) => (
                <div
                  key={i}
                  className="h-0.5 rounded-full flex-1 transition-colors duration-500"
                  style={{ backgroundColor: i <= activeStep ? "#D4A853" : "#222" }}
                />
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                variants={stepVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="space-y-4"
              >
                <p
                  className="text-xs font-semibold tracking-widest uppercase"
                  style={{ color: "#D4A853", fontFamily: "var(--font-space-grotesk)" }}
                >
                  Step {step.step} of {total}
                </p>
                <h2
                  className="text-3xl md:text-4xl font-bold tracking-tight"
                  style={{ fontFamily: "var(--font-space-grotesk)", color: "#F5F5F5" }}
                >
                  {step.heading}
                </h2>
                <p className="text-base md:text-lg leading-relaxed" style={{ color: "#A0A0A0" }}>
                  {step.text}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Dot navigation */}
            <div className="flex items-center gap-3 pt-4">
              {Array.from({ length: total }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => goToStep(i)}
                  aria-label={`Go to step ${i + 1}`}
                  className="transition-all duration-300 rounded-full focus:outline-none"
                  style={{
                    width: i === activeStep ? 24 : 8,
                    height: 8,
                    backgroundColor: i === activeStep ? "#D4A853" : "#333",
                  }}
                />
              ))}
              <span className="text-xs ml-2" style={{ color: "#555" }}>
                scroll or click to navigate
              </span>
            </div>
          </div>

          {/* Visual */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1, transition: { duration: 0.4 } }}
              exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.25 } }}
              className="rounded-xl p-6 flex items-center justify-center"
              style={{ backgroundColor: "#141414", border: "1px solid #222", minHeight: 260 }}
            >
              <Visual />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
