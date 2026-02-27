import { FormEvent, useState } from "react";
import { motion } from "motion/react";
import { SectionHeader } from "./AnimatedSection";
import { Mail, MapPin, ArrowUpRight } from "lucide-react";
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

  return (
    <section id="contact" className="py-24 px-6 bg-white" data-editor-path="root.contact">
      <div className="max-w-6xl mx-auto">
        <div data-editor-path="root.contact.section">
          <SectionHeader
            label={contact.section.label}
            title={contact.section.title}
            description={contact.section.description}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left: Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="space-y-4 mb-8">
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-4 p-4 bg-background rounded-xl border border-border hover:border-primary/20 hover:shadow-md transition-all group"
                data-editor-path="root.contact.email"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/5 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-muted-foreground" style={{ fontSize: "0.75rem" }}>Email</div>
                  <div className="text-foreground" style={{ fontWeight: 500, fontSize: "0.9375rem" }}>
                    {contact.email}
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>

              <div className="flex items-center gap-4 p-4 bg-background rounded-xl border border-border" data-editor-path="root.contact.location">
                <div className="w-10 h-10 rounded-lg bg-primary/5 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-muted-foreground" style={{ fontSize: "0.75rem" }}>Location</div>
                  <div className="text-foreground" style={{ fontWeight: 500, fontSize: "0.9375rem" }}>
                    {contact.location}
                  </div>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div className="grid grid-cols-2 gap-3">
              {contact.socialLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-center gap-3 p-3.5 bg-background rounded-xl border border-border hover:border-primary/20 hover:shadow-md transition-all group"
                  data-editor-path={`root.contact.socialLinks[${i}]`}
                >
                  <link.icon className="w-4.5 h-4.5 text-muted-foreground group-hover:text-primary transition-colors" />
                  <div>
                    <div className="text-foreground" style={{ fontSize: "0.8125rem", fontWeight: 500 }}>
                      {link.label}
                    </div>
                    <div className="text-muted-foreground" style={{ fontSize: "0.6875rem", fontFamily: "'JetBrains Mono', monospace" }}>
                      {link.handle}
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <form
              className="p-6 bg-background rounded-xl border border-border"
              data-editor-path="root.contact.form"
              onSubmit={handleSubmit}
            >
              <h3 className="text-foreground mb-5" style={{ fontWeight: 600 }}>
                {contact.form.title}
              </h3>

              <div className="space-y-4">
                <div data-editor-path="root.contact.form.fields.name">
                  <label className="block text-foreground mb-1.5" style={{ fontSize: "0.8125rem", fontWeight: 500 }}>
                    {contact.form.fields.name.label}
                  </label>
                  <input
                    type="text"
                    placeholder={contact.form.fields.name.placeholder}
                    name="name"
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                    className="w-full px-4 py-2.5 bg-muted/50 border border-border rounded-lg focus:border-primary focus:ring-1 focus:ring-primary/20 outline-none transition-all text-foreground placeholder:text-muted-foreground"
                    style={{ fontSize: "0.875rem" }}
                  />
                </div>
                <div data-editor-path="root.contact.form.fields.email">
                  <label className="block text-foreground mb-1.5" style={{ fontSize: "0.8125rem", fontWeight: 500 }}>
                    {contact.form.fields.email.label}
                  </label>
                  <input
                    type="email"
                    placeholder={contact.form.fields.email.placeholder}
                    name="email"
                    value={formData.email}
                    onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                    className="w-full px-4 py-2.5 bg-muted/50 border border-border rounded-lg focus:border-primary focus:ring-1 focus:ring-primary/20 outline-none transition-all text-foreground placeholder:text-muted-foreground"
                    style={{ fontSize: "0.875rem" }}
                  />
                </div>
                <div data-editor-path="root.contact.form.fields.message">
                  <label className="block text-foreground mb-1.5" style={{ fontSize: "0.8125rem", fontWeight: 500 }}>
                    {contact.form.fields.message.label}
                  </label>
                  <textarea
                    rows={4}
                    placeholder={contact.form.fields.message.placeholder}
                    name="message"
                    value={formData.message}
                    onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                    className="w-full px-4 py-2.5 bg-muted/50 border border-border rounded-lg focus:border-primary focus:ring-1 focus:ring-primary/20 outline-none transition-all resize-none text-foreground placeholder:text-muted-foreground"
                    style={{ fontSize: "0.875rem" }}
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/20"
                  style={{ fontWeight: 500 }}
                  data-editor-path="root.contact.form.submitLabel"
                >
                  {isSubmitting ? "Sending..." : contact.form.submitLabel}
                </button>
                {submitFeedback && (
                  <p
                    className={submitFeedback.type === "success" ? "text-green-600" : "text-amber-700"}
                    style={{ fontSize: "0.8125rem" }}
                  >
                    {submitFeedback.text}
                  </p>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
