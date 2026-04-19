"use client";

import { motion } from "framer-motion";
import { ExternalLink, Clock } from "lucide-react";
import { projects } from "@/lib/data";
import SectionTitle from "./ui/SectionTitle";
import { ScrollRevealGroup, ScrollRevealItem } from "./ui/ScrollReveal";

export default function PassionLab() {
  return (
    <section
      id="projects"
      className="py-24 md:py-32"
      style={{ backgroundColor: "#0A0A0A" }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle
          title="The Lab"
          subtitle="Things I build when nobody's watching."
        />

        <ScrollRevealGroup className="grid sm:grid-cols-2 gap-6">
          {projects.map((project) => {
            const isLive = project.status === "LIVE";
            return (
              <ScrollRevealItem key={project.id}>
                <motion.div
                  className="relative rounded-xl p-8 h-full flex flex-col gap-4 overflow-hidden"
                  style={{
                    backgroundColor: "#141414",
                    border: "1px solid #222",
                    opacity: isLive ? 1 : 0.8,
                  }}
                  whileHover={{
                    y: -4,
                    boxShadow: isLive
                      ? "0 0 32px rgba(212,168,83,0.2)"
                      : "0 0 16px rgba(212,168,83,0.08)",
                    borderColor: isLive ? "rgba(212,168,83,0.4)" : "rgba(212,168,83,0.15)",
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Status badge */}
                  <div className="flex items-center justify-between">
                    <span
                      className="text-xs font-bold tracking-widest uppercase px-2 py-1 rounded"
                      style={{
                        backgroundColor: isLive
                          ? "rgba(212,168,83,0.15)"
                          : "rgba(255,255,255,0.05)",
                        color: isLive ? "#D4A853" : "#666",
                      }}
                    >
                      {project.status}
                    </span>
                    {isLive && project.link && (
                      <motion.div
                        className="w-8 h-8 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: "rgba(212,168,83,0.1)" }}
                        whileHover={{ scale: 1.1 }}
                      >
                        <ExternalLink size={14} style={{ color: "#D4A853" }} />
                      </motion.div>
                    )}
                    {!isLive && (
                      <Clock size={14} style={{ color: "#444" }} />
                    )}
                  </div>

                  <div className="flex-1">
                    <h3
                      className="text-xl font-bold mb-2"
                      style={{
                        fontFamily: "var(--font-space-grotesk)",
                        color: "#F5F5F5",
                      }}
                    >
                      {project.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: "#A0A0A0" }}>
                      {project.tagline}
                    </p>
                  </div>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2 py-1 rounded"
                        style={{
                          backgroundColor: "#1A1A1A",
                          color: "#666",
                          fontFamily: "var(--font-jetbrains)",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  {isLive && project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium transition-colors duration-200"
                      style={{ color: "#D4A853", fontFamily: "var(--font-space-grotesk)" }}
                    >
                      Try it live →
                    </a>
                  ) : (
                    <span className="text-sm" style={{ color: "#444" }}>
                      Coming soon
                    </span>
                  )}

                  {/* Coming soon overlay */}
                  {!isLive && (
                    <div
                      className="absolute inset-0 rounded-xl flex items-start justify-end p-4 pointer-events-none"
                      style={{
                        background:
                          "linear-gradient(135deg, transparent 60%, rgba(10,10,10,0.4) 100%)",
                      }}
                    />
                  )}
                </motion.div>
              </ScrollRevealItem>
            );
          })}
        </ScrollRevealGroup>
      </div>
    </section>
  );
}
