# Vibe Coding Manager — `ai.sh`

Script CLI untuk membuat dan mengelola project baru berbasis `.bootstrap` sebagai template.

---

## Prasyarat

| Tool | Kebutuhan |
|------|-----------|
| `bash` | wajib |
| `git` | wajib untuk `start`, `new`, dan download remote template |
| `npm` | untuk project web (ReactJS / NextJS) |
| `python3` | untuk project backend Python |
| `cargo` | untuk project backend Rust |
| `flutter` | untuk project mobile Flutter |

---

## Setup

```bash
# 1. Beri izin eksekusi
chmod +x ai.sh

# 2. Isi .env
```

Isi `.env`:

```env
# GitLab self-hosted
GITLAB_HOST=git.blackeye.id
GITLAB_TOKEN=glpat-xxxxxxxxxxxx       # scope: read_repository

# .bootstrap repository
VIBE_BASE_REPO=https://git.blackeye.id/fullstack/vibe-code/fs-vibe-base.git
VIBE_BASE_TAG=research-candidate-v.0.6.beta-internal
```

```bash
# 3. Clone .bootstrap (sekali saja)
./ai.sh start
```

---

## Struktur Workspace

```
/home/yin/Ebdesk/vibe-code/
├── ai.sh                  ← script ini
├── ai.readme.md           ← dokumentasi ini
├── .env                   ← token & config (jangan di-commit)
├── .bootstrap/          ← template induk, di-clone via ./ai.sh start (jangan diubah manual)
│   ├── .ai/
│   │   ├── ai.sh          ← scaffold-only CLI (untuk end user tanpa Python)
│   │   ├── boilerplates/  ← template app (web-reactjs, be-python, dst)
│   │   ├── brains/        ← skills & rules per template
│   │   ├── design-systems/← template design tokens (sumber untuk `python .ai switch theme`)
│   │   └── templates.json ← registry remote templates
│   ├── .claude/           ← shared agent config (agents/, commands/, skills/, rules/)
│   ├── design/            ← project design tokens (di-copy ke project baru)
│   └── CLAUDE.md          ← di-rename jadi AGENTS.md saat ./ai.sh new
│
├── my-saas/               ← project hasil ./ai.sh new
│   ├── .claude/                        ← setingkat dengan apps/ (dibaca otomatis Claude Code)
│   │   ├── agents/                     ← agent definitions (semua platform, di-copy saat new)
│   │   ├── commands/                   ← slash commands
│   │   ├── skills/
│   │   │   ├── orchestra.md            ← entry point shared skills
│   │   │   ├── database/, docker/, … ← generic skills (di-copy saat new)
│   │   │   ├── web/                    ← diinstall saat init web-* (tidak ada sebelum init)
│   │   │   │   ├── orchestra.md
│   │   │   │   └── reactjs/            ← dari brains/reactjs/skills + .claude/skills/web
│   │   │   └── backend/                ← diinstall saat init be-* (tidak ada sebelum init)
│   │   │       ├── orchestra.md
│   │   │       └── python/             ← dari brains/python/skills + .claude/skills/backend
│   │   └── rules/
│   │       ├── project-scope.md        ← generic rules (di-copy saat new)
│   │       ├── infra/                  ← generic infra rules (di-copy saat new)
│   │       ├── web/                    ← diinstall saat init web-* (tidak ada sebelum init)
│   │       │   └── orchestra.md
│   │       └── backend/                ← diinstall saat init be-* (tidak ada sebelum init)
│   │           ├── orchestra.md
│   │           └── python/             ← dari brains/python/rules
│   ├── apps/
│   │   ├── fe/             ← hasil init --template web-reactjs --out fe
│   │   └── be/             ← hasil init --template be-python --out be
│   ├── data/
│   ├── design/             ← di-copy dari .bootstrap/design/
│   ├── docs/
│   ├── plan/
│   ├── AGENTS.md           ← project guide (di-rename dari CLAUDE.md)
│   └── .gitignore
│
└── project-lain/
```

---

## Commands

```bash
./ai.sh                          # interactive menu
./ai.sh help                     # tampilkan bantuan
```

### `start` — Clone .bootstrap (pertama kali)

Clone `.bootstrap` dari remote menggunakan `VIBE_BASE_REPO` dan `VIBE_BASE_TAG` di `.env`.
Jika sudah ada, akan tanya konfirmasi update.

```bash
./ai.sh start
```

### `new` — Buat project baru

Copy `.bootstrap` ke folder project baru. Otomatis:
- Hapus `.ai/`, `.git` dari template
- Buat `.claude/` di root project dari `.claude/` template (setingkat dengan `apps/`) — **hanya konten generic** (agents, commands, hooks, skills/database, skills/docker, dll). Folder platform-specific (`skills/web`, `skills/backend`, `skills/mobile`, `rules/web`, `rules/backend`, `rules/mobile`) **tidak di-copy** di tahap ini; akan diinstall oleh `init` sesuai template yang dipilih.
- Rename `CLAUDE.md` → `AGENTS.md` dan update placeholder path di dalamnya
- Bersihkan `apps/` dari scaffold lama
- Hapus backend-specific docs (`docs/api/`, `docs/api-spec.md`, `docs/database-schema.md`) — hanya ditambahkan saat `init` backend template

```bash
./ai.sh new <project-name> [--path <custom-dir>]
```

```bash
./ai.sh new my-saas                           # di dalam workspace
./ai.sh new my-saas --path ~/projects/my-saas # path custom
```

### `list` — Tampilkan template tersedia

```bash
./ai.sh list
```

### `init` — Scaffold app ke dalam project

Copy boilerplate ke `apps/{out}/` dan inject skills + rules ke `.claude/skills/{platform}/{subfolder}/`.
Khusus template backend (`be-*`): otomatis menambahkan `docs/api/`, `docs/api-spec.md`, dan `docs/database-schema.md` ke project.

Aturan penamaan subfolder:

| Template | Platform | Subfolder |
|----------|----------|-----------|
| `web-reactjs` | `web` | `reactjs` |
| `web-nextjs` | `web` | `nextjs` |
| `be-python` | `backend` | `python` |
| `be-rust` | `backend` | `rust` |
| `mobile-flutter` | `mobile` | `flutter` |

```bash
# Interactive
./ai.sh init <project>

# Non-interactive (untuk CI/script)
./ai.sh init <project> --template <template-name> [--out <folder>] [--no-install]
```

```bash
./ai.sh init my-saas --template web-reactjs
./ai.sh init my-saas --template web-reactjs --out fe
./ai.sh init my-saas --template be-python --out be
./ai.sh init my-saas --template mobile-flutter --no-install
```

| Flag | Default | Keterangan |
|------|---------|------------|
| `--template` | (pilih interaktif) | nama template dari `boilerplates/` |
| `--out` | sesuai platform (`web`, `be-svc`, `mobile`) | nama folder di `apps/` |
| `--no-install` | false | skip npm/pip/cargo install |

### `init-skills` — Update skills ke project

Update skills dari `.bootstrap` ke project yang sudah ada tanpa menyentuh boilerplate atau dependencies. Menjalankan dua step secara berurutan:

1. **Platform-level skills** dari `.bootstrap/.claude/skills/{platform}/` → `.claude/skills/{platform}/`
2. **Template skills** dari `.bootstrap/.ai/brains/{template}/skills/` → `.claude/skills/{platform}/{template}/`

File yang sudah ada akan di-replace (`⚠ Replaced`). File baru akan ditambahkan (`✓ Installed`). File di project yang tidak ada di `.bootstrap` **tidak disentuh**.

Jika platform tidak dapat dideteksi otomatis, akan muncul pilihan manual: `web`, `backend`, atau `mobile`.

```bash
./ai.sh init-skills [project]
```

```bash
./ai.sh init-skills my-saas   # pilih template interaktif
```

### `init-rules` — Update rules ke project

Sama seperti `init-skills` namun untuk rules. Menjalankan dua step:

1. **Platform-level rules** dari `.bootstrap/.claude/rules/{platform}/` → `.claude/rules/{platform}/`
2. **Template rules** dari `.bootstrap/.ai/brains/{template}/rules/` → `.claude/rules/{platform}/{template}/`

Perilaku replace dan fallback platform sama dengan `init-skills`.

```bash
./ai.sh init-rules [project]
```

```bash
./ai.sh init-rules my-saas   # pilih template interaktif
```

### `setup` — Install dependencies

```bash
./ai.sh setup <project> <app>
```

```bash
./ai.sh setup my-saas fe      # npm install --force
./ai.sh setup my-saas be      # python venv + pip install
```

### `clean` — Hapus .bootstrap

Hapus folder `.bootstrap` dari workspace. Berguna untuk memaksa download ulang template terbaru.

```bash
./ai.sh clean
```

Setelah clean, jalankan `./ai.sh start` untuk mengunduh ulang.

### `run` — Jalankan dev server

```bash
./ai.sh run <project> <app>
```

```bash
./ai.sh run my-saas fe        # npm run dev
./ai.sh run my-saas be        # python api.py --port 8020
```

---

## Template yang Tersedia

| Template | Platform | Output default |
|----------|----------|----------------|
| `web-reactjs` | web | `apps/web/` |
| `web-nextjs` | web | `apps/web/` |
| `be-python` | backend | `apps/be-svc/` |
| `be-rust` | backend | `apps/be-svc/` |
| `mobile-flutter` | mobile | `apps/mobile/` |

> Output default bisa di-override dengan `--out <folder>`, contoh: `--out fe` atau `--out be`.

---

## Auth GitLab (Self-Hosted)

Token disimpan di `.env` dan otomatis diload saat `ai.sh` dijalankan.
Token hanya diinject ke URL yang mengandung `GITLAB_HOST` — host lain tidak terpengaruh.
Scope token yang dibutuhkan: **`read_repository`**.

---

## File yang Tidak Boleh Di-commit

```
.env
.env.*
```

Pastikan ada di `.gitignore` root workspace:

```
.env
.env.*
!.env.example
```

---

## Contoh Flow Lengkap

```bash
# 1. Clone .bootstrap (sekali saja)
./ai.sh start

# 2. Buat project + scaffold sekaligus (gagal di satu step = berhenti)
./ai.sh new my-saas \
    && ./ai.sh init my-saas --template web-reactjs --out fe --no-install \
    && ./ai.sh init my-saas --template be-python --out be --no-install

# 3. Install dependencies
./ai.sh setup my-saas fe
./ai.sh setup my-saas be

# 4. Jalankan
./ai.sh run my-saas fe
./ai.sh run my-saas be
```

### One-liner (scaffold saja, tanpa install)

```bash
./ai.sh new my-saas \
    && ./ai.sh init my-saas --template web-reactjs --out fe --no-install \
    && ./ai.sh init my-saas --template be-python --out be --no-install
```

### Update skills/rules setelah `.bootstrap` diperbarui

Jika `.bootstrap` sudah di-pull ulang dengan `./ai.sh start`, update skills dan rules ke project tanpa re-scaffold:

```bash
./ai.sh init-skills my-saas   # update platform + template skills
./ai.sh init-rules  my-saas   # update platform + template rules
```
