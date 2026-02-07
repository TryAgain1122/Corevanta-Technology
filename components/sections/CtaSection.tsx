'use client';

import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { GradientButton } from "../ui/GradientButton";

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

const CtaSection = () => {
  const { setRef, isVisible } = useScrollReveal();
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const validate = (): ContactFormErrors => {
    const newErrors: ContactFormErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `New inquiry from ${formData.name} - Corevanta`,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setIsSubmitted(true);
      } else {
        setSubmitError("Something went wrong. Please try again.");
      }
    } catch {
      setSubmitError("Failed to send message. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section id="contact" className="relative z-[1] px-[5%] py-24">
      <div
        ref={setRef}
        className={`max-w-[800px] mx-auto p-12 rounded-[30px]
                    border-[3px] border-teal
                    bg-gradient-subtle
                    shadow-[0_20px_60px_rgba(46,196,182,0.3)]
                    ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[30px]"}
                    transition-all duration-700 ease-out`}
      >
        <h2 className="text-[2.4rem] font-bold text-gradient mb-4 text-center">
          Ready to Build Something Amazing?
        </h2>
        <p className="text-[1.2rem] text-white/80 mb-8 max-w-xl mx-auto text-center">
          Let&apos;s discuss how we can help transform your business with
          cutting-edge technology solutions.
        </p>

        {isSubmitted ? (
          <div className="text-center py-8">
            <div className="text-[3rem] mb-4 text-teal">&#10003;</div>
            <h3 className="text-gold text-[1.4rem] font-semibold mb-2">
              Thank You!
            </h3>
            <p className="text-white/80">
              We&apos;ve received your message and will get back to you shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-white/80 text-sm font-medium mb-2"
              >
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="Your full name"
                disabled={isSubmitting}
                className={`w-full px-4 py-3 rounded-[10px] bg-[rgba(13,59,102,0.8)]
                            border-2 ${errors.name ? "border-red-400" : "border-teal/30"}
                            text-white placeholder:text-white/40
                            focus:outline-none focus:border-teal
                            transition-colors duration-300
                            disabled:opacity-50`}
              />
              {errors.name && (
                <p className="text-red-400 text-sm mt-1">{errors.name}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-white/80 text-sm font-medium mb-2"
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="your@email.com"
                disabled={isSubmitting}
                className={`w-full px-4 py-3 rounded-[10px] bg-[rgba(13,59,102,0.8)]
                            border-2 ${errors.email ? "border-red-400" : "border-teal/30"}
                            text-white placeholder:text-white/40
                            focus:outline-none focus:border-teal
                            transition-colors duration-300
                            disabled:opacity-50`}
              />
              {errors.email && (
                <p className="text-red-400 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-white/80 text-sm font-medium mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                value={formData.message}
                onChange={(e) => handleChange("message", e.target.value)}
                placeholder="Tell us about your project..."
                rows={5}
                disabled={isSubmitting}
                className={`w-full px-4 py-3 rounded-[10px] bg-[rgba(13,59,102,0.8)]
                            border-2 ${errors.message ? "border-red-400" : "border-teal/30"}
                            text-white placeholder:text-white/40
                            focus:outline-none focus:border-teal
                            transition-colors duration-300 resize-none
                            disabled:opacity-50`}
              />
              {errors.message && (
                <p className="text-red-400 text-sm mt-1">{errors.message}</p>
              )}
            </div>

            {submitError && (
              <p className="text-red-400 text-sm text-center">{submitError}</p>
            )}

            <div className="text-center pt-2">
              <GradientButton variant="primary">
                {isSubmitting ? "Sending..." : "Schedule a Consultation"}
              </GradientButton>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};

export default CtaSection;
