import { FormEvent, useState } from "react";
import { motion } from "motion/react";
import { SectionHeader } from "./AnimatedSection";
import { portfolioData } from "../data/portfolioData";

export function ContactSection() {
  const { contact } = portfolioData;
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitFeedback, setSubmitFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitFeedback(null);

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setSubmitFeedback({ type: "error", text: "Please fill in name, email, and message." });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(contact.email)}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Portfolio message from ${formData.name}`,
        }),
      });

      const result = await response.json().catch(() => null);
      const failed = !response.ok || result?.success === false || result?.success === "false";

      if (failed) {
        throw new Error("submission failed");
      }

      setSubmitFeedback({ type: "success", text: contact.form.successMessage });
      setFormData({ name: "", email: "", message: "" });
    } catch {
      const subject = encodeURIComponent(`Portfolio message from ${formData.name}`);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`,
      );
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
      setSubmitFeedback({
        type: "error",
        text: "Direct submit failed, so your email app was opened with the message pre-filled.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "w-full border border-border bg-input-background px-3 py-2.5 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary";

  return (
    <section id="contact" className="relative border-t border-border px-5 py-24" data-editor-path="root.contact">
      <div className="mx-auto max-w-6xl">
        <div data-editor-path="root.contact.section">
          <SectionHeader
            index="05"
            command="./contact --send"
            label={contact.section.label}
            title={contact.section.title}
            description={contact.section.description}
          />
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {/* Left: contact config */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="panel h-fit"
          >
            <div className="border-b border-border px-4 py-2 text-muted-foreground" style={{ fontSize: "0.6875rem" }}>
              // contact.cfg
            </div>
            <div className="space-y-4 p-4">
              <a
                href={`mailto:${contact.email}`}
                className="group block"
                data-editor-path="root.contact.email"
              >
                <div className="text-muted-foreground" style={{ fontSize: "0.6875rem" }}>email</div>
                <div className="text-foreground transition-colors group-hover:text-primary" style={{ fontSize: "0.9375rem" }}>
                  {contact.email}
                </div>
              </a>
              <div data-editor-path="root.contact.location">
                <div className="text-muted-foreground" style={{ fontSize: "0.6875rem" }}>location</div>
                <div className="text-foreground" style={{ fontSize: "0.9375rem" }}>{contact.location}</div>
              </div>

              <div className="border-t border-border pt-4">
                <div className="mb-2 text-muted-foreground" style={{ fontSize: "0.6875rem" }}>{">"} social[]</div>
                <div className="flex flex-col gap-2">
                  {contact.socialLinks.map((link, i) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between border border-border px-3 py-2 transition-colors hover:border-primary/50"
                      style={{ fontSize: "0.8125rem" }}
                      data-editor-path={`root.contact.socialLinks[${i}]`}
                    >
                      <span className="text-foreground transition-colors group-hover:text-primary">
                        [{link.label.toLowerCase()}]
                      </span>
                      <span className="text-muted-foreground">{link.handle?.trim()}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: composer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="panel"
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-2 text-muted-foreground" style={{ fontSize: "0.6875rem" }}>
              <span>compose_message.sh</span>
              <span className="text-primary">INSERT</span>
            </div>
            <form className="space-y-4 p-4" data-editor-path="root.contact.form" onSubmit={handleSubmit}>
              <div data-editor-path="root.contact.form.fields.name">
                <label className="mb-1.5 block text-muted-foreground" style={{ fontSize: "0.75rem" }}>--name</label>
                <input
                  type="text"
                  placeholder={contact.form.fields.name.placeholder}
                  name="name"
                  value={formData.name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  className={inputClass}
                  style={{ fontSize: "0.875rem" }}
                />
              </div>
              <div data-editor-path="root.contact.form.fields.email">
                <label className="mb-1.5 block text-muted-foreground" style={{ fontSize: "0.75rem" }}>--email</label>
                <input
                  type="email"
                  placeholder={contact.form.fields.email.placeholder}
                  name="email"
                  value={formData.email}
                  onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                  className={inputClass}
                  style={{ fontSize: "0.875rem" }}
                />
              </div>
              <div data-editor-path="root.contact.form.fields.message">
                <label className="mb-1.5 block text-muted-foreground" style={{ fontSize: "0.75rem" }}>--message</label>
                <textarea
                  rows={4}
                  placeholder={contact.form.fields.message.placeholder}
                  name="message"
                  value={formData.message}
                  onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                  className={`${inputClass} resize-none`}
                  style={{ fontSize: "0.875rem" }}
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2 border border-primary bg-primary py-2.5 text-primary-foreground transition-colors hover:bg-transparent hover:text-primary disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-primary disabled:hover:text-primary-foreground"
                style={{ fontWeight: 600, fontSize: "0.875rem" }}
                data-editor-path="root.contact.form.submitLabel"
              >
                <span className="opacity-60">$</span>
                {isSubmitting ? "sending..." : "./send_message"}
              </button>
              {submitFeedback && (
                <p
                  className={`flex gap-2 ${submitFeedback.type === "success" ? "text-up" : "text-amber"}`}
                  style={{ fontSize: "0.8125rem" }}
                >
                  <span>{submitFeedback.type === "success" ? "✓" : "!"}</span>
                  <span>{submitFeedback.text}</span>
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
