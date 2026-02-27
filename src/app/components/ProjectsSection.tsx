import { motion } from "motion/react";
import { SectionHeader } from "./AnimatedSection";
import { ExternalLink, FileText, Github, PlayCircle } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export function ProjectsSection() {
  const { projects } = portfolioData;
  const indexedProjects = projects.items.map((project, index) => ({ ...project, editorIndex: index }));
  const softwareProjects = indexedProjects.filter((p) => p.category === "swe");
  const statsResearchProject = indexedProjects.find((p) => p.category === "stats_research");

  return (
    <section id="projects" className="py-24 px-6 bg-white" data-editor-path="root.projects">
      <div className="max-w-6xl mx-auto">
        <div data-editor-path="root.projects.section">
          <SectionHeader
            label={projects.section.label}
            title={projects.section.title}
            description={projects.section.description}
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {softwareProjects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="group bg-background rounded-xl border border-border overflow-hidden hover:shadow-xl hover:border-primary/15 transition-all"
              data-editor-path={`root.projects.items[${project.editorIndex}]`}
            >
              <div className="aspect-video overflow-hidden bg-muted relative border-b border-border">
                {project.demoVideo ? (
                  <video
                    src={project.demoVideo}
                    controls
                    preload="metadata"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground gap-2">
                    <PlayCircle className="w-5 h-5" />
                    No demo media
                  </div>
                )}
              </div>
              <div className="p-6">
                <h3 className="text-foreground mb-2" style={{ fontWeight: 600, fontSize: "1.125rem" }}>
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4" style={{ fontSize: "0.875rem", lineHeight: 1.7 }}>
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 bg-muted text-muted-foreground rounded"
                      style={{ fontSize: "0.6875rem", fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  {project.demoVideo && (
                    <a
                      href={project.demoVideo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border text-muted-foreground hover:text-primary hover:border-primary/20 transition-colors"
                      style={{ fontSize: "0.8125rem", fontWeight: 500 }}
                    >
                      <PlayCircle className="w-4 h-4" /> Demo Video
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} GitHub`}
                      title={`${project.title} GitHub`}
                      className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-border text-muted-foreground hover:text-primary hover:border-primary/20 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors"
                      style={{ fontSize: "0.8125rem", fontWeight: 500 }}
                    >
                      <ExternalLink className="w-4 h-4" /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {statsResearchProject && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-6 bg-background rounded-xl border border-border hover:shadow-lg hover:border-primary/15 transition-all"
            data-editor-path={`root.projects.items[${statsResearchProject.editorIndex}]`}
          >
            <div className="flex items-start justify-between mb-3 gap-4">
              <h3 className="text-foreground" style={{ fontWeight: 600, fontSize: "1.0625rem" }}>
                {statsResearchProject.title}
              </h3>
              <span
                className="px-2 py-0.5 bg-primary/5 text-primary rounded whitespace-nowrap"
                style={{ fontSize: "0.75rem", fontWeight: 600 }}
              >
                5 papers
              </span>
            </div>
            <p className="text-muted-foreground mb-4" style={{ fontSize: "0.875rem", lineHeight: 1.7 }}>
              {statsResearchProject.description}
            </p>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {statsResearchProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 bg-muted text-muted-foreground rounded"
                  style={{ fontSize: "0.6875rem", fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="grid sm:grid-cols-2 gap-2">
              {(statsResearchProject.papers || []).map((paper) => (
                <a
                  key={paper.file}
                  href={paper.file}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-2 p-3 rounded-lg border border-border bg-white hover:border-primary/20 hover:bg-primary/5 transition-all"
                >
                  <span className="flex items-center gap-2 text-foreground" style={{ fontSize: "0.8125rem", fontWeight: 500 }}>
                    <FileText className="w-4 h-4 text-primary" />
                    {paper.title}
                  </span>
                  <ExternalLink className="w-4 h-4 text-muted-foreground" />
                </a>
              ))}
            </div>
          </motion.div>
        )}

        <div className="grid md:grid-cols-3 gap-4 mt-6">
          {indexedProjects
            .filter((project) => project.category !== "swe" && project.category !== "stats_research")
            .map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className="group p-5 bg-background rounded-xl border border-border hover:shadow-lg hover:border-primary/15 transition-all"
              data-editor-path={`root.projects.items[${project.editorIndex}]`}
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-foreground" style={{ fontWeight: 600 }}>
                  {project.title}
                </h3>
              </div>
              <p className="text-muted-foreground mb-4" style={{ fontSize: "0.8125rem", lineHeight: 1.6 }}>
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 bg-muted text-muted-foreground rounded"
                    style={{ fontSize: "0.6875rem", fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors"
                  style={{ fontSize: "0.8125rem", fontWeight: 500 }}
                >
                  <Github className="w-4 h-4" /> View Source
                </a>
              )}
            </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
}
