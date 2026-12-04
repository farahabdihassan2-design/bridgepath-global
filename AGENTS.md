<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## Application architecture

- Keep candidate and workflow state in the shared BridgePath provider and persist it to localStorage after hydration; the brief explicitly requires device-local persistence.
- Keep scoring, matching, eligibility and readiness formulas in a browser-safe pure module with rule tests; every track must use the same calculations.
- Treat passport scores, credential mapping, legal guidance, listings and cohort numbers as simulations, not external verification or live services; the prototype has no external verification or partner integration.
- Use separate TanStack content routes for each track and dashboard, with a shared root navigation and page-specific metadata; all named destinations must open directly.
- Preserve the existing storage key and legacy document values; normalize expanded document statuses through the shared pure mapping so old saved profiles and all existing calculations remain compatible.
- Keep the UN member/observer country catalog and localized country/pathway guidance in browser-safe pure modules; preserve stored region labels and use general resources rather than inventing country-specific legal rules.
- Keep profession assessment selection and scoring shared across passport views and exports; preserve default technology answers for legacy profiles and the demo.
- Store support-program interest in the shared device-local state and label illustrative programs and unsent referrals clearly; no institutional integration is available.
- Share grouped searchable selectors and static language/ISO currency catalogs across screens; keep stored values stable and show English fallback explicitly for untranslated languages.
- Resolve work resources through curated official labor/immigration links with a clearly labeled country-specific authority search fallback; never present search results as verified legal guidance.
- Prepare readiness PDFs from shared state in the browser before the download click; this preserves device privacy and mobile download activation, with Unicode rendering fallback for candidate names.
