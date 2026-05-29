import { motion } from "motion/react";
import { SectionHeader } from "./AnimatedSection";
import { ExternalLink, Github, PlayCircle } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export function ProjectsSection() {
  const { projects } = portfolioData;
  const indexedProjects = projects.items.map((project, index) => ({ ...project, editorIndex: index }));
  const softwareProjects = indexedProjects.filter((p) => p.category === "swe");
  const statsResearchProject = indexedProjects.find((p) => p.category === "stats_research");

  return (
    <section id="projects" className="relative border-t border-border px-5 py-24" data-editor-path="root.projects">
      <div className="mx-auto max-w-6xl">
        <div data-editor-path="root.projects.section">
          <SectionHeader
            index="04"
            command="ls ~/projects"
            label={projects.section.label}
            title={projects.section.title}
            description={projects.section.description}
          />
        </div>

        <div className="mb-5 grid gap-5 lg:grid-cols-3">
          {softwareProjects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="panel panel-glow group flex flex-col"
              data-editor-path={`root.projects.items[${project.editorIndex}]`}
            >
              <div className="flex items-center justify-between border-b border-border px-3 py-2 text-muted-foreground" style={{ fontSize: "0.6875rem" }}>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-down/70" />
                  <span className="h-2 w-2 rounded-full bg-amber/70" />
                  <span className="h-2 w-2 rounded-full bg-up/70" />
                  <span className="ml-1.5 text-foreground">{project.title.toLowerCase()}.app</span>
                </span>
                <span className="flex items-center gap-1 text-up"><span className="h-1.5 w-1.5 bg-up blink" />RUN</span>
              </div>

              <div className="relative aspect-video overflow-hidden border-b border-border bg-muted">
                {project.demoVideo ? (
                  <video src={project.demoVideo} controls preload="metadata" className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center gap-2 text-muted-foreground">
                    <PlayCircle className="h-5 w-5" /> no_media
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-4">
                <h3 className="text-foreground transition-colors group-hover:text-primary" style={{ fontWeight: 600, fontSize: "1.0625rem" }}>
                  {project.title}
                </h3>
                <p className="font-body mt-2 text-muted-foreground" style={{ fontSize: "0.8125rem", lineHeight: 1.65 }}>
                  {project.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-x-2.5 gap-y-1" style={{ fontSize: "0.6875rem" }}>
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-muted-foreground">#{tag.trim().toLowerCase().replace(/\s+/g, "")}</span>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-2" style={{ fontSize: "0.75rem", fontWeight: 500 }}>
                  {project.demoVideo && (
                    <a href={project.demoVideo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 border border-border px-2.5 py-1 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary">
                      <PlayCircle className="h-3.5 w-3.5" /> demo
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 border border-border px-2.5 py-1 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary" aria-label={`${project.title} source`}>
                      <Github className="h-3.5 w-3.5" /> src
                    </a>
                  )}
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 border border-border px-2.5 py-1 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary">
                      <ExternalLink className="h-3.5 w-3.5" /> live
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {statsResearchProject && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="panel"
            data-editor-path={`root.projects.items[${statsResearchProject.editorIndex}]`}
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-2 text-muted-foreground" style={{ fontSize: "0.6875rem" }}>
              <span><span className="text-primary">$</span> ls -la ~/research/papers</span>
              <span>{(statsResearchProject.papers || []).length} files</span>
            </div>
            <div className="p-4">
              <p className="font-body mb-4 text-muted-foreground" style={{ fontSize: "0.875rem", lineHeight: 1.65 }}>
                {statsResearchProject.description}
              </p>
              <div className="divide-y divide-border border border-border">
                {(statsResearchProject.papers || []).map((paper, idx) => (
                  <a
                    key={paper.file}
                    href={paper.file}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3 px-3 py-2.5 transition-colors hover:bg-primary/5"
                    style={{ fontSize: "0.8125rem" }}
                  >
                    <span className="text-muted-foreground/70" style={{ fontSize: "0.6875rem" }}>-rw-r--r--</span>
                    <span className="hidden text-muted-foreground/70 sm:inline" style={{ fontSize: "0.6875rem" }}>
                      {String((idx + 1) * 7 + 3).padStart(3, "0")}K
                    </span>
                    <span className="text-foreground transition-colors group-hover:text-primary">
                      {paper.title.trim().toLowerCase().replace(/\s+/g, "_")}.pdf
                    </span>
                    <ExternalLink className="ml-auto h-3.5 w-3.5 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-primary" />
                  </a>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-x-2.5 gap-y-1" style={{ fontSize: "0.6875rem" }}>
                {statsResearchProject.tags.map((tag) => (
                  <span key={tag} className="text-muted-foreground">#{tag.trim().toLowerCase().replace(/\s+/g, "")}</span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
