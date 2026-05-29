import { motion } from "motion/react";
import { ReactNode } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function AnimatedSection({ children, className = "", delay = 0 }: AnimatedSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Command-line style section header:
 *   ~/about $ cat about.md
 *   ## A bit about me
 * with a section index and a full-width rule.
 */
export function SectionHeader({
  label,
  title,
  description,
  index,
  command,
}: {
  label: string;
  title: string;
  description?: string;
  index?: string;
  command?: string;
}) {
  const slug = label.replace(/^\/\/\s*/, "").trim();

  return (
    <div className="mb-12">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-3 text-muted-foreground"
        style={{ fontSize: "0.8125rem" }}
      >
        {index && <span className="text-primary">{index}</span>}
        <span className="text-primary">$</span>
        <span>{command ?? `cat ${slug}.md`}</span>
        <span className="h-px flex-1 bg-border" />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, delay: 0.08 }}
        className="mt-5 flex items-center gap-3 text-foreground"
        style={{ fontSize: "clamp(1.75rem, 3.6vw, 2.5rem)", fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.05 }}
      >
        <span className="text-primary/60" style={{ fontWeight: 400 }}>#</span>
        {title}
      </motion.h2>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.16 }}
          className="font-body mt-4 max-w-2xl text-muted-foreground"
          style={{ fontSize: "1rem", lineHeight: 1.7 }}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
