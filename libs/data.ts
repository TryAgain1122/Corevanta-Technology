// ── Stats ─────────────────────────────────────────────────
export interface StatItem {
  value: string;
  numericValue: number;
  suffix: string;
  label: string;
}

export const STATS: StatItem[] = [
  { value: "50+", numericValue: 50, suffix: "+", label: "Projects Completed" },
  { value: "30+", numericValue: 30, suffix: "+", label: "Happy Clients" },
  { value: "100%", numericValue: 100, suffix: "%", label: "Success Rate" },
  { value: "24/7", numericValue: 0, suffix: "", label: "Support Available" },
];

// ── Services ──────────────────────────────────────────────
export interface ServiceItem {
  icon: string;
  title: string;
  description: string;
}

export const SERVICES: ServiceItem[] = [
  {
    icon: "🚀",
    title: "Web Development",
    description:
      "Custom websites and web applications built with modern technologies. Responsive, fast, and optimized for conversion.",
  },
  {
    icon: "☁️",
    title: "Cloud Solutions",
    description:
      "Scalable cloud infrastructure that grows with your business. AWS, Azure, and Google Cloud expertise.",
  },
  {
    icon: "📱",
    title: "Mobile Apps",
    description:
      "Native and cross-platform mobile applications. iOS and Android development with cutting-edge technologies.",
  },
  {
    icon: "🎨",
    title: "UI/UX Design",
    description:
      "Beautiful, intuitive interfaces that users love. User-centered design process from research to implementation.",
  },
  {
    icon: "⚡",
    title: "API Development",
    description:
      "Robust APIs that connect your systems seamlessly. RESTful and GraphQL architectures.",
  },
  {
    icon: "🔒",
    title: "Security & Support",
    description:
      "Enterprise-grade security and ongoing maintenance. Keep your systems safe and up-to-date.",
  },
];

// ── Process Steps ────────────────────────────────────────
export interface ProcessStep {
  number: number;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: 1,
    title: "Discovery & Planning",
    description:
      "We dive deep into your business goals, target audience, and technical requirements to create a comprehensive project roadmap.",
  },
  {
    number: 2,
    title: "Design & Prototyping",
    description:
      "Our designers create wireframes and interactive prototypes, ensuring the user experience is perfect before development begins.",
  },
  {
    number: 3,
    title: "Development & Testing",
    description:
      "We build your solution using best practices and modern technologies, with rigorous testing at every stage.",
  },
  {
    number: 4,
    title: "Launch & Scale",
    description:
      "After successful deployment, we monitor performance and provide ongoing support to ensure your solution scales with your growth.",
  },
];

// ── Footer links ──────────────────────────────────────────
export const FOOTER_SERVICES = [
  "Web Development",
  "Cloud Solutions",
  "Mobile Apps",
  "UI/UX Design",
];

export const FOOTER_COMPANY = ["About Us", "Portfolio", "Careers", "Blog"];

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

// ── Why Choose Us ────────────────────────────────────────
export interface WhyChooseItem {
  icon: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_US: WhyChooseItem[] = [
  {
    icon: "🛡️",
    title: "Secure & Reliable",
    description:
      "We build with security-first principles, ensuring your data and systems are protected from day one.",
  },
  {
    icon: "📈",
    title: "Built to Scale",
    description:
      "Our solutions grow with your business. From startup to enterprise, your tech stack won't hold you back.",
  },
  {
    icon: "🤝",
    title: "Dedicated Partnership",
    description:
      "We don't just deliver and disappear. Expect hands-on collaboration and long-term support from our team.",
  },
  {
    icon: "⚙️",
    title: "Modern Tech Stack",
    description:
      "We use the latest frameworks and tools to deliver fast, performant, and future-proof digital products.",
  },
  {
    icon: "🎯",
    title: "Results-Driven",
    description:
      "Every decision is guided by your business goals. We measure success by the impact we create for you.",
  },
  {
    icon: "⏱️",
    title: "On-Time Delivery",
    description:
      "We respect deadlines and keep you updated at every stage. No surprises, just consistent progress.",
  },
];