import { useState } from "react";
import { ArrowUpRight, CheckCircle2, GraduationCap, HandHeart } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useBridgePath } from "./state";
import { filterPrograms, professions, supportTypes, type Profession } from "@/lib/professions";

export function SupportProgramsDialog({ profession }: { profession: Profession }) {
  const { state, setState } = useBridgePath();
  const [field, setField] = useState<string>(profession);
  const [support, setSupport] = useState("All");
  const results = filterPrograms(field, support);
  const referrals = state.referrals ?? [];
  return (
    <Dialog onOpenChange={(open) => open && setField(profession)}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="mt-3">
          <GraduationCap />
          Explore Support Programs
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[88vh] max-w-3xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Learning institutions & support programs</DialogTitle>
          <DialogDescription>
            Illustrative programs, not verified partner offerings. Funding and fee waivers depend on
            provider eligibility and availability. Referral interest is saved on this device; no
            request is sent to an institution.
          </DialogDescription>
        </DialogHeader>
        <div className="form-grid">
          <label className="field">
            Profession
            <select value={field} onChange={(e) => setField(e.target.value)}>
              <option value="All">All professions</option>
              {professions.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </label>
          <label className="field">
            Support type
            <select value={support} onChange={(e) => setSupport(e.target.value)}>
              <option value="All">All support types</option>
              {supportTypes.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
        </div>
        <p className="muted-note">
          {results.length} program{results.length === 1 ? "" : "s"} found
        </p>
        <div className="grid gap-3">
          {results.length === 0 && (
            <div className="muted-note">
              No programs match these filters yet. Try “All support types”.
            </div>
          )}
          {results.map((p) => {
            const requested = referrals.includes(p.id);
            return (
              <article key={p.id} className="workspace-section !p-4" aria-label={p.name}>
                <h3 className="text-sm font-bold">{p.name}</h3>
                <p className="muted-note">{p.provider}</p>
                <div className="chips mt-2">
                  {p.professions.map((x) => (
                    <span className="chip" key={x}>
                      {x}
                    </span>
                  ))}
                  {p.supports.map((x) => (
                    <span className="chip" key={x}>
                      <HandHeart size={11} />
                      {x}
                    </span>
                  ))}
                </div>
                <p className="muted-note mt-2">
                  <strong>Delivery:</strong> {p.mode}
                  <br />
                  <strong>Eligibility:</strong> {p.eligibility}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    disabled={requested}
                    onClick={() => {
                      setState((s) => ({ ...s, referrals: [...(s.referrals ?? []), p.id] }));
                      toast.success("Referral request recorded", {
                        description: `${p.name} · ${p.provider}. Saved on this device.`,
                      });
                    }}
                  >
                    <CheckCircle2 />
                    {requested ? "Referral requested" : "Request Referral"}
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <a href={p.url} target="_blank" rel="noopener noreferrer">
                      Visit Partner Portal
                      <ArrowUpRight />
                    </a>
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}
