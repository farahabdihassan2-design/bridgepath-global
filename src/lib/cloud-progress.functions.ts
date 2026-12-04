import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { progressSchema, restoreAccountProgress } from "./cloud-progress";
import { initialState } from "./bridgepath";
import type { Json } from "@/integrations/supabase/types";

export const loadAccountProgress = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase, userId } = context;
    const results = await Promise.all([
      supabase.from("profiles").select("full_name,profession_track,selected_region,preferred_language").eq("user_id", userId).maybeSingle(),
      supabase.from("skill_passports").select("candidate,passport,assessment_answers,engagement,invoice").eq("user_id", userId).maybeSingle(),
      supabase.from("compliance_checklists").select("selected_country,work_pathway,legal_items,payment_items").eq("user_id", userId).maybeSingle(),
      supabase.from("program_referrals").select("program_id").eq("user_id", userId).eq("active", true).order("created_at").limit(500),
    ]);
    for (const result of results) if (result.error) throw new Error("Your account progress could not be loaded.");
    const [profileResult, passportResult, checklistResult, referralResult] = results;
    const passport = passportResult.data;
    if (!passport) return null;
    const profile = profileResult.data;
    const checklist = checklistResult.data;
    const engagement = passport.engagement && typeof passport.engagement === "object" && !Array.isArray(passport.engagement) ? passport.engagement : {};
    return restoreAccountProgress({
      ...initialState,
      candidate: passport.candidate,
      passport: passport.passport,
      answers: passport.assessment_answers,
      applications: engagement["applications"] ?? [], mentors: engagement["mentors"] ?? [], milestone: engagement["milestone"] ?? 0,
      invoice: passport.invoice,
      language: profile?.preferred_language ?? "English",
      region: checklist?.selected_country ?? profile?.selected_region ?? "Kenya",
      pathway: checklist?.work_pathway ?? initialState.pathway,
      legal: checklist?.legal_items ?? [], payment: checklist?.payment_items ?? [],
      referrals: referralResult.data?.map((row) => row.program_id) ?? [], demo: false, employer: false,
    });
  });

export const saveAccountProgress = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => progressSchema.parse(input))
  .handler(async ({ context, data }) => {
    const { error } = await context.supabase.rpc("save_bridgepath_progress", { progress: data as Json });
    if (error) throw new Error("Your account progress could not be saved. Please try again.");
    return { saved: true };
  });