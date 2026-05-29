import { motion } from "motion/react";
import { SectionHeader } from "./AnimatedSection";
import { portfolioData } from "../data/portfolioData";

export function ExperienceSection() {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="relative border-t border-border px-5 py-24" data-editor-path="root.experience">
      <div className="mx-auto max-w-6xl">
        <div data-editor-path="root.experience.section">
          <SectionHeader
            index="02"
            command="git log --work"
            label={experience.section.label}
            title={experience.section.title}
            description={experience.section.description}
          />
        </div>

        <div className="relative md:pl-7">
          {/* commit line */}
          <div className="absolute left-[5px] top-3 bottom-3 hidden w-px bg-border md:block" />

          <div className="space-y-5">
            {experience.items.map((exp, i) => (
              <motion.div
                key={exp.company + exp.role}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative"
                data-editor-path={`root.experience.items[${i}]`}
              >
                {/* node */}
                <span
                  className={`absolute left-[-27px] top-4 hidden h-[11px] w-[11px] md:block ${
                    exp.current ? "border border-primary bg-primary" : "border border-border-strong bg-card"
                  }`}
                  style={{ transform: "rotate(45deg)" }}
                />

                <div className="panel panel-glow">
                  <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1 border-b border-border px-4 py-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-primary">▸</span>
                        <h3 className="text-foreground" style={{ fontWeight: 600, fontSize: "1rem" }}>
                          {exp.role.trim()}
                        </h3>
                        {exp.current && (
                          <span className="border border-up/50 bg-up/10 px-1.5 text-up" style={{ fontSize: "0.625rem", letterSpacing: "0.06em" }}>
                            CURRENT
                          </span>
                        )}
                      </div>
                      <div className="mt-1 text-muted-foreground" style={{ fontSize: "0.8125rem" }}>
                        <span className="text-foreground">@ {exp.company}</span>
                        <span className="mx-1.5 text-border-strong">·</span>
                        {exp.location}
                      </div>
                    </div>
                    <span className="shrink-0 text-muted-foreground" style={{ fontSize: "0.75rem" }}>
                      {exp.period}
                    </span>
                  </div>

                  <div className="p-4">
                    <p className="font-body mb-4 text-muted-foreground" style={{ fontSize: "0.9375rem", lineHeight: 1.7 }}>
                      {exp.description}
                    </p>
                    <ul className="space-y-2">
                      {exp.highlights.map((h, idx) => (
                        <li key={idx} className="font-body flex gap-2.5 text-muted-foreground" style={{ fontSize: "0.875rem", lineHeight: 1.6 }}>
                          <span className="mt-0.5 shrink-0 font-mono text-primary">{">"}</span>
                          <span>{h.trim()}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1" style={{ fontSize: "0.75rem" }}>
                      {exp.tags.map((tag) => (
                        <span key={tag} className="text-muted-foreground">
                          #{tag.trim().toLowerCase().replace(/\s+/g, "")}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
