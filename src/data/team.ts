/**
 * The Trex Labs team and how it is organised, shown as an org chart on the About page.
 *
 * - `lead: true` puts a person at the top of their department with a "Team head" badge.
 *   To name a head for a department, set `lead: true` on that person (and update `role` if the title changes,
 *   e.g. "Lead Software Engineer"). A department with no head simply lists its members.
 * - `credentials` is for real qualifications only: degrees, professional certificates, memberships
 *   (e.g. "BSc (Hons) Software Engineering", "AWS Certified Developer", "Google Ads certified").
 *   Empty credentials are not shown, so nothing unverified appears on the site.
 */
export type Discipline = "Delivery" | "Engineering" | "AI" | "Design" | "Marketing" | "Sales";
export type Member = { name: string; role: string; group: Discipline; lead?: boolean; credentials?: string[] };

export const TEAM: Member[] = [
  { name: "Asalya", role: "Project Manager", group: "Delivery", lead: true, credentials: [] },
  { name: "Swarnahansa", role: "Project Manager", group: "Delivery", lead: true, credentials: [] },
  { name: "Bhashitha", role: "Software Engineer", group: "Engineering", credentials: [] },
  { name: "Chalana", role: "Software Engineer", group: "Engineering", credentials: [] },
  { name: "Vimukthi", role: "Software Engineer", group: "Engineering", credentials: [] },
  { name: "Malitha", role: "AI & ML Engineer", group: "AI", credentials: [] },
  { name: "Ruchira", role: "UI/UX Engineer", group: "Design", credentials: [] },
  { name: "Thathsarani", role: "UI/UX Designer", group: "Design", credentials: [] },
  { name: "Kasun", role: "Head of Digital Marketing", group: "Marketing", lead: true, credentials: [] },
  { name: "Lithira", role: "Sales Executive", group: "Sales", credentials: [] },
  { name: "Rashida", role: "Sales Executive", group: "Sales", credentials: [] },
];

/** The departments, in org-chart order, with what each one does for clients. */
export const DISCIPLINES: { group: Discipline; title: string; blurb: string; ico: "" | "cy" | "co"; skills: string[] }[] = [
  { group: "Delivery", title: "Project delivery", blurb: "Your single point of contact, from quote to launch.", ico: "co", skills: ["Written scope", "Weekly updates", "QA & sign-off"] },
  { group: "Engineering", title: "Software engineering", blurb: "Websites, apps and booking systems that scale.", ico: "", skills: ["React", "Node.js", "Flutter", "React Native", "PostgreSQL", "Cloud"] },
  { group: "AI", title: "AI & machine learning", blurb: "Assistants and agents that answer and book 24/7.", ico: "cy", skills: ["LLM apps", "AI agents", "Voice AI", "Chatbots"] },
  { group: "Design", title: "UI/UX design", blurb: "Screens guests understand at a glance.", ico: "", skills: ["User research", "Interface design", "Design systems"] },
  { group: "Marketing", title: "Digital marketing", blurb: "Campaigns that turn into inquiries and bookings.", ico: "co", skills: ["Meta ads", "SEO", "WhatsApp & email", "Content"] },
  { group: "Sales", title: "Client care", blurb: "Free quotes, onboarding and after-sales support.", ico: "cy", skills: ["Free quotes", "Onboarding", "Support"] },
];
