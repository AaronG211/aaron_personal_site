import { motion } from "motion/react";
import { SectionHeader } from "./AnimatedSection";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { portfolioData } from "../data/portfolioData";

const flag = (s: string) => "--" + s.trim().toLowerCase().replace(/\s+/g, "_").replace(/\+/g, "");

export function AboutSection() {
  const { about, contact } = portfolioData;

  return (
    <section id="about" className="relative border-t border-border px-5 py-24" data-editor-path="root.about">
      <div className="mx-auto max-w-6xl">
        <div data-editor-path="root.about.section">
          <SectionHeader index="01" command="cat about.md" label={about.section.label} title={about.section.title} />
        </div>

        <div className="grid gap-10 lg:grid-cols-[300px_1fr]">
          {/* ID photo */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            data-editor-path="root.about.portrait"
          >
            <div className="panel">
              <div className="flex items-center justify-between border-b border-border px-3 py-1.5 text-muted-foreground" style={{ fontSize: "0.6875rem" }}>
                <span>// id_photo.jpg</span>
                <span className="text-up">●REC</span>
              </div>
              <div className="relative">
                <ImageWithFallback
                  src={about.portrait.src}
                  alt={about.portrait.alt}
                  className="aspect-[4/5] w-full object-cover contrast-[1.05] saturate-[0.92]"
                />
                <div className="scanlines pointer-events-none absolute inset-0 opacity-60" />
                {/* corner ticks */}
                <span className="absolute left-2 top-2 h-3 w-3 border-l border-t border-primary/70" />
                <span className="absolute right-2 top-2 h-3 w-3 border-r border-t border-primary/70" />
                <span className="absolute bottom-2 left-2 h-3 w-3 border-b border-l border-primary/70" />
                <span className="absolute bottom-2 right-2 h-3 w-3 border-b border-r border-primary/70" />
              </div>
              <div className="space-y-1.5 border-t border-border p-3" style={{ fontSize: "0.75rem" }}>
                <div className="leader"><span className="text-muted-foreground">name</span><span className="leader-fill" /><span className="text-foreground">Aaron Gao</span></div>
                <div className="leader"><span className="text-muted-foreground">role</span><span className="leader-fill" /><span className="text-foreground">SWE / DS</span></div>
                <div className="leader"><span className="text-muted-foreground">loc</span><span className="leader-fill" /><span className="text-foreground">{contact.location}</span></div>
                <div className="leader"><span className="text-muted-foreground">status</span><span className="leader-fill" /><span className="text-up">active</span></div>
              </div>
            </div>
          </motion.div>

          {/* Skill modules */}
          <div>
            {about.section.description && (
              <p className="font-body mb-7 max-w-2xl text-muted-foreground" style={{ fontSize: "1rem", lineHeight: 1.7 }}>
                <span className="text-primary">{"// "}</span>
                {about.section.description}
              </p>
            )}
            <div className="grid gap-3 sm:grid-cols-2">
              {about.skills.map((skill, i) => (
                <motion.div
                  key={skill.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.07 }}
                  className="panel panel-glow group flex flex-col"
                >
                  <div className="flex items-center gap-2 border-b border-border px-3 py-2 text-muted-foreground" style={{ fontSize: "0.6875rem" }}>
                    <span className="text-primary/60">{String(i + 1).padStart(2, "0")}</span>
                    <skill.icon className="h-3.5 w-3.5 text-primary" />
                    <span className="text-foreground" style={{ fontWeight: 600 }}>{skill.title.trim()}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-3">
                    {skill.description && (
                      <p className="font-body mb-3 text-muted-foreground" style={{ fontSize: "0.8125rem", lineHeight: 1.6 }}>
                        {skill.description}
                      </p>
                    )}
                    <div className="mt-auto flex flex-wrap gap-x-3 gap-y-1" style={{ fontSize: "0.75rem" }}>
                      {skill.tags.map((tag) => (
                        <span key={tag} className="text-muted-foreground transition-colors group-hover:text-primary">
                          {flag(tag)}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
