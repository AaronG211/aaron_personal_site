import { motion } from "motion/react";
import { SectionHeader } from "./AnimatedSection";
import { Building2, Calendar } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export function ExperienceSection() {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="py-24 px-6 bg-white" data-editor-path="root.experience">
      <div className="max-w-6xl mx-auto">
        <div data-editor-path="root.experience.section">
          <SectionHeader
            label={experience.section.label}
            title={experience.section.title}
            description={experience.section.description}
          />
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-border hidden md:block" />

          <div className="space-y-8">
            {experience.items.map((exp, i) => (
              <motion.div
                key={exp.company + exp.role}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative md:pl-14"
                data-editor-path={`root.experience.items[${i}]`}
              >
                {/* Timeline dot */}
                <div className="absolute left-[12px] top-6 hidden md:block">
                  <div
                    className={`w-[15px] h-[15px] rounded-full border-2 ${
                      exp.current
                        ? "border-primary bg-primary/20"
                        : "border-border bg-background"
                    }`}
                  />
                </div>

                <div className="p-6 bg-background rounded-xl border border-border hover:border-primary/15 hover:shadow-md transition-all group">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                      <h3 className="text-foreground" style={{ fontWeight: 600, fontSize: "1.0625rem" }}>
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-2 mt-1 text-muted-foreground" style={{ fontSize: "0.875rem" }}>
                        <Building2 className="w-3.5 h-3.5" />
                        <span style={{ fontWeight: 500 }}>{exp.company}</span>
                        <span className="text-border">|</span>
                        <span>{exp.location}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-muted-foreground shrink-0" style={{ fontSize: "0.8125rem" }}>
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.period}
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-4" style={{ fontSize: "0.9375rem", lineHeight: 1.7 }}>
                    {exp.description}
                  </p>

                  <ul className="space-y-2 mb-4">
                    {exp.highlights.map((h, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-muted-foreground" style={{ fontSize: "0.875rem", lineHeight: 1.6 }}>
                        <span className="text-primary mt-2 shrink-0 w-1 h-1 rounded-full bg-primary" />
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 bg-muted text-muted-foreground rounded"
                        style={{ fontSize: "0.6875rem", fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {tag}
                      </span>
                    ))}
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
