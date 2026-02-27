import { motion } from "motion/react";
import { SectionHeader } from "./AnimatedSection";
import { GraduationCap, Award, BookOpen } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export function EducationSection() {
  const { education } = portfolioData;

  return (
    <section id="education" className="py-24 px-6" data-editor-path="root.education">
      <div className="max-w-6xl mx-auto">
        <div data-editor-path="root.education.section">
          <SectionHeader
            label={education.section.label}
            title={education.section.title}
            description={education.section.description}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {education.items.map((edu, i) => (
            <motion.div
              key={edu.school}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="bg-white rounded-xl border border-border p-6 hover:shadow-lg hover:border-primary/15 transition-all"
              data-editor-path={`root.education.items[${i}]`}
            >
              {/* Header */}
              <div className="flex items-start gap-4 mb-5">
                <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-foreground" style={{ fontWeight: 600, fontSize: "1.0625rem" }}>
                    {edu.degree}
                  </h3>
                  <p className="text-primary" style={{ fontSize: "0.9375rem", fontWeight: 500 }}>
                    {edu.school}
                  </p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-muted-foreground" style={{ fontSize: "0.8125rem" }}>
                      {edu.period}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-muted-foreground mb-5" style={{ fontSize: "0.875rem" }}>
                {edu.focus}
              </p>

              {/* Coursework */}
              <div className="mb-5">
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen className="w-3.5 h-3.5 text-primary" />
                  <span className="text-foreground" style={{ fontSize: "0.8125rem", fontWeight: 600 }}>
                    Key Coursework
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {edu.coursework.map((course) => (
                    <span
                      key={course}
                      className="px-2.5 py-1 bg-muted text-muted-foreground rounded-md"
                      style={{ fontSize: "0.75rem" }}
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              {/* Achievements */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Award className="w-3.5 h-3.5 text-primary" />
                  <span className="text-foreground" style={{ fontSize: "0.8125rem", fontWeight: 600 }}>
                    Achievements
                  </span>
                </div>
                <ul className="space-y-1.5">
                  {edu.achievements.map((a) => (
                    <li key={a} className="flex items-start gap-2 text-muted-foreground" style={{ fontSize: "0.8125rem" }}>
                      <span className="w-1 h-1 rounded-full bg-primary mt-2 shrink-0" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
