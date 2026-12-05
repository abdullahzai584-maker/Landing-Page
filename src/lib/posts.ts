export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
};

export const posts: Post[] = [
  {
    slug: "coaching-portal-40-branches",
    title: "How Our Service Engineered a 0.8s Management Portal for a 40-Branch Coaching Network",
    excerpt:
      "When a national coaching institute needed one nervous system for owners, teachers and students, Our Service built a custom SaaS portal that replaced five legacy tools — with automated fee workflows and AI-assisted coaching.",
    date: "2026-11-18",
    readTime: "8 min read",
    category: "SaaS Portals",
    tags: ["Next.js", "MongoDB", "AI Assistant", "Fee Management"],
  },
  {
    slug: "salon-crm-booking-engine",
    title: "From Chaos to Command Center: Building Custom CRM & Booking Engine for Salon Chains",
    excerpt:
      "Salon owners were juggling WhatsApp, notebooks and spreadsheets. Our Service delivered a booking engine + client CRM that gave daily revenue visibility in real time.",
    date: "2026-11-05",
    readTime: "6 min read",
    category: "Business Apps",
    tags: ["Booking Engine", "CRM", "Realtime Analytics"],
  },
  {
    slug: "modular-saas-why-our-service",
    title: "Why Modern SMBs Are Choosing Modular Web Portals Built by Our Service",
    excerpt:
      "Bloatware promised everything and delivered complexity. Our Service builds portals module by module — so you pay only for what your business actually needs.",
    date: "2026-10-22",
    readTime: "5 min read",
    category: "Strategy",
    tags: ["Web App", "Modular", "Pricing"],
  },
];
