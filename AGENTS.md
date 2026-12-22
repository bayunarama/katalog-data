# Project Guide

> **CRITICAL FIRST STEP:** List all subdirectories under `apps/`, find every `AI_GUIDE.md` inside them (`apps/**/AI_GUIDE.md`), then read the one(s) relevant to the current task. Stacks (web, backend, agents, mcp, mobile) are discovered dynamically — do NOT assume fixed folder names. Classify task size and route from there. Tasks for a specific stack are handled by their respective domain agent in [`agents/`](agents/).

## Skill Index

Read the index, pick **only** the skill relevant to the current task. Never load all skills blindly. All skills live under [`.claude/skills/`](.claude/skills/).

| Task | Skill to load |
|------|---------------|
| Buat desain HTML, build UI, buatkan UI, buat halaman, slice UI, design screen, design html web, design html mobile — **hanya jika tidak ada kata "react", "reactjs", atau target path `apps/`**; jika ada kata "html" eksplisit tetap gunakan skill ini meski ada kata "react" | [`html-ui-styling`](.claude/skills/html-ui-styling/SKILL.md) |
| Setup CSS assets, set design system, setup design system, init design system, init mockup folder | [`design-system-setup`](.claude/skills/design-system-setup/SKILL.md) |
| Design tokens, generate CSS from palette, new theme folder, **buatkan design system**, bikin design system, buat design system untuk [project/brand/URL], create design system, build design system, design system untuk [project], buat token design, buat visual identity | [`.claude/skill/design-system-builder`](.claude/skill/design-system-builder/SKILL.md) |
| Setup existing design system config (no generation) | [`design-system`](.claude/skills/design-system/SKILL.md) |
| Figma, shadcn, apply tokens to app code (post-scaffold) | [`uiux`](.claude/skills/uiux/SKILL.md) |
| Brief, dokumentasi sistem, Workforce Manifest | [`brief-builder`](.claude/skills/brief-builder/SKILL.md) |
| App spec, page inventory | [`spec-builder`](.claude/skills/spec-builder/SKILL.md) |
| Sprint planning, task breakdown per stack | [`sprint-builder`](.claude/skills/sprint-builder/SKILL.md) |
| Any coding task (bug, feature, refactor) | [`orchestra`](.claude/skills/orchestra/SKILL.md) first → domain reference |
| Authoring or refining a skill | [`skill-creator`](.claude/skills/skill-creator/SKILL.md) |

## Context Loading

**Auto-load:** ONLY load `rules/*.md` (root level). Do NOT auto-load nested rules (`rules/**/*.md`) unless specified.

| Task                   | Load                                   |
| ---------------------- | -------------------------------------- |
| Micro (typo, 1-line)   | nothing                                |
| Small (single file)    | relevant skill only                    |
| Medium (feature)       | agents → rules → skills for that stack |
| Large (cross-platform) | full orchestra, parallelize agents     |

## Global Workflow (skill-driven)

This project is built on top of Argus — an agent-driven app builder. The end-to-end workflow runs through the skills in [`.claude/skills/`](.claude/skills/), each invokable via a matching slash command under [`.claude/commands/`](.claude/commands/):

**Project lifecycle phases** (linear, run once per project):

| Phase | Slash command | Skill | Output |
|---|---|---|---|
| **1. Brief** | `/brief-builder` | [`brief-builder`](.claude/skills/brief-builder/SKILL.md) | `brief/00_OVERVIEW.md` (with Workforce Manifest), `brief/NN_FEATURE.md`, optional `brief/AA_AGENT_<role>.md` |
| **2. App spec** | `/spec-builder` | [`spec-builder`](.claude/skills/spec-builder/SKILL.md) | `sprint/00-app-spec.md` (single file — page inventory + widget per page + navigation map) |
| **3. Design tokens** | `/design-system` | [`design-system`](.claude/skills/design-system/SKILL.md) | `design/{platform}/{theme}/` — `DESIGN.md`, `variable.css`, `tailwind.css`, `design-token.json` |
| **4. HTML mockups** | `/html-ui-styling` | [`html-ui-styling`](.claude/skills/html-ui-styling/SKILL.md) | HTML pages under `mockup/{web,mobile}-html/` (uses [`design-system-setup`](.claude/skills/design-system-setup/SKILL.md) when CSS assets are missing) |
| **5. Supabase setup** *(MVP only)* | `/supabase-init` | [`supabase-init`](.claude/skills/supabase-init/SKILL.md) | `<sandbox>/.supabase/credentials.env` (one-shot per sandbox) |
| **6. Project scaffold** | `/bootstrap-project` | [`bootstrap-project`](.claude/skills/bootstrap-project/SKILL.md) | `apps/{web,backend,mobile,agent}/` via bundled `init_boilerplate.sh` |
| **7. Sprint plan** | `/sprint-builder` | [`sprint-builder`](.claude/skills/sprint-builder/SKILL.md) | `sprint/01-sprint-planning.md`, `sprint/{backlog,active,archive}/<sprint>/<stack>/<NN-task>.md` |
| **8. Agent build** | `/agent-builder` | [`agent-builder`](.claude/skills/agent-builder/SKILL.md) | `apps/agents/<role>/` registered with MCPHub + `/agent-mgmt/agents` |
| **9. MCP build** | `/mcp-builder` | [`mcp-builder`](.claude/skills/mcp-builder/SKILL.md) | `apps/mcp/<server>/` registered with MCPHub group |

**Development cycle** (per-task, invoked repeatedly during sprint execution):

| Trigger | Skill | Role |
|---|---|---|
| Any coding task starts (bug fix, feature, refactor) | [`orchestra`](.claude/skills/orchestra/SKILL.md) | Master task router. Classifies task size (Micro / Small / Medium / Large) and routes to the correct domain reference (`web`, `backend`, `mobile`, `agent`, `review`). Loaded BEFORE any other domain rules/skills. |
| Apply design system into scaffolded app | `/switch-design-system` | — | Copies active tokens from `design/` into `apps/<web>/` (see `.claude/commands/switch-design-system.md`) |
| Figma / token resolution for app UI (post-scaffold) | — | [`uiux`](.claude/skills/uiux/SKILL.md) | Not a pipeline phase — load when implementing or updating UI inside `apps/` |

Skill authoring (orthogonal to both pipeline and dev cycle): trigger [`skill-creator`](.claude/skills/skill-creator/SKILL.md) directly when adding or refining a skill — no slash command, this is a meta workflow.

Sprint status: `backlog/` → `active/` → `archive/` (moved by sprint-builder).

## Decision Tree

| Situation | Action |
|---|---|
| Starting a new project | `/brief-builder` → `/spec-builder` → `/design-system` → `/html-ui-styling` → (`/supabase-init` if MVP) → `/bootstrap-project` → `/switch-design-system` → `/sprint-builder` |
| HTML mockup only (no app code yet) | `/html-ui-styling` (+ `/design-system-setup` if `mockup/*/css/` missing) |
| New feature in existing project | Check `sprint/active/` → if missing, promote from `sprint/backlog/` (`/sprint-builder`) |
| Starting any coding task | Load [`orchestra`](.claude/skills/orchestra/SKILL.md) first → classify task size → route to domain reference |
| Need an agent | `/agent-builder` (pre-condition: brief Workforce Manifest exists + be-python scaffolded) |
| Need a bespoke MCP tool | `/mcp-builder` |
| New file in an installed stack | Read `rules/{stack}/orchestra.md` → determine path |

## Mindset

- **Agent-driven by default.** AI agents are the backbone at runtime — there is no human ops team. Apps must auto-recover, retry, escalate, and observe themselves via be-python's `agent_mgmt` plane.
- **BE = service layer for the workforce of agents.** be-python ships with mandatory `/agent-mgmt/*` router (registry, runs, schedules, webhooks, DLQ, scheduler tick loop). Routes are JWT-admin protected with `X-Internal-Token` bypass for system callers.
- **One role per agent project.** Each `apps/agents/<role>/` is a single Agno agent + FastMCP wrapper, registered to the project's MCPHub group; agents talk to each other via the hub, never via direct Python imports.

## Widget Reuse (WAJIB)

Sebelum membuat widget/section/halaman baru di `mockup/web-html/`, **cari widget yang sama di halaman lain lalu copy markup + CSS-nya**. Jangan mendesain ulang widget yang sudah ada.

- Aturan lengkap + katalog widget (sumber class & halaman): [`rules/widget-reuse.md`](rules/widget-reuse.md)
- Komponen lintas halaman: `<filter-context>` ([`components/filter-context.js`](mockup/web-html/components/filter-context.js)) dan `<stat-card>` ([`components/stat-card.js`](mockup/web-html/components/stat-card.js))
- Semua warna wajib dari token design system; class referensi tidak boleh di-rename.

## HTML UI Output (WAJIB)

Setiap hasil pembuatan HTML UI baru disimpan di folder `mockup/<nama-ui>/` di root project (contoh: `mockup/mailpulse/`), bukan di dalam `design/`. File design system (token, `DESIGN.md`, `brand-guideline.html`) tetap di `design/{platform}/{theme}/`.

## Tombol Download HTML (WAJIB)

Setiap halaman HTML UI baru **harus** menyertakan tombol download mengambang di kanan bawah (`.download-fab#download-html`) yang mengunduh HTML standalone (CSS, JS, font, ikon, gambar inline). Aturan lengkap + sumber salin: [`rules/download-button.md`](rules/download-button.md).

## Forbidden Rules

- **Never read or explore any files inside `mockup/`** unless the user explicitly asks. HTML previews in `mockup/` are output artifacts — treat them as opaque.
- **Never read `tailwind.css`, `variable.css`, or `variable_dark.css`** under `design/`. The canonical design reference is **`DESIGN.md`** in the active theme folder (`design/{platform}/{theme}/DESIGN.md`) — read [`design/design-system.md`](design/design-system.md) first to resolve platform + theme.