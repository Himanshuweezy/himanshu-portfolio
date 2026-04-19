"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, ChevronDown } from "lucide-react";
import Image from "next/image";
import { personalInfo, trustedBy, skillsRing } from "@/lib/data";

// ─── Particle canvas ──────────────────────────────────────────────────────────

function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.5 + 0.5,
      alpha: Math.random() * 0.35 + 0.08,
    }));

    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212,168,83,${p.alpha})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ opacity: 0.5 }}
    />
  );
}

// ─── Rotating skills ring ─────────────────────────────────────────────────────

function SkillsRing() {
  const radius = 160;
  const total = skillsRing.length;

  return (
    <div className="absolute inset-0 pointer-events-none hidden lg:block">
      <motion.div
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        {skillsRing.map((skill, i) => {
          const angle = (i / total) * 360;
          const rad = (angle * Math.PI) / 180;
          const x = Math.cos(rad) * radius;
          const y = Math.sin(rad) * radius;
          return (
            <div
              key={skill}
              className="absolute flex items-center justify-center"
              style={{
                left: "50%",
                top: "50%",
                transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) rotate(${-angle}deg)`,
              }}
            >
              <motion.span
                className="text-xs font-medium px-2 py-0.5 rounded-full whitespace-nowrap"
                style={{
                  backgroundColor: "rgba(212,168,83,0.08)",
                  color: "#8B7335",
                  border: "1px solid rgba(212,168,83,0.2)",
                  fontFamily: "var(--font-space-grotesk)",
                }}
                animate={{ rotate: angle }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              >
                {skill}
              </motion.span>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}

// ─── Stagger variants ─────────────────────────────────────────────────────────

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

// ─── Main component ───────────────────────────────────────────────────────────

export default function Hero() {
  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ backgroundColor: "#0A0A0A" }}
    >
      <ParticleCanvas />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 30% 50%, rgba(212,168,83,0.05) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full pt-24 pb-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* ── Left: text content ── */}
          <motion.div variants={stagger} initial="hidden" animate="visible" className="space-y-5">
            <motion.div variants={item}>
              <span
                className="text-xs font-semibold tracking-widest uppercase"
                style={{ color: "#D4A853", fontFamily: "var(--font-space-grotesk)" }}
              >
                {personalInfo.title}
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight"
              style={{ fontFamily: "var(--font-space-grotesk)", color: "#F5F5F5" }}
            >
              {personalInfo.headline.split("You Thought Was Out of Reach").map((part, i) =>
                i === 0 ? (
                  <span key={i}>{part}</span>
                ) : (
                  <span key={i}>
                    <span style={{ color: "#D4A853" }}>You Thought Was Out of Reach</span>
                    {part}
                  </span>
                )
              )}
            </motion.h1>

            <motion.p
              variants={item}
              className="text-base md:text-lg leading-relaxed max-w-lg"
              style={{ color: "#A0A0A0" }}
            >
              {personalInfo.subtext}
            </motion.p>

            <motion.div variants={item} className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={scrollToAbout}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg transition-all duration-200 group"
                style={{
                  backgroundColor: "#D4A853",
                  color: "#0A0A0A",
                  fontFamily: "var(--font-space-grotesk)",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "#E8C97A")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "#D4A853")}
              >
                See How I Work
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </button>

              <a
                href="/cv"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg border transition-all duration-200"
                style={{
                  color: "#D4A853",
                  borderColor: "rgba(212,168,83,0.35)",
                  fontFamily: "var(--font-space-grotesk)",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "rgba(212,168,83,0.07)")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "transparent")}
              >
                <Download size={15} />
                View CV
              </a>
            </motion.div>

            {/* Trusted by strip */}
            <motion.div variants={item} className="pt-6">
              <p
                className="text-xs font-medium tracking-widest uppercase mb-3"
                style={{ color: "#444" }}
              >
                Trusted by
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 items-center">
                {trustedBy.map((company, i) => (
                  <span key={company.name} className="flex items-center gap-3">
                    <a
                      href={company.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium transition-colors duration-200"
                      style={{ color: "#555" }}
                      onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#A0A0A0")}
                      onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#555")}
                    >
                      {company.name}
                    </a>
                    {i < trustedBy.length - 1 && (
                      <span style={{ color: "#2A2A2A" }}>|</span>
                    )}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* ── Right: avatar + skills ring + badge ── */}
          <motion.div
            className="hidden md:flex justify-center items-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="relative" style={{ width: 380, height: 380 }}>
              {/* Rotating skills ring */}
              <SkillsRing />

              {/* Outer pulsing ring */}
              <motion.div
                className="absolute rounded-full"
                style={{
                  inset: 40,
                  border: "1px solid rgba(212,168,83,0.2)",
                }}
                animate={{ scale: [1, 1.03, 1], opacity: [0.2, 0.5, 0.2] }}
                transition={{ duration: 3.5, repeat: Infinity }}
              />

              {/* Inner ring */}
              <div
                className="absolute rounded-full"
                style={{
                  inset: 54,
                  border: "1px solid rgba(212,168,83,0.4)",
                }}
              />

              {/* Avatar */}
              <div
                className="absolute rounded-full overflow-hidden"
                style={{
                  inset: 68,
                  border: "2px solid rgba(212,168,83,0.55)",
                  boxShadow: "0 0 40px rgba(212,168,83,0.12)",
                  backgroundColor: "#141414",
                }}
              >
                <Image
                  src="/himanshu-photo.jpg"
                  alt="Himanshu Acharya"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>

              {/* Experience badge */}
              <motion.div
                className="absolute rounded-xl px-4 py-3 text-center"
                style={{
                  bottom: 48,
                  right: 0,
                  backgroundColor: "#141414",
                  border: "1px solid rgba(212,168,83,0.3)",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
                }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}
              >
                <span
                  className="block text-2xl font-bold"
                  style={{ color: "#D4A853", fontFamily: "var(--font-space-grotesk)" }}
                >
                  4+
                </span>
                <span className="block text-xs leading-tight" style={{ color: "#A0A0A0" }}>
                  Years Experience
                </span>
                <span className="block text-xs" style={{ color: "#666" }}>
                  as Business Analyst
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="relative z-10 flex justify-center pb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
      >
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
          <ChevronDown size={20} style={{ color: "#444" }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
