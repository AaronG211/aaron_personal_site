import { motion } from "motion/react";
import { SectionHeader } from "./AnimatedSection";
import { FileText, ExternalLink, Users, Quote } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export function ResearchSection() {
  const { research } = portfolioData;
  const totalCitations = research.items.reduce((sum, p) => sum + p.citations, 0);

  return (
    <section id="research" className="py-24 px-6" data-editor-path="root.research">
      <div className="max-w-6xl mx-auto">
        <div data-editor-path="root.research.section">
          <SectionHeader
            label={research.section.label}
            title={research.section.title}
            description={research.section.description}
          />
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-3 gap-4 mb-10 max-w-lg"
        >
          {[
            { value: research.items.length, label: "Publications" },
            { value: totalCitations + "+", label: "Citations" },
            { value: research.scholarMetric, label: research.scholarLabel },
          ].map((stat) => (
            <div key={stat.label} className="text-center p-4 bg-white rounded-xl border border-border">
              <div className="text-primary" style={{ fontSize: "1.5rem", fontWeight: 700 }}>{stat.value}</div>
              <div className="text-muted-foreground" style={{ fontSize: "0.75rem" }}>{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Publications list */}
        <div className="space-y-4">
          {research.items.map((pub, i) => (
            <motion.div
              key={pub.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group p-6 bg-white rounded-xl border border-border hover:border-primary/15 hover:shadow-md transition-all"
              data-editor-path={`root.research.items[${i}]`}
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/5 flex items-center justify-center shrink-0 mt-0.5">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <h3
                      className="text-foreground group-hover:text-primary transition-colors"
                      style={{ fontWeight: 600, lineHeight: 1.4 }}
                    >
                      {pub.title}
                    </h3>
                    <a
                      href={pub.link}
                      className="shrink-0 p-2 text-muted-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2">
                    <div className="flex items-center gap-1 text-muted-foreground" style={{ fontSize: "0.8125rem" }}>
                      <Users className="w-3.5 h-3.5" />
                      {pub.authors.map((a, idx) => (
                        <span key={a}>
                          <span
                            className={a === research.authorHighlight ? "text-primary" : ""}
                            style={a === research.authorHighlight ? { fontWeight: 600 } : {}}
                          >
                            {a}
                          </span>
                          {idx < pub.authors.length - 1 && ", "}
                        </span>
                      ))}
                    </div>
                    <span
                      className="px-2 py-0.5 bg-primary/5 text-primary rounded"
                      style={{ fontSize: "0.75rem", fontWeight: 600 }}
                    >
                      {pub.venue}
                    </span>
                    <span className="text-muted-foreground" style={{ fontSize: "0.8125rem" }}>
                      {pub.year}
                    </span>
                    <div className="flex items-center gap-1 text-muted-foreground" style={{ fontSize: "0.8125rem" }}>
                      <Quote className="w-3 h-3" />
                      {pub.citations} citations
                    </div>
                  </div>

                  <p className="text-muted-foreground mt-3" style={{ fontSize: "0.8125rem", lineHeight: 1.6 }}>
                    {pub.abstract}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {pub.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 bg-muted text-muted-foreground rounded"
                        style={{ fontSize: "0.6875rem" }}
                      >
                        {tag}
                      </span>
                    ))}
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
