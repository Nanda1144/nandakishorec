export const navigation = [
  { label: "Home", id: "home", icon: "home" },
  {
    label: "Profile",
    icon: "user",
    children: [
      { label: "About", id: "about", icon: "user" },
      { label: "Education", id: "education", icon: "graduation" },
      { label: "Skills", id: "skills", icon: "code" },
    ],
  },
  {
    label: "Professional",
    icon: "briefcase",
    children: [
      { label: "Career & Experience", id: "experience", icon: "briefcase" },
      { label: "Projects", id: "projects", icon: "folder" },
      { label: "Achievements", id: "achievements", icon: "award" },
      { label: "Leadership & Activities", id: "leadership", icon: "users" },
    ],
  },
  {
    label: "Research",
    icon: "flask",
    children: [
      { label: "Research & Interests", id: "research", icon: "flask" },
      { label: "Publications", id: "publications", icon: "book" },
    ],
  },
  {
    label: "Credentials",
    icon: "badge",
    children: [{ label: "Certifications & Training", id: "certifications", icon: "badge" }],
  },
  { label: "Contact", id: "contact", icon: "mail" },
];

export const sectionOrder = [
  "home",
  "about",
  "education",
  "skills",
  "experience",
  "projects",
  "research",
  "publications",
  "achievements",
  "certifications",
  "leadership",
  "contact",
];
