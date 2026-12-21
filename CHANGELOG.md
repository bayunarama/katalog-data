# Changelog

Semua perubahan penting pada project ini didokumentasikan di file ini.

Format mengikuti [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
dan project ini mengikuti [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.1] - 2026-05-07

### Changed

- `cmd_new`: folder platform-specific di `.claude/skills/` dan `.claude/rules/` (`web/`, `backend/`, `mobile/`) tidak lagi di-copy saat membuat project baru. Folder tersebut kini diinstall secara selektif oleh `cmd_init` sesuai template yang dipilih — project web-only tidak akan memiliki folder `backend/` dan `mobile/`.

## [0.1.0] - 2026-05-06

### Added

- `ai.sh` CLI dengan commands: `start`, `new`, `list`, `init`, `init-skills`, `init-rules`, `setup`, `run`, `clean`
- Interactive menu wizard
- Multi-stack support: `web-reactjs`, `web-nextjs`, `be-python`, `be-rust`, `mobile-flutter`
- Flag `--template`, `--out`, `--no-install` untuk command `init` (non-interactive / CI)
- Flag `--path` untuk command `new` (custom destination directory)
- Auto-detect dependencies: npm, pip+venv, cargo, flutter pub
- GitLab token injection otomatis via `.env` (`GITLAB_HOST`, `GITLAB_TOKEN`)
- Download remote template dengan auth token (format `oauth2:<token>@host`)
- Auto-cleanup `.bootstrap` setelah `new`: hapus `.git`, `.ai/`, dan backend docs
- Rename `CLAUDE.md` → `AGENTS.md` + update placeholder path saat `new`
- Install platform-level dan template-level skills/rules ke `.claude/` saat `init`
- `.env.example` template konfigurasi
- `ai.readme.md` dokumentasi lengkap dengan contoh flow dan struktur workspace
- Kompatibel: Linux, macOS, Windows (Git Bash / WSL)
