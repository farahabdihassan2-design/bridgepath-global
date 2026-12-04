import { z } from "zod";
import { initialState, type AppState } from "./bridgepath";

const short = z.string().max(500);
const ids = z.array(short).max(500);
export const progressSchema = z.object({
  candidate: z.object({
    name: short, role: short, years: z.number().min(0).max(100), qualification: short,
    country: short, documents: short, portfolio: z.string().max(2000), summary: z.string().max(20000),
    skills: z.string().max(10000), profession: short.optional(),
  }),
  passport: z.object({ id: short, score: z.number().min(0).max(100), generatedAt: short }).nullable(),
  answers: z.array(short).length(3), legal: ids, payment: ids, language: short, pathway: short,
  region: short, applications: ids, mentors: ids, milestone: z.number().int().min(0).max(100),
  demo: z.literal(false), employer: z.literal(false), referrals: ids.optional(),
  invoice: z.object({ client: short, description: z.string().max(5000), hours: z.number().min(0).max(100000), rate: z.number().min(0).max(1000000), currency: short }),
});

export function accountProgress(state: AppState) {
  if (state.demo) throw new Error("Demo progress cannot be saved to an account.");
  return progressSchema.parse({ ...state, employer: false });
}

export function newAccountProgress(guest: AppState, name = ""): AppState {
  if (!guest.demo) return { ...guest, demo: false, employer: false };
  return { ...structuredClone(initialState), candidate: { ...initialState.candidate, name } };
}

export function restoreAccountProgress(input: unknown): AppState {
  const result = progressSchema.parse(input);
  return { ...initialState, ...result, candidate: { ...result.candidate } };
}