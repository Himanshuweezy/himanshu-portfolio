"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, Users, GitBranch, Layers, Target, Monitor,
  Briefcase, Database, ZoomIn,
} from "lucide-react";
import { competencies } from "@/lib/data";
import SectionTitle from "./ui/SectionTitle";
import { ScrollRevealGroup, ScrollRevealItem } from "./ui/ScrollReveal";

const iconMap = {
  search: Search,
  users: Users,
  "git-branch": GitBranch,
  layers: Layers,
  target: Target,
  monitor: Monitor,
  briefcase: Briefcase,
  database: Database,
  "zoom-in": ZoomIn,
};

export default function Competencies() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section
      id="skills"
      className="py-24 md:py-32"
      style={{ backgroundColor: "#0A0A0A" }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle
          title="Core Competencies"
          subtitle="What I bring to every project."
        />

        <ScrollRevealGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {competencies.map((comp, i) => {
            const Icon = iconMap[comp.icon as keyof typeof iconMap];
            const isHovered = hovered === i;

            return (
              <ScrollRevealItem key={comp.title}>
                <motion.div
                  className="relative rounded-xl p-6 cursor-default overflow-hidden"
                  style={{
                    backgroundColor: "#141414",
                    border: "1px solid #1E1E1E",
                    borderTop: "2px solid rgba(212,168,83,0.25)",
                    minHeight: 140,
                  }}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  whileHover={{
                    y: -4,
                    borderTopColor: "rgba(212,168,83,0.8)",
                    boxShadow: "0 0 24px rgba(212,168,83,0.12)",
                  }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center mt-0.5"
                      style={{ backgroundColor: "rgba(212,168,83,0.1)" }}
                    >
                      <Icon size={16} style={{ color: "#D4A853" }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3
                        className="text-sm font-semibold leading-snug mb-2"
                        style={{ fontFamily: "var(--font-space-grotesk)", color: "#F5F5F5" }}
                      >
                        {comp.title}
                      </h3>

                      <AnimatePresence>
                        {isHovered && (
                          <motion.p
                            className="text-xs leading-relaxed"
                            style={{ color: "#A0A0A0" }}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                          >
                            {comp.description}
                          </motion.p>
                        )}
                      </AnimatePresence>

                      {!isHovered && (
                        <p className="text-xs" style={{ color: "#555" }}>
                          Hover to learn more →
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              </ScrollRevealItem>
            );
          })}
        </ScrollRevealGroup>
      </div>
    </section>
  );
}
