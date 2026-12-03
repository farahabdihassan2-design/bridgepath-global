import { describe, expect, it } from "vitest";
import { countries, countryOptions } from "@/lib/countries";
import { workGuidance, workPathways } from "@/lib/work-guidance";
import { professions, professionFor, filterPrograms } from "@/lib/professions";
import { quizFor } from "@/lib/assessments";
import { demoState, equivalence, quizScore, stipendEligible, listings } from "@/lib/bridgepath";

describe("Global country and pathway rules", () => {
  it("offers 193 UN member states, two observer states and Global / Remote", () => {
    expect(countries).toHaveLength(195);
    expect(new Set(countryOptions).size).toBe(196);
    for (const country of [
      "Kenya",
      "Somalia",
      "China",
      "Holy See",
      "State of Palestine",
      "Global / Remote",
    ]) {
      expect(countryOptions).toContain(country);
    }
  });
  it("never falls back to Kenya for another country", () => {
    for (const country of countryOptions.filter((c) => c !== "Kenya")) {
      for (const pathway of workPathways) {
        const result = workGuidance(country, pathway);
        expect(result.resource.url).not.toBe("https://refugee.go.ke/");
        expect(result.resource.name).not.toContain("Kenya");
      }
    }
    expect(workGuidance("Kenya", "Local Formal Employment").resource.url).toBe(
      "https://fns.immigration.go.ke/",
    );
  });
  it("changes guidance with all three pathways and the selected jurisdiction", () => {
    const local = workGuidance("Canada", "Local Formal Employment");
    const remote = workGuidance("Canada", "Remote Global Contracting");
    const trial = workGuidance("Canada", "Paid Returnship Trial");
    expect(local.pathwayNote).toContain("payroll tax");
    expect(remote.pathwayNote).toContain("self-employment");
    expect(trial.pathwayNote).toContain("paid trial");
    expect(
      new Set([local, remote, trial].map((x) => JSON.stringify(x.guidance.complianceSteps))).size,
    ).toBe(3);
    expect(
      workGuidance("Japan", "Paid Returnship Trial").guidance.complianceSteps[0]?.[1],
    ).toContain("Japan");
    expect(workGuidance("Global / Remote", "Local Formal Employment").pathwayNote).toContain(
      "residence country",
    );
  });
  it("keeps scoped compliance guidance available in all five languages", () => {
    for (const language of ["English", "Arabic", "French", "Swahili", "Chinese"]) {
      expect(
        workGuidance("Canada", "Paid Returnship Trial", language).guidance.complianceSteps,
      ).toHaveLength(4);
    }
    expect(workGuidance("Canada", "Paid Returnship Trial", "Chinese").pathwayNote).toContain(
      "有薪试岗",
    );
  });
});

describe("All-profession support", () => {
  it.each([
    ["Software Engineer", "Technology & Software"],
    ["Logistics Coordinator", "Operations & Supply Chain"],
    ["Registered Nurse", "Healthcare"],
    ["Civil Engineer", "Engineering & Construction"],
    ["Accountant", "Finance & Administration"],
    ["Teacher", "Education"],
    ["Chef", "Hospitality"],
  ])("infers the profession for %s", (role, profession) => {
    expect(professionFor(role)).toBe(profession);
  });
  it("lets an explicit profession override role inference", () => {
    expect(professionFor("Software Engineer", "Healthcare")).toBe("Healthcare");
  });
  it.each(professions)("provides three scored questions and support for %s", (profession) => {
    const questions = quizFor("", profession);
    expect(questions).toHaveLength(3);
    const answers = questions.map((q) => q.correct);
    expect(quizScore(answers, questions)).toBe(3);
    expect(stipendEligible([answers[0] ?? "", answers[1] ?? "", "wrong"], questions)).toBe(true);
    expect(stipendEligible([answers[0] ?? "", "wrong", "wrong"], questions)).toBe(false);
    expect(stipendEligible([answers[0] ?? "", answers[1] ?? "", ""], questions)).toBe(false);
    expect(filterPrograms(profession, "All").length).toBeGreaterThan(0);
  });
  it("filters support type and profession together", () => {
    expect(filterPrograms("Healthcare", "Exam Fee Waiver").map((p) => p.id)).toEqual(["sp-health"]);
    expect(filterPrograms("Education", "Exam Fee Waiver")).toEqual([]);
  });
  it("preserves the legacy technology demo score and credential mapping", () => {
    expect(quizScore(demoState.answers, quizFor(demoState.candidate.role))).toBe(3);
    expect(equivalence(demoState.candidate)).toBe(
      "Computer science / software engineering competency pathway",
    );
  });
  it.each([
    "Technology",
    "Operations & Supply Chain",
    "Healthcare",
    "Engineering & Construction",
    "Finance & Administration",
    "Education",
    "Hospitality",
  ])("includes sample pathways for %s", (category) => {
    expect(listings.filter((l) => l.category === category).length).toBeGreaterThan(0);
  });
});
