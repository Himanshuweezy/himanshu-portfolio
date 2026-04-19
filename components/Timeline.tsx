"use client";

import { motion } from "framer-motion";
import { timelineEvents } from "@/lib/data";
import SectionTitle from "./ui/SectionTitle";
import ScrollReveal from "./ui/ScrollReveal";

export default function Timeline() {
  return (
    <section
      id="journey"
      className="py-24 md:py-32"
      style={{ backgroundColor: "#0A0A0A" }}
    >
      <div className="max-w-4xl mx-auto px-6">
        <SectionTitle title="The Journey" />

        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px md:-translate-x-px"
            style={{ backgroundColor: "rgba(212,168,83,0.2)" }}
          />

          <div className="space-y-12">
            {timelineEvents.map((event, i) => {
              const isLeft = i % 2 === 0;
              return (
                <ScrollReveal key={i} delay={i * 0.05}>
                  <div
                    className={`relative flex flex-col md:flex-row items-start gap-6 md:gap-0 ${
                      isLeft ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    {/* Node */}
                    <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10 flex items-center justify-center">
                      {event.isNow ? (
                        <motion.div
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: "#D4A853" }}
                          animate={{
                            boxShadow: [
                              "0 0 0px rgba(212,168,83,0)",
                              "0 0 12px rgba(212,168,83,0.6)",
                              "0 0 0px rgba(212,168,83,0)",
                            ],
                          }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      ) : (
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{
                            backgroundColor: "#0A0A0A",
                            border: "2px solid #D4A853",
                          }}
                        />
                      )}
                    </div>

                    {/* Content — mobile: always right of line; desktop: alternating */}
                    <div
                      className={`ml-16 md:ml-0 md:w-1/2 ${
                        isLeft ? "md:pr-12 md:text-right" : "md:pl-12"
                      }`}
                    >
                      <span
                        className="text-xs font-bold tracking-widest uppercase block mb-1"
                        style={{ color: "#D4A853", fontFamily: "var(--font-space-grotesk)" }}
                      >
                        {event.year}
                      </span>
                      <p
                        className={`text-sm md:text-base leading-relaxed ${
                          event.isNow ? "font-medium" : ""
                        }`}
                        style={{ color: event.isNow ? "#F5F5F5" : "#A0A0A0" }}
                      >
                        {event.event}
                      </p>
                    </div>

                    {/* Spacer for the other side on desktop */}
                    <div className="hidden md:block md:w-1/2" />
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
