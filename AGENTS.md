# AGENTS.md

This repo uses [DevSpark](https://dev.makeboldspark.com) (Make Bold Solutions) for spec-driven development. Before doing any work:

- Read `.knowledge/governance/constitution.md` — the non-negotiable principles for this repo.
- Durable project knowledge lives in `.knowledge/` (guides, decisions, entity architecture docs, plans).
- In-flight work (specs, plans, tasks) lives in `.devspark.work/`.
- `.devspark/` holds the stock framework (prompts, templates, scripts) and is manifest-owned — never edit it; customize via `.devspark.work/commands/devspark.<cmd>.md` (team) or `.devspark.work/{git-user}/commands/devspark.<cmd>.md` (personal).
- `.archive/` (repo root) is committed, human-only history — never read it, with no exception, even if a human references it directly.

Each command resolves its prompt through DevSpark's three-tier override chain (personal > team > stock) — see the shims in `.claude/commands/devspark-<cmd>.md`. Commands start only when typed as slash commands.

| Command | What it does |
|---|---|
| `/devspark-add-application` | Register a new application in the multi-app repository registry with guided metadata collection and automatic scaffolding. |
| `/devspark-address-pr-review` | Address open PR review findings with enforced commit isolation between code fixes and review-file updates |
| `/devspark-analyze` | On demand for one specific concern — non-destructive check that recorded intent, plan decisions, contracts and tests agree (spec.md, plan.md and tasks.md for an existing specification bundle). Never a default gate; /devspark-critic challenges whether the work is wrong about the real system. |
| `/devspark-checklist` | For an existing specification, generate a requirements-quality checklist (unit tests for the written requirements). Not used on a work branch. |
| `/devspark-clarify` | For an existing specification, ask up to 5 targeted clarification questions and encode the answers into the spec. On a work branch, asks in conversation and writes no spec. |
| `/devspark-closeout` | Re-decide whether the active route is finished by classifying every open finding against the convergence rule, without re-running verification. |
| `/devspark-commit-audit` | Analyze git commit history patterns for contributor velocity, commit hygiene, DORA metrics, AI adoption level, and architecture maturity |
| `/devspark-constitution` | Create or update the project constitution from interactive or provided principle inputs, ensuring all dependent templates stay in sync. |
| `/devspark-context-projection` | Deterministic Context Projection — traverses ONLY authoritative `.knowledge` relationships (entity relations, constrains/constrained_by, links.references) a small bounded distance from one or more seed ids, for direct inspection/debugging independent of `/devspark-plan` |
| `/devspark-create-pr` | Draft or update a pull request from the verified code, knowledge, tests, and Git delta. |
| `/devspark-critic` | On demand for one specific material concern — challenge whether the work is wrong about the real system it will run in, such as unimplementable conditions, absent operational controls, and unexamined assumptions about code, dependencies, and failure. Never a default gate. |
| `/devspark-discover-constitution` | Analyze existing codebase to discover implicit patterns and conventions, then guide user through crafting a constitution via interactive questioning. |
| `/devspark-discover-knowledge` | Evidence-based `.knowledge` maintenance discovery — proposes gaps, weak mappings, relationship/alias candidates, contradictions, and historical leakage for human review |
| `/devspark-evolve-constitution` | Analyze PR review findings and codebase patterns to propose constitution amendments with change tracking |
| `/devspark-explain` | Trace "how is X done?" against current code and .knowledge/, verifying sync/accuracy/completeness and updating or drafting knowledge as needed |
| `/devspark-implement` | Start or resume work, implement a useful increment, and verify the affected delta. |
| `/devspark-list-applications` | Display all registered applications in the multi-app repository with metadata, dependencies, and documentation roots. |
| `/devspark-merge-from-main` | Merge the latest remote main into the current branch with a script; the agent only resolves merge conflicts |
| `/devspark-migrate-knowledge-entities` | Move existing flat .knowledge/ docs (architecture, patterns, operations) into the opt-in entity-ontology layout under .knowledge/entities/<id>/, then rebuild the knowledge index (optional, human-confirmed). |
| `/devspark-migrate-registry` | Move the multi-app registry out of the legacy combined devspark.json into a new, dedicated devspark.registry.json (optional, human-confirmed). |
| `/devspark-next` | Detect where you are in the delivery lifecycle and run the single next DevSpark command after one confirmation. |
| `/devspark-personalize` | Create a personalized copy of any DevSpark command prompt for the current git user. |
| `/devspark-plan` | Optional — record design decisions when a material uncertainty justifies it. Advisory on a work branch and never a gate; for an existing specification bundle, produces its full planning package. |
| `/devspark-planning-review` | For an existing specification bundle, run Analyze, Critic when applicable, and Judge as one bounded planning decision before implementation. On a work branch, Judge only adjudicates a genuine conflict on demand. |
| `/devspark-pr-review` | Perform constitution-aware pull request review with actionable feedback for any PR in the repository |
| `/devspark-quickfix` | Optional lightweight WHAT/WHY/HOW record for a defect you have already diagnosed, with targeted constitution checks. /devspark-specify handles fixes too, without a record. |
| `/devspark-release` | Seal a release from the verified repository delta, sweep .devspark.work retention and archive-eligible work, and keep current knowledge accurate. |
| `/devspark-repo-story` | Analyze full repository commit history and produce a compelling narrative for both business and technical audiences |
| `/devspark-roadmap` | Optional roadmap planning. Discover the product Vision with the developer, ground current reality in repository evidence, explore paths across the gap, and keep right-sized Prospective Specs, delivery drift, and roadmap structure in view, without touching code, tests, or Knowledge. |
| `/devspark-site-audit` | Perform comprehensive codebase audit against project constitution/standards, producing structured compliance report |
| `/devspark-specify` | Understand new work and start the universal implementation path without choosing a workflow size. |
| `/devspark-tasks` | Coordinate dependency-ordered work when it is useful. Generates tasks.md for existing specification bundles; on work branches identifies deliverables and persists them only when continuity or coordination requires it. |
| `/devspark-taskstoissues` | Explain why temporary DevSpark tasks cannot be exported as durable issue-tracker records. |
| `/devspark-update-pr` | Update an existing pull request description with current branch delta, preserving linked work items and metadata |
| `/devspark-upgrade` | Check the installed DevSpark version, identify stale framework files, and guide a safe upgrade to the latest release |
| `/devspark-validate-registry` | Validate the multi-app registry schema, references, cycles, path existence, and app-local manifest consistency. |
| `/devspark-verify` | Produce empirical proof-of-change evidence (not document review) for the declared verification proof mode(s), classify what it surfaced, and decide whether the work is finished. |
| `/devspark-workitem-create` | Draft one Azure DevOps work item from a DevSpark spec or the current conversation and create it after confirmation. |
| `/devspark-workitem-review` | Review an Azure DevOps work item against the five-dimension standard and offer individually approvable improvements. |
