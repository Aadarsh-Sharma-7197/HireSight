const SKILL_ALIASES = {
  react: "React",
  "react.js": "React",
  reactjs: "React",
  node: "Node.js",
  "node.js": "Node.js",
  nodejs: "Node.js",
  express: "Express.js",
  "express.js": "Express.js",
  postgres: "PostgreSQL",
  postgresql: "PostgreSQL",
  js: "JavaScript",
  javascript: "JavaScript",
  ts: "TypeScript",
  typescript: "TypeScript",
  py: "Python",
  python: "Python",
  mongo: "MongoDB",
  mongodb: "MongoDB",
  sql: "SQL",
  docker: "Docker",
  kubernetes: "Kubernetes",
  k8s: "Kubernetes",
  aws: "AWS",
  git: "Git",
  html: "HTML/CSS",
  css: "HTML/CSS",
  tailwind: "Tailwind CSS",
  tailwindcss: "Tailwind CSS",
  dsa: "Data Structures & Algorithms",
  "data structures": "Data Structures & Algorithms",
  "system design": "System Design",
  figma: "Figma",
  ml: "Machine Learning",
  "machine learning": "Machine Learning",
};

export function normalizeSkillName(raw) {
  const cleaned = String(raw || "").trim();
  if (!cleaned) return null;
  const key = cleaned.toLowerCase();
  const displayName = SKILL_ALIASES[key] || cleaned;
  const canonicalId = displayName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return { canonicalId, displayName };
}

export const ROLE_REQUIREMENTS = {
  "Full-Stack Development": ["JavaScript", "React", "Node.js", "MongoDB", "SQL", "Git", "System Design", "Data Structures & Algorithms"],
  "Frontend Development": ["JavaScript", "TypeScript", "React", "HTML/CSS", "Tailwind CSS", "Git"],
  "Backend Development": ["Node.js", "Express.js", "PostgreSQL", "MongoDB", "System Design", "Git", "Data Structures & Algorithms"],
  "Data Science & Analytics": ["Python", "SQL", "Machine Learning", "Data Structures & Algorithms"],
  "Machine Learning / AI": ["Python", "Machine Learning", "SQL", "Git", "Data Structures & Algorithms"],
  "DevOps & Cloud Engineering": ["Docker", "Kubernetes", "AWS", "Git", "Python"],
  "Mobile App Development": ["JavaScript", "React", "TypeScript", "Git"],
  "UI/UX Design": ["Figma", "HTML/CSS", "Tailwind CSS"],
  Cybersecurity: ["Python", "Git", "System Design"],
  "Product Management": ["SQL", "System Design", "Figma"],
};

export function getRequiredSkillsForRole(role) {
  return ROLE_REQUIREMENTS[role] || ROLE_REQUIREMENTS["Full-Stack Development"];
}
