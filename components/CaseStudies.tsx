"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, ExternalLink } from "lucide-react";
import { caseStudies, earlierExperience } from "@/lib/data";
import SectionTitle from "./ui/SectionTitle";
import { ScrollRevealGroup, ScrollRevealItem } from "./ui/ScrollReveal";
import CounterAnimation from "./ui/CounterAnimation";
import ScrollReveal from "./ui/ScrollReveal";

export default function CaseStudies() {
  const [expanded, setExpanded] = useState<string | null>(null);

  const toggle = (id: string) => setExpanded((prev) => (prev === id ? null : id));

  return (
    <section
      id="work"
      className="py-24 md:py-32"
      style={{ backgroundColor: "#111111" }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle
          title="What I've Built"
          subtitle="Real problems. Real solutions. Real impact."
        />

        <ScrollRevealGroup className="flex flex-col gap-6">
          {caseStudies.map((cs) => {
            const isOpen = expanded === cs.id;
            return (
              <ScrollRevealItem key={cs.id}>
                <motion.div
                  className="rounded-xl overflow-hidden"
                  style={{
                    backgroundColor: "#141414",
                    border: "1px solid #222",
                    borderLeft: "3px solid #D4A853",
                  }}
                  whileHover={
                    !isOpen
                      ? {
                          y: -2,
                          boxShadow:
                            "0 0 24px rgba(212, 168, 83, 0.15), 0 0 8px rgba(212, 168, 83, 0.08)",
                          borderColor: "rgba(212,168,83,0.5)",
                        }
                      : {}
                  }
                >
                  {/* Card header — always visible */}
                  <button
                    className="w-full p-6 md:p-8 text-left"
                    onClick={() => toggle(cs.id)}
                  >
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-3 mb-3">
                          <span
                            className="text-xs font-medium tracking-widest uppercase"
                            style={{ color: "#D4A853", fontFamily: "var(--font-space-grotesk)" }}
                          >
                            {cs.company}
                          </span>
                          <span style={{ color: "#444" }}>·</span>
                          <span className="text-xs" style={{ color: "#666" }}>
                            {cs.period}
                          </span>
                        </div>
                        <h3
                          className="text-lg md:text-xl font-bold mb-1"
                          style={{
                            fontFamily: "var(--font-space-grotesk)",
                            color: "#F5F5F5",
                          }}
                        >
                          {cs.client}
                        </h3>
                        <p
                          className="text-sm mb-2"
                          style={{ color: "#8B7335" }}
                        >
                          {cs.role}
                        </p>
                        <p className="text-sm leading-relaxed" style={{ color: "#A0A0A0" }}>
                          {cs.hook}
                        </p>
                        <div className="flex flex-wrap gap-2 mt-4">
                          {cs.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-xs px-2 py-1 rounded-md font-medium"
                              style={{
                                backgroundColor: "rgba(212,168,83,0.08)",
                                color: "#D4A853",
                                border: "1px solid rgba(212,168,83,0.2)",
                              }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex-shrink-0" style={{ color: "#666" }}>
                        {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                      </div>
                    </div>
                  </button>

                  {/* Expanded detail */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
                        style={{ overflow: "hidden" }}
                      >
                        <div
                          className="px-6 md:px-8 pb-8 pt-2"
                          style={{ borderTop: "1px solid #222" }}
                        >
                          <div className="grid md:grid-cols-2 gap-8 mt-6">
                            <div>
                              <h4
                                className="text-xs font-semibold tracking-widest uppercase mb-3"
                                style={{ color: "#D4A853" }}
                              >
                                The Situation
                              </h4>
                              <p className="text-sm leading-relaxed" style={{ color: "#A0A0A0" }}>
                                {cs.situation}
                              </p>

                              <h4
                                className="text-xs font-semibold tracking-widest uppercase mb-3 mt-6"
                                style={{ color: "#D4A853" }}
                              >
                                What I Did
                              </h4>
                              <ul className="space-y-2">
                                {cs.whatIDid.map((point, i) => (
                                  <li
                                    key={i}
                                    className="text-sm leading-relaxed flex gap-3"
                                    style={{ color: "#A0A0A0" }}
                                  >
                                    <span
                                      className="flex-shrink-0 mt-1"
                                      style={{ color: "#D4A853" }}
                                    >
                                      →
                                    </span>
                                    {point}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <h4
                                className="text-xs font-semibold tracking-widest uppercase mb-4"
                                style={{ color: "#D4A853" }}
                              >
                                The Impact
                              </h4>
                              <div className="grid grid-cols-2 gap-4">
                                {cs.impact.map((item) => (
                                  <div
                                    key={item.label}
                                    className="rounded-lg p-4"
                                    style={{
                                      backgroundColor: "rgba(212,168,83,0.05)",
                                      border: "1px solid rgba(212,168,83,0.15)",
                                    }}
                                  >
                                    <CounterAnimation
                                      value={item.value}
                                      className="text-2xl font-bold block mb-1"
                                      style={{ color: "#D4A853", fontFamily: "var(--font-space-grotesk)" }}
                                    />
                                    <span className="text-xs leading-snug" style={{ color: "#666" }}>
                                      {item.label}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </ScrollRevealItem>
            );
          })}
        </ScrollRevealGroup>

        {/* Earlier experience */}
        <ScrollReveal delay={0.2} className="mt-10">
          <div
            className="rounded-xl p-6 md:p-8"
            style={{
              backgroundColor: "#141414",
              border: "1px solid #222",
              borderLeft: "3px solid #444",
            }}
          >
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <span
                className="text-xs font-medium tracking-widest uppercase"
                style={{ color: "#666", fontFamily: "var(--font-space-grotesk)" }}
              >
                {earlierExperience.company}
              </span>
              <span style={{ color: "#333" }}>·</span>
              <span className="text-xs" style={{ color: "#555" }}>
                {earlierExperience.period}
              </span>
            </div>
            <p className="text-sm font-medium mb-3" style={{ color: "#A0A0A0" }}>
              {earlierExperience.role}
            </p>
            <ul className="grid sm:grid-cols-2 gap-1">
              {earlierExperience.points.map((p, i) => (
                <li
                  key={i}
                  className="text-xs leading-relaxed flex gap-2"
                  style={{ color: "#666" }}
                >
                  <span style={{ color: "#444" }}>→</span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
