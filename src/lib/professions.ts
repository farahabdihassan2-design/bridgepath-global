export const professions = [
  "Technology & Software",
  "Operations & Supply Chain",
  "Healthcare",
  "Engineering & Construction",
  "Finance & Administration",
  "Education",
  "Hospitality",
] as const;
export type Profession = (typeof professions)[number];
export const supportTypes = ["Bridging Cohort", "Stipend Support", "Exam Fee Waiver"] as const;
export type SupportType = (typeof supportTypes)[number];

const rolePatterns: [Profession, RegExp][] = [
  ["Technology & Software", /engineer.*(software|web|frontend|backend)|software|developer|programmer|it |data|analyst|devops|tech/],
  ["Healthcare", /nurse|doctor|physician|medical|health|pharmac|midwife|clinic|dentist|lab tech|caregiver/],
  ["Engineering & Construction", /civil|mechanical|electrical|construction|architect|builder|surveyor|electrician|plumber|welder|engineer/],
  ["Finance & Administration", /account|finance|bank|audit|admin|bookkeep|clerk|secretar|hr|human resources|payroll/],
  ["Education", /teacher|lecturer|tutor|educat|professor|instructor|school|trainer/],
  ["Hospitality", /chef|cook|hotel|hospitality|waiter|barista|catering|tourism|housekeep|reception/],
  ["Operations & Supply Chain", /operation|logistic|supply|warehouse|procure|driver|coordinator|project|manager/],
];
/** Explicit choice wins; otherwise infer from the role text; defaults to Technology & Software. */
export function professionFor(role: string, chosen?: string): Profession {
  if (chosen && (professions as readonly string[]).includes(chosen)) return chosen as Profession;
  const r = ` ${role.toLowerCase()} `;
  return rolePatterns.find(([, re]) => re.test(r))?.[0] ?? "Technology & Software";
}
export const professionDetails: Record<
  Profession,
  { pathway: string; recommendation: string; sampleRoles: string; sampleSkills: string }
> = {
  "Technology & Software": {
    pathway: "Computer science / software engineering competency pathway",
    recommendation: "accessible web development and SQL security micro-certifications",
    sampleRoles: "Software Engineer, Data Analyst, IT Support",
    sampleSkills: "React, Python, SQL, Git",
  },
  "Operations & Supply Chain": {
    pathway: "Logistics & supply chain operations competency pathway",
    recommendation: "inventory management, procurement ethics and digital logistics micro-certifications",
    sampleRoles: "Logistics Coordinator, Warehouse Supervisor, Procurement Officer",
    sampleSkills: "Inventory control, Excel, Procurement, Scheduling",
  },
  Healthcare: {
    pathway: "Health professional bridging & licensure-preparation pathway",
    recommendation: "clinical-language, patient safety and local licensing-exam preparation modules",
    sampleRoles: "Registered Nurse, Pharmacist, Community Health Worker",
    sampleSkills: "Patient care, Triage, Infection control, Medical records",
  },
  "Engineering & Construction": {
    pathway: "Engineering & construction professional recognition pathway",
    recommendation: "local building codes, site safety and CAD/BIM micro-certifications",
    sampleRoles: "Civil Engineer, Site Supervisor, Electrician",
    sampleSkills: "AutoCAD, Site safety, Structural design, Estimating",
  },
  "Finance & Administration": {
    pathway: "Finance, accounting & administration competency pathway",
    recommendation: "local tax rules, IFRS fundamentals and accounting software micro-certifications",
    sampleRoles: "Accountant, Office Administrator, Payroll Officer",
    sampleSkills: "Bookkeeping, Excel, IFRS, Payroll",
  },
  Education: {
    pathway: "Teaching qualification recognition & classroom-readiness pathway",
    recommendation: "local curriculum, inclusive pedagogy and teacher-registration preparation modules",
    sampleRoles: "Secondary Teacher, Early Years Educator, Trainer",
    sampleSkills: "Lesson planning, Classroom management, Assessment, Mentoring",
  },
  Hospitality: {
    pathway: "Hospitality & culinary skills recognition pathway",
    recommendation: "food safety, guest service and hospitality operations micro-certifications",
    sampleRoles: "Chef, Front Office Agent, Housekeeping Supervisor",
    sampleSkills: "Food safety, Customer service, Menu costing, Inventory",
  },
};

export type SupportProgram = {
  id: string;
  name: string;
  provider: string;
  professions: Profession[];
  supports: SupportType[];
  mode: string;
  eligibility: string;
  url: string;
};
export const supportPrograms: SupportProgram[] = [
  { id: "sp-tech", name: "Software Bridging Bootcamp", provider: "Kiron Open Higher Education", professions: ["Technology & Software"], supports: ["Bridging Cohort", "Stipend Support"], mode: "Online · Self-paced with cohort sessions", eligibility: "Open to learners with refugee or forced-migration backgrounds; stipends limited per cohort.", url: "https://kiron.ngo/" },
  { id: "sp-cloud", name: "Cloud & Data Certification Track", provider: "Coursera for Refugees", professions: ["Technology & Software", "Finance & Administration"], supports: ["Exam Fee Waiver"], mode: "Online · Flexible", eligibility: "Fee waivers via partner organizations; availability varies by intake.", url: "https://www.coursera.org/" },
  { id: "sp-health", name: "Health Professional Re-entry Program", provider: "Upwardly Global", professions: ["Healthcare"], supports: ["Bridging Cohort", "Exam Fee Waiver"], mode: "Hybrid · Coaching + exam prep", eligibility: "For internationally trained health professionals with work authorization in the host country.", url: "https://www.upwardlyglobal.org/" },
  { id: "sp-ops", name: "Logistics & Supply Chain Fundamentals", provider: "edX Learning Partners", professions: ["Operations & Supply Chain"], supports: ["Stipend Support", "Exam Fee Waiver"], mode: "Online · 10 weeks", eligibility: "Financial assistance by application; certificate fees may be waived.", url: "https://www.edx.org/" },
  { id: "sp-eng", name: "Engineering Recognition Bridge", provider: "WES Gateway Program", professions: ["Engineering & Construction"], supports: ["Bridging Cohort", "Exam Fee Waiver"], mode: "Online · Credential assessment + mentoring", eligibility: "For applicants with partial or missing records; documentation alternatives considered case by case.", url: "https://www.wes.org/" },
  { id: "sp-fin", name: "Finance & Admin Skills Cohort", provider: "Generation", professions: ["Finance & Administration", "Operations & Supply Chain"], supports: ["Bridging Cohort", "Stipend Support"], mode: "In-person or virtual · 8–12 weeks", eligibility: "Free tuition in participating countries; living stipends depend on local partner funding.", url: "https://www.generation.org/" },
  { id: "sp-edu", name: "Teachers for Tomorrow Bridging Course", provider: "Instant Network Schools", professions: ["Education"], supports: ["Bridging Cohort", "Stipend Support"], mode: "Hybrid · Classroom practicum", eligibility: "For qualified teachers seeking local registration; placements depend on host schools.", url: "https://www.unhcr.org/" },
  { id: "sp-hosp", name: "Hospitality Careers Launchpad", provider: "Generation", professions: ["Hospitality"], supports: ["Bridging Cohort", "Stipend Support", "Exam Fee Waiver"], mode: "In-person · 6 weeks + placement", eligibility: "Food-safety certification fees covered where partner funding is available.", url: "https://www.generation.org/" },
  { id: "sp-health2", name: "Community Health Worker Upskilling", provider: "Amref Health Africa", professions: ["Healthcare"], supports: ["Stipend Support"], mode: "Blended · Mobile learning", eligibility: "Priority for candidates in partner regions; stipends subject to program availability.", url: "https://amref.org/" },
];
export function filterPrograms(profession: string, support: string) {
  return supportPrograms.filter(
    (p) =>
      (profession === "All" || p.professions.includes(profession as Profession)) &&
      (support === "All" || p.supports.includes(support as SupportType)),
  );
}
