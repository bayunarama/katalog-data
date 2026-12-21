# Vibe Coding Manager — `ai.sh`

CLI bash untuk membuat dan mengelola project baru berbasis `.bootstrap` sebagai template.

## Prasyarat

| Tool | Kebutuhan |
|------|-----------|
| `bash` | wajib |
| `git` | wajib untuk `start`, `new`, dan download remote template |
| `npm` | project web (ReactJS / NextJS) |
| `python3` | project backend Python |
| `cargo` | project backend Rust |
| `flutter` | project mobile Flutter |

## Quick Start

```bash
# 1. Beri izin eksekusi
chmod +x ai.sh

# 2. Salin dan isi .env
cp .env.example .env
# edit: GITLAB_HOST, GITLAB_TOKEN, VIBE_BASE_REPO, VIBE_BASE_TAG

# 3. Clone .bootstrap (sekali saja)
./ai.sh start
```

## Commands

| Command | Keterangan |
|---------|------------|
| `./ai.sh` | Interactive menu |
| `./ai.sh start` | Clone `.bootstrap` dari remote |
| `./ai.sh new <project>` | Buat project baru (`.claude/` tanpa platform folder) |
| `./ai.sh list` | Tampilkan template tersedia |
| `./ai.sh init <project>` | Scaffold app + install skills/rules sesuai platform |
| `./ai.sh init-skills <project>` | Install/update skills ke `.claude/` |
| `./ai.sh init-rules <project>` | Install/update rules ke `.claude/` |
| `./ai.sh setup <project> <app>` | Install dependencies |
| `./ai.sh run <project> <app>` | Jalankan dev server |
| `./ai.sh clean` | Hapus `.bootstrap` |

## Template yang Tersedia

| Template | Platform | Output default |
|----------|----------|----------------|
| `web-reactjs` | web | `apps/web/` |
| `web-nextjs` | web | `apps/web/` |
| `be-python` | backend | `apps/be-svc/` |
| `be-rust` | backend | `apps/be-svc/` |
| `mobile-flutter` | mobile | `apps/mobile/` |

> Output default bisa di-override dengan `--out <folder>`.

## Contoh Flow Lengkap

```bash
# Clone .bootstrap
./ai.sh start

# Buat project + scaffold
./ai.sh new my-saas \
    && ./ai.sh init my-saas --template web-reactjs --out fe --no-install \
    && ./ai.sh init my-saas --template be-python --out be --no-install

# Install dependencies
./ai.sh setup my-saas fe
./ai.sh setup my-saas be

# Jalankan
./ai.sh run my-saas fe
./ai.sh run my-saas be
```

## Preview Mockup HTML

Untuk melihat mockup HTML secara lokal:

```bash
npx serve mockup/web-html
```

Buka `http://localhost:3000` di browser.

## Auth GitLab

Token disimpan di `.env` dan diinject otomatis ke URL yang mengandung `GITLAB_HOST`.
Scope yang dibutuhkan: **`read_repository`**.

## Keamanan

Jangan commit `.env` ke repository — berisi token sensitif.

```
# .gitignore
.env
.env.*
!.env.example
```

## Kompatibilitas

Linux · macOS · Windows (Git Bash / WSL)
