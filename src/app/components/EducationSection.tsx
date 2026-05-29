import { motion } from "motion/react";
import { SectionHeader } from "./AnimatedSection";
import { portfolioData } from "../data/portfolioData";

export function EducationSection() {
  const { education } = portfolioData;
  const single = education.items.length === 1;

  return (
    <section id="education" className="relative border-t border-border px-5 py-24" data-editor-path="root.education">
      <div className="mx-auto max-w-6xl">
        <div data-editor-path="root.education.section">
          <SectionHeader
            index="03"
            command="cat education.yaml"
            label={education.section.label}
            title={education.section.title}
            description={education.section.description}
          />
        </div>

        <div className={single ? "max-w-3xl" : "grid gap-5 md:grid-cols-2"}>
          {education.items.map((edu, i) => (
            <motion.div
              key={edu.school}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              className="panel panel-glow"
              data-editor-path={`root.education.items[${i}]`}
            >
              <div className="flex items-center justify-between border-b border-border px-4 py-2 text-muted-foreground" style={{ fontSize: "0.6875rem" }}>
                <span>// degree.manifest</span>
                <span className="text-primary">{edu.period}</span>
              </div>

              <div className="p-5">
                <h3 className="text-foreground" style={{ fontWeight: 600, fontSize: "1.0625rem" }}>
                  {edu.degree.trim()}
                </h3>
                <p className="mt-1 text-primary" style={{ fontSize: "0.875rem" }}>
                  @ {edu.school}
                </p>

                {edu.focus && (
                  <p className="font-body mt-3 text-muted-foreground" style={{ fontSize: "0.875rem", lineHeight: 1.6 }}>
                    {edu.focus}
                  </p>
                )}

                <div className={single ? "mt-5 grid gap-6 sm:grid-cols-2" : "mt-5 space-y-5"}>
                  <div>
                    <div className="mb-2 text-muted-foreground" style={{ fontSize: "0.6875rem" }}>{">"} key_coursework[]</div>
                    <ul className="space-y-1" style={{ fontSize: "0.8125rem" }}>
                      {edu.coursework.map((course) => (
                        <li key={course} className="flex gap-2 text-foreground">
                          <span className="text-primary/60">–</span>
                          <span>{course}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="mb-2 text-muted-foreground" style={{ fontSize: "0.6875rem" }}>{">"} achievements[]</div>
                    <ul className="space-y-1" style={{ fontSize: "0.8125rem" }}>
                      {edu.achievements.map((a) => (
                        <li key={a} className="flex gap-2 text-foreground">
                          <span className="text-amber">★</span>
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
