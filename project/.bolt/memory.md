# Project memory

## Product intent & audience

- Web app imported from `https://github.com/hic7am9/36`; user opened it for editing (Arabic speaker).
- Includes calendar/appointment features with iCal export/sync (edge functions `export-ical`, `sync-ical` — deployed and active).
- Has multiple pages including an admin dashboard and reports section.

## Brand personality & voice

- Not yet inferred.

## Visual design & UX direction

- Not yet inferred.

## Decisions, constraints & rationale

- Stack: React + Vite, backend/database on Supabase (edge functions for iCal).
- Project files were moved from a nested `project/` folder to the workspace root; dependencies installed; full build verified with no errors.
- Edge functions `export-ical` and `sync-ical` deployed; no extra user-side configuration needed.

## Open questions & assumptions

- What edits or new features the user wants next (awaiting instruction).
- Exact product domain, audience, and data model of appointments not yet documented.
- No `.bolt/prompt` global instructions exist yet.