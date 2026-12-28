/**
 * Single configuration point for product identity.
 */
export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "Syllvix",
  shortLabel: "Classes 10–12 · WB",
  tagline: "One academic home. Every exam. Every semester.",
  positioning: "An Academic Operating System for School Students",
  description:
    "Syllvix is a unified learning, practice, revision, and examination workspace for Classes 10, 11, and 12 in West Bengal (WBBSE Madhyamik & WBCHSE Higher Secondary).",
  region: "West Bengal, India",
  sampleNotice:
    "Sample preview data — verify official syllabi, semester structures, and exam dates with WBBSE / WBCHSE notices.",
  publicNav: [
    { label: "Home", href: "/" },
    { label: "My Learning", href: "/dashboard" },
    { label: "Study Library", href: "/library" },
    { label: "Exam Centre", href: "/exams" },
    { label: "Semester Hub", href: "/semester" },
    { label: "AI Tutor", href: "/tutor" },
  ] as const,
  dashboardNav: [
    { label: "My Universe", href: "/dashboard", icon: "layout-dashboard" },
    { label: "Study Calendar", href: "/calendar", icon: "calendar" },
    { label: "Semester Hub", href: "/semester", icon: "layers", hideForClass10: true },
    { label: "Study Library", href: "/library", icon: "book-open" },
    { label: "Exam Centre", href: "/exams", icon: "file-search" },
    { label: "My School Tests", href: "/tests/new", icon: "clipboard-check" },
    { label: "Mistake Notebook", href: "/mistakes", icon: "notebook-pen" },
    { label: "Progress", href: "/progress", icon: "trending-up" },
    { label: "AI Study Tutor", href: "/tutor", icon: "sparkles" },
  ] as const,
};
