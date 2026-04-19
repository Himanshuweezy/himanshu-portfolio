"use client";

import { motion } from "framer-motion";
import { FileText, Terminal, LayoutList, MessageCircle, Grid, Zap } from "lucide-react";
import { technicalSkillGroups, toolsMarquee } from "@/lib/data";
import ScrollReveal from "./ui/ScrollReveal";
import { ScrollRevealGroup, ScrollRevealItem } from "./ui/ScrollReveal";

const iconMap = {
  "file-text": FileText,
  terminal: Terminal,
  kanban: LayoutList,
  "message-circle": MessageCircle,
  grid: Grid,
  zap: Zap,
};

function SkillTag({ label }: { label: string }) {
  return (
    <motion.span
      className="inline-block text-xs px-3 py-1 rounded-full cursor-default"
      style={{
        backgroundColor: "#1A1A1A",
        color: "#A0A0A0",
        border: "1px solid #2A2A2A",
        fontFamily: "var(--font-jetbrains)",
      }}
      whileHover={{
        borderColor: "rgba(212,168,83,0.5)",
        color: "#D4A853",
        backgroundColor: "rgba(212,168,83,0.06)",
      }}
      transition={{ duration: 0.2 }}
    >
      {label}
    </motion.span>
  );
}

export default function TechnicalSkills() {
  return (
    <section
      className="py-16 pb-24"
      style={{ backgroundColor: "#0A0A0A" }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal className="mb-10">
          <h3
            className="text-2xl font-bold"
            style={{ fontFamily: "var(--font-space-grotesk)", color: "#F5F5F5" }}
          >
            Technical Skills & Tools
          </h3>
          <p className="text-sm mt-1" style={{ color: "#666" }}>
            The full toolkit behind every project.
          </p>
        </ScrollReveal>

        <ScrollRevealGroup className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {technicalSkillGroups.map((group) => {
            const Icon = iconMap[group.icon as keyof typeof iconMap];
            return (
              <ScrollRevealItem key={group.label}>
                <motion.div
                  className="rounded-xl p-6 h-full"
                  style={{
                    backgroundColor: "#111",
                    border: "1px solid #1E1E1E",
                  }}
                  whileHover={{
                    borderColor: "rgba(212,168,83,0.2)",
                    boxShadow: "0 0 20px rgba(212,168,83,0.06)",
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <Icon size={16} style={{ color: "#D4A853" }} />
                    <h4
                      className="text-sm font-semibold"
                      style={{ fontFamily: "var(--font-space-grotesk)", color: "#D4A853" }}
                    >
                      {group.label}
                    </h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <SkillTag key={skill} label={skill} />
                    ))}
                  </div>
                </motion.div>
              </ScrollRevealItem>
            );
          })}
        </ScrollRevealGroup>

        {/* Tools marquee */}
        <ScrollReveal>
          <div
            className="rounded-xl overflow-hidden relative"
            style={{ backgroundColor: "#111", border: "1px solid #1E1E1E" }}
          >
            <div
              className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
              style={{ background: "linear-gradient(to right, #111, transparent)" }}
            />
            <div
              className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
              style={{ background: "linear-gradient(to left, #111, transparent)" }}
            />
            <div className="py-5 flex overflow-hidden">
              <motion.div
                className="flex gap-10 items-center flex-shrink-0 px-10"
                animate={{ x: [0, "-50%"] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                {[...toolsMarquee, ...toolsMarquee].map((tool, i) => (
                  <span
                    key={i}
                    className="text-sm font-medium whitespace-nowrap flex-shrink-0"
                    style={{
                      color: "#444",
                      fontFamily: "var(--font-jetbrains)",
                    }}
                  >
                    {tool}
                    <span className="ml-10" style={{ color: "#2A2A2A" }}>·</span>
                  </span>
                ))}
              </motion.div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
