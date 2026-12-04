<!-- PROJECT-SKILLS:BEGIN -->
## Skills available to this project

Use skills from the current catalog when relevant; read the selected SKILL.md and its dependencies first.
- `Current Notion catalog`: `.project-context/CATALOG.md`
<!-- PROJECT-SKILLS:END -->

# Marketing OS — Agent Instructions

> Durable context and hard rules for this project. Read this first, then `PROJECT.md` for
> current status. If something will still be true next month it belongs here; "what happened
> this session / what's next" belongs in `PROJECT.md`.

Repository: `https://github.com/ascensio-digital/marketing` (migrated from `vincent-laroche/marketing-os`). The local worktree path may vary; resolve it with `git rev-parse --show-toplevel`. Follows the standard project convention — `AGENTS.md` (rules) + `CLAUDE.md` and `GEMINI.md` (runtime entry points referring to AGENTS.md) + `PROJECT.md` (living status log).
Update `PROJECT.md` at the end of every session; only touch this file when a durable rule changes.

## 1. Legacy Email Reference File and current implementation ownership

`Email Reference File/` preserves the approved Notion export used by this repository's legacy generators. Current email implementation and assets are owned by `ascensio-digital/email` (`~/06_projects/repo_email`), following its AGENTS.md and current approved source records. The dated rules here constrain maintenance of this repository's legacy output; they do not supersede that current implementation, Airtable task ownership, or current brand rules.

- Never author, "improve", or invent campaign structure or copy that contradicts it.
- Copy is used **verbatim** from `emails_modules_hubspot versionr/*.md`.
- Module composition comes from `modules_master …_all.csv` and the per-module pages.
- If it looks stale, ask Vincent to re-export from Notion — do not patch around it.
- When maintaining these legacy generators, resolve a mismatch against the approved source record before rebuilding. Current cross-project instructions and the current email implementation keep their own authority.

**Amendment — module order, approved 2026-09-05 by Vincent (#138).** `Module Stack` in
`modules_master …_all.csv` is **descriptive, not generative**. Composition may originate in the
Unlayer block editor rather than the CSV, and the export writes the resulting module order back
so the CSV stays accurate rather than silently stale.

Within this legacy generator scope, the source-integrity rules below remain applicable. Copy still comes **verbatim** from
the decks, and composition still draws only on the approved Atelier Zero module library — an
editor may reorder and swap approved modules, never invent copy or a module. A missing copy
block remains a re-export question, never something to write locally (#139).

**Amendment — brand tokens own email colour, approved 2026-11-22 by Vincent (Decision 8A, #157).**
This amends the 2026-08-19 rule that took email colour from `Email Reference File/`. The brand
design system (`ascensio-digital/brand-design-system`) now owns email colour through
`generated/email/palette.json` and `platforms/email.md` (replacing the retired `specs/PLATFORM_EMAIL.md`
and `specs/ATELIER_ZERO_RULEBOOK_V1.md`). Legacy corals `#EA6452` and `#ED6F5C` become Brand Coral
`#FF5757`. The later owner decision of 2026-11-22 sets heading pivots to Ink on light grounds and Brand Coral on Ink; resolve `text.pivot` from the current generated palette. Coral Deep remains a separate large-sequence-numeral role (`text.numeral`), not the heading-pivot color. Legacy warm
neutrals map to canonical Atelier Zero tokens: Bone `#F7F1DE` (card), Paper `#EFE7D2` (inset),
Ink `#15140F` (headings & body), Ink Mute `#5A5448` (captions & metadata), and `#D3CEBD` / `#CCC5B3`
(flattened Ink 16% hairline on Bone / Paper). `Email Reference File/` remains the preserved verbatim input
for this repository's legacy campaign generators; current email work resolves its source through `repo_email`.

**Exception — the page background is transparent, decided 2026-08-19 by Vincent (unchanged).** The
brand email palette above applies to *cards and insets only*. `<body>` and the outer wrapper
table are `background-color:transparent` on every email; neither Bone `#F7F1DE` nor Paper `#EFE7D2`
is painted as a page background. The client's own background shows through the gutter, and it will
go dark in dark-mode clients — that is intended, not a bug to patch. Reintroducing a page background
in a new or rebuilt template is a regression.

Contents:

| Path | Contents |
|---|---|
| `emails_master …_all.csv` | Emails database — every email, journey, timing, metadata. |
| `modules_master …_all.csv` | Modules database — every module and which emails use it. |
| `emails_modules_hubspot versionr/` | 58 email copy decks (`.md`, incl. 5 `Journey · … Master`) + 104 complete HubSpot module trios (`module.html` + `fields.json` + `meta.json`), light and dark. |
| `modules_master/` | 80 per-module Notion pages. |
| `Atelier Zero — Resolved HTML Module Previews (102)/` | 104 rendered module previews. The folder name is historical and must not be treated as the current count. |

Email families: `W-` welcome, `PP-` post-purchase, `CR-` cart recovery, `WB-` win-back,
`RO-` reorder, `C-` consultation, `BR-` browse, `NL-01…20` newsletter.

## 2. No marketing send path

No script in this repo sends or schedules **marketing** email. All marketing campaigns and
lifecycle journeys are built for Shopify Messaging + Shopify Flow, and activation/sending remains
a manual, deliberate, out-of-band act by Vincent. This is a standing safety rule, not a current
limitation — do not add a marketing send path.

**Narrow, deliberate exception — transactional only.** `mailersend/send_service_email.py`
does send, because order confirmations and shipping notices are service mail a customer is
waiting on, not campaigns. It is bounded by `ALLOWED_RECIPIENTS`, a module constant checked
immediately before the request is issued; no flag, environment variable or payload field can
extend it, and any other address aborts before a socket opens. Widening that allowlist is a
deliberate decision, never a side effect. Everything else in this repo remains send-free.

Historical MailerLite hazard: a campaign with **no group/segment** can mean "all active
subscribers", not "no recipients". The live account had zero campaigns on 2026-08-24. Do not
create or restore MailerLite campaigns for this programme. If Vincent explicitly reopens a
MailerLite campaign scope later, every draft must use the safeguard group
`⛔ DO NOT SEND — Lifecycle Drafts (parked)` (id `196158361233786451`).

## 3. Recorded platform roles for this implementation

Verify current provider access and deployed state before operational work. Dates below remain historical observations; they are not revalidated by publishing this instruction file.

**Shopify Messaging + Shopify Flow — the sole marketing campaign and lifecycle platform.**
Decided 2026-08-19 by Vincent. The 53 emails in `Email Reference File/` (J1–J5, W, N)
build and send from Shopify. Sender-domain authentication was confirmed **Authenticated** in
Shopify admin on 2026-08-21. Consent must still be verified *inside Shopify*, per channel,
before any journey is activated; the broad subscribed segment is not safe to activate.

**MailerLite — legacy/reference only.** Account 2582639 is not a
campaign or lifecycle platform for this project. Live re-verification on 2026-08-24 found zero
campaigns and one disabled legacy welcome automation. `mailerlite/` preserves old builders,
rendered emails, account mechanics, and migration evidence only. Do not push, restore, or create
MailerLite campaigns or lifecycle automations unless Vincent explicitly reopens that platform
scope in a future conversation.

**MailerSend — transactional only.** Replaced Resend 2026-08-19 (Vincent), consolidating
onto MailerLite's sibling platform. Lives in `mailersend/`: `send_service_email.py` plus six
templates. Uses `MAILERSEND_API_TOKEN`. Every accepted send is recorded in
`.send-ledger.json` keyed by (type, order number, recipient, content fingerprint), so
re-running is a no-op unless `--force`.

The three `SVC-*` templates (order confirmed, specification review, reorder received) are
**build output** of `build_service_emails.py`, drawn from the Figma Email Design System
canvas `225:357`. Edit the builder, never the HTML; `--check` fails when they have drifted.
`mailersend/DESIGN-NOTES.md` records every place those templates depart from the Figma
frames and why — read it before "correcting" one back. The older `PP-1` / `PP-4` pair is
hand-written and covers the same order-confirmation ground as `SVC-1`; which one is
canonical is Vincent's call, not a cleanup.

**Resend — decommissioned 2026-08-19.** Superseded by MailerSend. `~/02_dev/mkt-resend`
(its own git repo and remote) **stays on disk regardless**: `mailerlite/import_prospects.py`
reads its prospect CSV. Override that location with `PROSPECT_IMPORT_DIR`. Do not delete
that repo without first rehoming the CSV.

**MailerLite's Shopify integration — quarantine/catalog bridge only, never an audience source.**
Set 2026-08-19 by Vincent after the integration
synced 631 subscribers into the *marketing* group while ignoring Shopify's own consent
state (95 had none). **This integration must never source a MailerLite audience.** The historical
MailerLite audience was built from the HubSpot export by `select_audience.py`. Current Shopify
campaign audiences remain inside Shopify and are gated by the consent tags documented in
`shopify-messaging/PHASE5-PLAN.md`. The MailerLite shop connection is retained only so product data
can populate e-commerce blocks; its subscriber sync is pointed at
`⛔ Shopify sync — quarantine` (id `196200001017218918`) with resubscribe and popups off, so
anything it imports lands somewhere inert. Never point it at a sending group.

**HubSpot — historical.** Account 50966981. **Access was lost in 2026-08** — the OAuth
connector token is expired and only `HUBSPOT_SERVICE_KEY` works, which is what
`export_hubspot.py` uses. Earlier notes in this file claiming a write-capable HubSpot
connector are obsolete. The entire HubSpot module/email build (`modules/`, `emails/`) was
removed from the working tree 2026-08-18; it remains in git history at `e892e64` and
earlier. The 104 module trios that survived that migration live in the reference file.

**Figma — review surface.** Where Vincent looks at a complete HTML email before it ships.
Not where email HTML is authored, stored, or sent from. The v3 design tokens originate here.

**Notion — the database layer.** Holds campaign metadata, copy drafts, and performance
stats. `Email Reference File/` is an export *of* Notion, which is why Notion wins upstream.

## 4. Brand

**Always resolve the brand authority at use time — never trust a palette hardcoded in a doc.**
The canonical brand design system lives in `ascensio-digital/brand-design-system`
(`/Users/vincent/06_projects/repo_brand-design-system`): DTCG tokens (`tokens/*.tokens.json`), generated
email palette (`generated/email/palette.json`), and channel contract (`platforms/email.md`).

## 5. No wallpaper behind an email

**Hard rule, set 2026-08-19 by Vincent.** An email paints no page background. `<body>` and
the outer wrapper table are `background-color:transparent`, so the client's own background
shows through the gutter between the card column and the window edge. Colour belongs to
cards and to insets inside cards — never to the surface behind them.

This is not a palette question and does not reopen one: no value is correct there, including
Bone `#F7F1DE`, Paper `#EFE7D2` and `#F6EFD9`. Those remain correct as *card* surfaces.

Applies to every email artifact in this repo. Enforced at the source, not per file:
`mailerlite/ml_components.py` (`PAGE_BG`) and `mailersend/build_service_emails.py` (`PAGE`).
The two hand-written MailerSend templates, `PP-1` and `PP-4`, carry it inline. A rebuilt or
new template that reintroduces a page background is a regression.

Consequence to expect: on a dark-mode client the gutter goes dark while the cards stay light.
That is the intended behaviour, not a bug to patch with a background.

## 6. PII

`exports/` holds HubSpot CRM exports (contacts, deals, orders, companies). It is
**gitignored and must stay that way.** Never commit it, never paste its contents into a
conversation, never publish it. Read only the named credential needed for the authorized operation from the configured secret source; never print, copy, persist, or commit its value, and do not expose an entire environment file.

## 6b. Customer proof rights — settled, do not re-ask

**Decided 2026-08-29 by Vincent.** Reviews in `proof-bank/` carrying
`permission: published-review` **may be used in marketing email**. This is Vincent’s recorded authorization for that tagged review set. It does not extend to unrelated sources or remove the claims and attribution checks below.

This is standing policy, not a per-review judgement. Do not reopen it per email, per
review, or per campaign, and do not ask Vincent to verify a review that already carries
`published-review`. An agent about to ask "is this proof cleared for email use?" has its
answer here.

The `used_in` field maps a review to the email that uses it. It is **hand-maintained
editorial work**, not generator output — `extract_proof_bank.py` writes it empty and a
re-run destroys it (#129). Never regenerate the proof bank without preserving `used_in`.

Two things this does **not** settle, and which still need judgement:

- **Claims.** A review asserting a result the brand cannot substantiate is a claims
  problem, not a rights problem.
- **Attribution accuracy.** Author name, rating and product must match the source record.

Neither should ever surface as "please verify this proof."

## 7. Marketing OS shared layer

The repository now contains the shared Marketing OS control plane and a Social Media OS domain in addition to the existing Email OS. Read `docs/marketing-os/OPERATING-CONTRACT.md` before changing shared records, social schemas, cross-channel references, or platform workflows.

- Keep the existing Email Reference File, `campaign-os-key` namespace, 69-record inventory, Shopify boundaries, and email preview/release gates intact.
- Social records use the separate `social-os-key` namespace and the hierarchy Social Campaign → Content Concept → platform Publication.
- A merged PR, approval, preview, scheduled date, or platform draft is never proof of external publication or email send.
- Large social media stays in the approved asset system. Git stores references, checksums, rights, consent, and permitted-use metadata only.
- Social platform operations remain disabled by default and require explicit approval, narrow scope, idempotency, external read-back, and Issue evidence.
- The initial records under `social-media/campaigns/schema-fixture/` are non-production structural fixtures, not approved marketing content.

## Working conventions

- Python 3, stdlib-only (`urllib.request`, `csv`, `json`) — no dependency stack here.
- Scripts are idempotent and support `--dry-run` where they touch a live account.
- `trash` over `rm`.
- Read before editing; minimal diffs; flag breaking changes before making them.

## 8. Airtable task ownership; GitHub implementation evidence

Current project work is owned by Airtable under CORE.md: Founder Tasks for Vincent and Commander Work Queue for agents, linked to the appropriate project or domain record. Record findings, blockers, decisions, results, and next actions on that work item. GitHub issues, PRs, and the historical Email/Social project boards carry implementation and release evidence; they are not a second task queue.

Preserve existing compiled campaign/email issue identities and generator invariants below. When an implementation issue is required by existing tooling, link it to the Airtable owner and preserve generated sections. Do not auto-create duplicate GitHub work merely because a finding was mentioned in chat. `PROJECT.md` remains project status and session evidence, not the authoritative backlog.

**Issue and Project mechanics.** Two kinds of Issue exist, and they must not be confused:

- **Compiled Issues** — the 69 implementation records (7 Campaigns, 53 Emails, 8 Tasks, 1 Bug) built by
  `tools/github_campaign_os/` from the Email Reference File and the build ledger. Each carries a
  hidden `<!-- campaign-os-key: … -->`. Never hand-create one and never hand-edit its generated
  snapshot or authority blocks; the synchronizers rewrite those and preserve everything else.
- **Filed Issues** — new Tasks, Bugs, and Experiments discovered while working. File these through
  `.github/ISSUE_TEMPLATE/`. They must **not** carry a `campaign-os-key`, because that marker is
  what makes `verify_issues` count an Issue in the compiled inventory; adding one to a hand-written Issue breaks
  the 69-record invariant.

Regenerate the manifest with `python3 -m tools.github_campaign_os.build_manifest --write` and never
hand-edit `github-campaign-os/*.json` — a stale generated file is a defect and the test suite fails
on it. Generate from a **clean** worktree: the manifest fingerprints source bytes, so generating
while another worktree is dirty produces fingerprints that match no commit.

Canonical email codes come from the manifest, never from a filename. `13-pp-7b.html` is `PP-7b`,
not `PP-7B`; uppercasing a filename silently breaks the Issue lookup for that one email.

Credentials are ephemeral. There is no GitHub token in `~/.env`; the working credential is the
`gh` CLI keyring (`gh auth token`). Never print, persist, or commit it.

**Merge is not activation.** Closing an Issue or merging a pull request accepts a repository
deliverable only. It never configures Shopify Messaging, creates or enables a Flow, changes an
audience or consent state, schedules, activates, or sends. Creative Stage, Messaging State, and
Flow State are deliberately independent and must never be inferred from one another.

## 9. Email preview publication is explicit and ledger-backed

GitHub Pages uses the Actions build source for the static Email Preview Gallery. Enabling Pages is
installation only; it does not approve or publish an Email. The custom domain and Cloudflare DNS
remain separate external changes and require their own current approval.

- Pull-request previews are private, authenticated Actions artifacts with 14-day retention. They
  are temporary review evidence, never a Project `Preview URL`, and must be reproducible from the
  exact source revision after expiry.
- Public publication requires a per-Email `preview_public: true` selection, deliberate manual
  workflow dispatch with an exact committed `main` SHA, canonical Email Issue and merged PR
  provenance, a complete fail-closed render of the public-approved set, and HTTPS read-back.
- Merge, approval, Stage, scheduling, `preview_public: true` by itself, or Pages enablement never
  triggers publication.
- Every preview uses fictional reusable fixture personas/states. Real customer data, checkout or
  unsubscribe tokens, customer-specific links, private artifact URLs, and unresolved or unsupported
  Liquid are forbidden. Sensitive destinations are replaced with inert preview links.
- A public URL becomes canonical only through `email-previews/publication-ledger.json` after its
  ledger-only pull request merges. `tools/github_campaign_os/` derives the Issue snapshot and
  Project `Preview URL` from that committed ledger; do not hand-edit either surface.

## Shared startup and coordination contract — 2026-12-03

Read `~/03_agents/config/core/CORE.md` and `~/06_projects/AGENTS.md` for current cross-project rules, then this file and the applicable `PROJECT.md`. At each new session or worktree, run `python3 ~/03_agents/scripts/project_startup.py refresh --cwd <current-project>` unless the session hook already supplied a successful report for this checkout. Read the resulting relevant skills before work; preserve local files and report any conflict or unavailable source.

New Git worktrees belong in `<main-repository>/.worktrees/<task>`. Inspect existing worktrees and preserve active, dirty, or unpushed work. Airtable owns work items under CORE.md: Founder Tasks for Vincent and Commander Work Queue for agents, linked to the project; GitHub/Linear carry implementation and CI evidence when required. Notion owns authored operating instructions and skills. Product source, release rules, account isolation, and scoped permissions below retain their stated scope.
