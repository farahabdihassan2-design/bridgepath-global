import { professionFor, type Profession } from "./professions";
export type Question = { question: string; options: string[]; correct: string };
function question(prompt: string, correct: string, other: [string, string]): Question {
  return { question: prompt, options: [other[0], correct, other[1]], correct };
}
export const technologyQuiz: Question[] = [
  {
    question: "What enables a team to track and safely merge changes to a shared project?",
    options: ["Version control", "A shared password", "Deleting old files"],
    correct: "Version control",
  },
  {
    question: "Which practice protects a database from SQL injection?",
    options: ["Longer table names", "Parameterized queries", "Public database access"],
    correct: "Parameterized queries",
  },
  {
    question: "What makes a web form usable with assistive technology?",
    options: ["Color-only instructions", "Placeholder-only fields", "Accessible labels"],
    correct: "Accessible labels",
  },
];
const assessments: Record<Profession, Question[]> = {
  "Technology & Software": technologyQuiz,
  "Operations & Supply Chain": [
    question(
      "What should you do when physical stock differs from the inventory record?",
      "Reconcile and investigate the discrepancy",
      ["Ignore the difference", "Change records without checking"],
    ),
    question(
      "How should a supplier conflict of interest be handled?",
      "Disclose it and follow procurement policy",
      ["Keep it private", "Choose the supplier without review"],
    ),
    question(
      "What improves traceability of a shipment?",
      "Accurate shipment and receiving records",
      ["Removing tracking references", "Relying only on memory"],
    ),
  ],
  Healthcare: [
    question(
      "What should you verify before administering a prescribed medicine?",
      "Patient identity and the medication order",
      ["Only the room number", "Only the package color"],
    ),
    question(
      "What reduces infection transmission between patients?",
      "Hand hygiene and appropriate precautions",
      ["Reusing gloves", "Skipping hand hygiene"],
    ),
    question(
      "How should an urgent deterioration in a patient be handled?",
      "Escalate promptly using the clinical protocol",
      ["Wait until the next shift", "Leave it undocumented"],
    ),
  ],
  "Engineering & Construction": [
    question(
      "What should you do when a site hazard is identified?",
      "Make the area safe and report the hazard",
      ["Continue without reporting", "Remove the warning sign"],
    ),
    question("Which drawing should guide construction work?", "The current approved revision", [
      "Any old draft",
      "An unapproved sketch",
    ]),
    question(
      "What should happen before a structural design change is built?",
      "Review and approval by the responsible professional",
      ["Proceed without review", "Only a verbal guess"],
    ),
  ],
  "Finance & Administration": [
    question(
      "What is the purpose of a bank reconciliation?",
      "Compare bank transactions with accounting records",
      ["Delete unmatched entries", "Estimate cash without records"],
    ),
    question(
      "What reduces the risk of unauthorized payments?",
      "Separate approval and payment responsibilities",
      ["Share all passwords", "Skip supporting documents"],
    ),
    question(
      "How should confidential payroll data be handled?",
      "Restrict access to authorized people",
      ["Publish it openly", "Send it to every colleague"],
    ),
  ],
  Education: [
    question(
      "What helps evaluate whether learners met a lesson objective?",
      "An assessment aligned with the objective",
      ["Attendance alone", "An unrelated activity"],
    ),
    question(
      "What supports learners with different accessibility needs?",
      "Adapt materials and provide reasonable accommodations",
      ["Use only one rigid format", "Exclude learners who need support"],
    ),
    question(
      "How should a safeguarding concern be handled?",
      "Follow the safeguarding reporting procedure",
      ["Ignore the concern", "Promise to keep it secret"],
    ),
  ],
  Hospitality: [
    question("What helps prevent food cross-contamination?", "Separate raw and ready-to-eat food", [
      "Use the same unwashed board",
      "Store raw meat above cooked food",
    ]),
    question(
      "How should a guest complaint be handled?",
      "Listen, document and resolve or escalate appropriately",
      ["Dismiss the guest", "Promise an unavailable service"],
    ),
    question(
      "What should you do when a guest reports a food allergy?",
      "Confirm ingredients and follow the allergy protocol",
      ["Guess the ingredients", "Remove only visible allergens"],
    ),
  ],
};
export function quizFor(role = "", profession?: string): Question[] {
  return assessments[professionFor(role, profession)];
}
