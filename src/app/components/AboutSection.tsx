import { motion } from "motion/react";
import { SectionHeader } from "./AnimatedSection";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { portfolioData } from "../data/portfolioData";

export function AboutSection() {
  const { about } = portfolioData;

  return (
    <section id="about" className="py-24 px-6" data-editor-path="root.about">
      <div className="max-w-6xl mx-auto">
        <div data-editor-path="root.about.section">
          <SectionHeader
            label={about.section.label}
            title={about.section.title}
            description={about.section.description}
          />
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Left: Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
            data-editor-path="root.about.portrait"
          >
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-muted">
                <ImageWithFallback
                  src={about.portrait.src}
                  alt={about.portrait.alt}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative border */}
              <div className="absolute -bottom-3 -right-3 w-full h-full rounded-2xl border-2 border-primary/20 -z-10" />
            </div>

            <div className="mt-8 p-5 bg-white rounded-xl border border-border">
              <div
                className="text-muted-foreground mb-2"
                style={{ fontSize: "0.75rem", fontFamily: "'JetBrains Mono', monospace" }}
              >
                // quick stats
              </div>
              <div className="grid grid-cols-2 gap-4">
                {about.stats.map((stat, index) => (
                  <div key={stat.label} data-editor-path={`root.about.stats[${index}]`}>
                    <div className="text-primary" style={{ fontSize: "1.5rem", fontWeight: 700 }}>{stat.value}</div>
                    <div className="text-muted-foreground" style={{ fontSize: "0.8125rem" }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Skills grid */}
          <div className="lg:col-span-3 grid sm:grid-cols-2 gap-4">
            {about.skills.map((skill, i) => (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="p-6 bg-white rounded-xl border border-border hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all group"
                data-editor-path={`root.about.skills[${i}]`}
              >
                <div className="w-10 h-10 rounded-lg bg-primary/5 flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                  <skill.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-foreground mb-2" style={{ fontWeight: 600 }}>
                  {skill.title}
                </h3>
                <p className="text-muted-foreground mb-4" style={{ fontSize: "0.875rem", lineHeight: 1.6 }}>
                  {skill.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {skill.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 bg-muted text-muted-foreground rounded"
                      style={{ fontSize: "0.6875rem", fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
