"use client";

import { motion } from "framer-motion";
import { Layers, Target, Building2 } from "lucide-react";
import { methodologies, methodologyVoice } from "@/lib/data";
import SectionTitle from "./ui/SectionTitle";
import ScrollReveal from "./ui/ScrollReveal";
import { ScrollRevealGroup, ScrollRevealItem } from "./ui/ScrollReveal";

const icons = {
  layers: Layers,
  target: Target,
  building: Building2,
};

export default function Approach() {
  return (
    <section
      id="approach"
      className="py-24 md:py-32"
      style={{ backgroundColor: "#0A0A0A" }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle title="My Methodical Approach to Problem Solving" />

        <ScrollRevealGroup className="grid md:grid-cols-3 gap-6 mb-16">
          {methodologies.map((m, i) => {
            const Icon = icons[m.icon as keyof typeof icons];
            return (
              <ScrollRevealItem key={m.title}>
                <motion.div
                  className="rounded-xl p-8 h-full flex flex-col gap-5"
                  style={{
                    backgroundColor: "#141414",
                    border: "1px solid #222",
                  }}
                  whileHover={{
                    y: -4,
                    borderColor: "rgba(212,168,83,0.4)",
                    boxShadow: "0 0 28px rgba(212,168,83,0.15)",
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <div
                    className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: "rgba(212,168,83,0.1)" }}
                  >
                    <Icon size={20} style={{ color: "#D4A853" }} />
                  </div>

                  <div>
                    <h3
                      className="text-lg font-bold mb-1"
                      style={{ fontFamily: "var(--font-space-grotesk)", color: "#F5F5F5" }}
                    >
                      {m.title}
                    </h3>
                    <p
                      className="text-xs font-semibold tracking-wide uppercase"
                      style={{ color: "#D4A853" }}
                    >
                      {m.subtitle}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed flex-1" style={{ color: "#A0A0A0" }}>
                    {m.description}
                  </p>
                </motion.div>
              </ScrollRevealItem>
            );
          })}
        </ScrollRevealGroup>

        <ScrollReveal delay={0.1}>
          <div
            className="rounded-xl p-8 md:p-12 text-center"
            style={{ backgroundColor: "#111", border: "1px solid #1E1E1E" }}
          >
            <blockquote
              className="text-lg md:text-xl leading-relaxed italic max-w-3xl mx-auto mb-4"
              style={{ color: "#A0A0A0" }}
            >
              <span style={{ color: "#D4A853" }}>&ldquo;</span>
              {methodologyVoice}
              <span style={{ color: "#D4A853" }}>&rdquo;</span>
            </blockquote>
            <p
              className="text-sm font-semibold"
              style={{ color: "#D4A853", fontFamily: "var(--font-space-grotesk)" }}
            >
              — Himanshu Acharya
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
