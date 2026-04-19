"use client";

import { motion } from "framer-motion";
import { aboutBio, aboutStats } from "@/lib/data";
import SectionTitle from "./ui/SectionTitle";
import ScrollReveal from "./ui/ScrollReveal";
import { ScrollRevealGroup, ScrollRevealItem } from "./ui/ScrollReveal";
import CounterAnimation from "./ui/CounterAnimation";

// Abstract geometric SVG visual
function GeometricVisual() {
  return (
    <svg viewBox="0 0 320 320" className="w-full max-w-xs mx-auto" aria-hidden>
      {/* Outer hexagon */}
      <polygon
        points="160,20 280,90 280,230 160,300 40,230 40,90"
        fill="none"
        stroke="rgba(212,168,83,0.2)"
        strokeWidth="1"
      />
      {/* Inner hexagon rotated */}
      <polygon
        points="160,60 240,110 240,210 160,260 80,210 80,110"
        fill="none"
        stroke="rgba(212,168,83,0.12)"
        strokeWidth="1"
      />
      {/* Centre dot */}
      <circle cx="160" cy="160" r="8" fill="rgba(212,168,83,0.4)" />
      {/* Spokes */}
      {[0, 60, 120, 180, 240, 300].map((deg, i) => {
        const rad = (deg * Math.PI) / 180;
        const x2 = 160 + Math.cos(rad) * 100;
        const y2 = 160 + Math.sin(rad) * 100;
        return (
          <line key={i} x1="160" y1="160" x2={x2} y2={y2} stroke="rgba(212,168,83,0.15)" strokeWidth="1" strokeDasharray="4,4" />
        );
      })}
      {/* Corner dots */}
      {[20, 80, 140, 200, 260, 320].map((deg, i) => {
        const rad = (deg * Math.PI) / 180;
        const cx = 160 + Math.cos(rad) * 100;
        const cy = 160 + Math.sin(rad) * 100;
        return <circle key={i} cx={cx} cy={cy} r="3" fill="rgba(212,168,83,0.35)" />;
      })}
      {/* Data flow lines */}
      <path
        d="M 160 60 Q 240 120 240 210 Q 160 270 80 210 Q 80 120 160 60"
        fill="rgba(212,168,83,0.04)"
        stroke="rgba(212,168,83,0.08)"
        strokeWidth="1"
      />
      {/* Text label */}
      <text x="160" y="168" textAnchor="middle" fill="rgba(212,168,83,0.5)" fontSize="11" fontFamily="var(--font-space-grotesk)" fontWeight="600">
        BA
      </text>
    </svg>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="py-24 md:py-32"
      style={{ backgroundColor: "#0D0D0D" }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle title="A Business Analyst Focused on Your Success" />

        <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
          {/* Bio text */}
          <div className="space-y-5">
            {aboutBio.map((para, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <p className="text-base leading-relaxed" style={{ color: "#A0A0A0" }}>
                  {para}
                </p>
              </ScrollReveal>
            ))}
          </div>

          {/* Geometric visual */}
          <ScrollReveal delay={0.2}>
            <div
              className="rounded-2xl p-8 flex items-center justify-center"
              style={{
                backgroundColor: "#141414",
                border: "1px solid #1E1E1E",
                minHeight: 280,
              }}
            >
              <GeometricVisual />
            </div>
          </ScrollReveal>
        </div>

        {/* Stats row */}
        <ScrollRevealGroup className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {aboutStats.map((stat) => (
            <ScrollRevealItem key={stat.label}>
              <motion.div
                className="rounded-xl p-6 text-center"
                style={{
                  backgroundColor: "#141414",
                  border: "1px solid #1E1E1E",
                }}
                whileHover={{
                  y: -3,
                  borderColor: "rgba(212,168,83,0.3)",
                  boxShadow: "0 0 20px rgba(212,168,83,0.1)",
                }}
                transition={{ duration: 0.25 }}
              >
                <CounterAnimation
                  value={stat.value}
                  className="block text-4xl font-bold mb-1"
                  style={{ color: "#D4A853", fontFamily: "var(--font-space-grotesk)" }}
                />
                <span className="block text-sm font-semibold mb-0.5" style={{ color: "#F5F5F5", fontFamily: "var(--font-space-grotesk)" }}>
                  {stat.label}
                </span>
                <span className="block text-xs" style={{ color: "#666" }}>
                  {stat.sublabel}
                </span>
              </motion.div>
            </ScrollRevealItem>
          ))}
        </ScrollRevealGroup>
      </div>
    </section>
  );
}
