/**
 * The Trex Labs team, shown on the About page grouped by what each team delivers for clients.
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

/**
 * The teams, in the order a client meets them, each named by the result it delivers for the client.
 * `outcome` is what the client gets; `title` is the experts who deliver it.
 */
export const DISCIPLINES: { group: Discipline; outcome: string; title: string; ico: "" | "cy" | "co"; skills: string[] }[] = [
  { group: "Marketing", outcome: "Get found and get inquiries", title: "SEO & digital marketing experts", ico: "co", skills: ["SEO", "Google & AI search", "Meta ads", "Content"] },
  { group: "Design", outcome: "Pages guests trust at a glance", title: "UI/UX designers", ico: "", skills: ["User research", "Interface design", "Design systems"] },
  { group: "Engineering", outcome: "A fast website, app or booking system", title: "Software engineers", ico: "", skills: ["React", "Node.js", "Flutter", "React Native"] },
  { group: "AI", outcome: "Every guest answered, 24/7", title: "AI & machine learning engineers", ico: "cy", skills: ["AI assistants", "AI agents", "Voice AI", "Automation"] },
  { group: "Delivery", outcome: "Delivered on time, as agreed in writing", title: "Project managers", ico: "co", skills: ["Written scope", "Weekly updates", "QA & sign-off"] },
  { group: "Sales", outcome: "One contact before and after launch", title: "Client success", ico: "cy", skills: ["Free quotes", "Onboarding", "After-sales support"] },
];
