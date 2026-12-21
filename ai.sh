#!/opt/homebrew/bin/bash
# ═══════════════════════════════════════════════════════════════════════════════
# ai.sh -- Vibe Coding Manager
#
# Dijalankan dari root workspace (/home/yin/Ebdesk/vibe-code/).
# Membuat project baru dengan meng-copy .bootstrap sebagai template.
#
# Usage:
#   ./ai.sh                        → Interactive menu
#   ./ai.sh new <project-name>     → Buat project baru dari .bootstrap
#   ./ai.sh list                   → Tampilkan template yang tersedia
#   ./ai.sh init <project-name>    → Scaffold app di dalam project yang sudah ada
#   ./ai.sh init-skills <project>  → Install skills ke project
#   ./ai.sh init-rules  <project>  → Install rules ke project
#   ./ai.sh setup <project> <app>  → Install dependencies untuk sebuah app
#   ./ai.sh run   <project> <app>  → Start dev server
#
# Compatible: Linux, macOS, Windows (Git Bash / WSL)
# ═══════════════════════════════════════════════════════════════════════════════
set -euo pipefail

# ── Platform detection ─────────────────────────────────────────────────────────
if (( BASH_VERSINFO[0] < 4 )); then
    echo "Error: Bash 4+ diperlukan. macOS: brew install bash" >&2
    exit 1
fi
if [[ "$(uname)" == "Darwin" ]]; then
    SED_I=(sed -i '')
else
    SED_I=(sed -i)
fi

# ── Load .env ─────────────────────────────────────────────────────────────────
SELF_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
if [[ -f "$SELF_DIR/.env" ]]; then
    set -o allexport
    # shellcheck disable=SC1091
    source "$SELF_DIR/.env"
    set +o allexport
fi

# ── Colors ──────────────────────────────────────────────────────────────────────
if [[ -t 1 ]] && command -v tput &>/dev/null && [[ $(tput colors 2>/dev/null || echo 0) -ge 8 ]]; then
    BOLD=$(tput bold); DIM=$(tput dim)
    RED=$(tput setaf 1); GREEN=$(tput setaf 2); YELLOW=$(tput setaf 3)
    BLUE=$(tput setaf 4); CYAN=$(tput setaf 6); RESET=$(tput sgr0)
else
    BOLD="" DIM="" RED="" GREEN="" YELLOW="" BLUE="" CYAN="" RESET=""
fi

# ── Paths ──────────────────────────────────────────────────────────────────────
WORKSPACE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"  # /home/yin/Ebdesk/vibe-code
TEMPLATE_BASE="$WORKSPACE/.bootstrap"                    # sumber template
AI_DIR="$TEMPLATE_BASE/.ai"
BOILERPLATES_DIR="$AI_DIR/boilerplates"
BRAINS_DIR="$AI_DIR/brains"
TEMPLATES_JSON="$AI_DIR/templates.json"

# ── Template Metadata ─────────────────────────────────────────────────────────
declare -A TEMPLATE_META
TEMPLATE_META["web-reactjs"]="reactjs:web"
TEMPLATE_META["web-nextjs"]="nextjs:web"
TEMPLATE_META["be-python"]="python:backend"
TEMPLATE_META["be-rust"]="rust:backend"
TEMPLATE_META["mobile-flutter"]="flutter:mobile"

declare -A PLATFORM_DEFAULTS
PLATFORM_DEFAULTS["web"]="web"
PLATFORM_DEFAULTS["backend"]="be-svc"
PLATFORM_DEFAULTS["mobile"]="mobile"

# ── Helpers ────────────────────────────────────────────────────────────────────
print_header() {
    local subtitle="${1:-}"
    echo ""
    echo "${CYAN}${BOLD}  ╔══════════════════════════════════════════╗${RESET}"
    echo "${CYAN}${BOLD}  ║       🌊  Vibe Coding Manager           ║${RESET}"
    if [[ -n "$subtitle" ]]; then
        printf "${CYAN}${BOLD}  ║  %-36s ║${RESET}\n" "$subtitle"
    fi
    echo "${CYAN}${BOLD}  ╚══════════════════════════════════════════╝${RESET}"
    echo ""
}

print_ok()   { echo "  ${GREEN}✓${RESET}  $*"; }
print_warn() { echo "  ${YELLOW}⚠${RESET}  $*"; }
print_err()  { echo "  ${RED}✗${RESET}  $*"; }
print_info() { echo "  ${DIM}$*${RESET}"; }

pause() {
    echo ""
    printf "  ${DIM}Tekan Enter untuk melanjutkan...${RESET}"
    read -r
}

confirm() {
    local msg="${1:-Lanjutkan?}" default="${2:-n}" prompt
    [[ "$default" == "y" ]] && prompt="$msg [Y/n]: " || prompt="$msg [y/N]: "
    printf "  %s" "$prompt"
    local ans; read -r ans
    ans="${ans:-$default}"
    [[ "$ans" =~ ^[Yy]$ ]]
}

SELECTED=""
select_choice() {
    local title="$1"; shift
    local items=("$@") total=${#items[@]}
    while true; do
        echo ""
        echo "  ${BOLD}${title}${RESET}"
        for i in "${!items[@]}"; do
            echo "    ${BLUE}$((i+1))${RESET}) ${items[$i]}"
        done
        echo ""
        printf "  ${BOLD}›${RESET} "
        local _choice; read -r _choice
        [[ -z "$_choice" ]] && continue
        if [[ "$_choice" =~ ^[0-9]+$ ]] && ((_choice >= 1 && _choice <= total)); then
            SELECTED="${items[$((_choice-1))]}"; return
        fi
        for item in "${items[@]}"; do
            [[ "$_choice" == "$item" ]] && { SELECTED="$item"; return; }
        done
        print_err "Pilihan tidak valid. Coba lagi."
    done
}

require_cmd() {
    command -v "$1" &>/dev/null || { print_err "'$1' tidak terinstal."; exit 1; }
}

# ── Validasi template_base ─────────────────────────────────────────────────────
check_template_base() {
    if [[ ! -d "$TEMPLATE_BASE" ]]; then
        print_err ".bootstrap tidak ditemukan di: $TEMPLATE_BASE"
        print_info "Clone dulu: git clone <repo> $TEMPLATE_BASE"
        exit 1
    fi
}

# ── Parse template metadata ────────────────────────────────────────────────────
get_meta() {
    local template="$1"
    local entry="${TEMPLATE_META[$template]:-}"
    if [[ -z "$entry" ]]; then
        [[ "$template" == web-* || "$template" == fe-* ]] && entry="${template#*-}:web"
        [[ "$template" == be-* ]]     && entry="${template#*-}:backend"
        [[ "$template" == mobile-* ]] && entry="${template#*-}:mobile"
    fi
    echo "$entry"
}

get_template_platform() {
    case "$1" in
        reactjs|nextjs) echo "web" ;;
        python|rust)    echo "backend" ;;
        flutter)        echo "mobile" ;;
        *)              echo "" ;;
    esac
}

# Tentukan nama subfolder di .claude/skills/{platform}/
# web-reactjs → reactjs, fe-vue → vue, be-python → python, mobile-flutter → flutter
get_subfolder_name() {
    local template="$1" platform="$2"
    case "$platform" in
        web)
            local s="${template#web-}"
            [[ "$s" == "$template" ]] && s="${template#fe-}"
            echo "$s" ;;
        mobile)  echo "${template#mobile-}" ;;
        backend) echo "${template#be-}" ;;
        *)       echo "$template" ;;
    esac
}

# ── Install claude content (skills/rules) ke project ──────────────────────────
install_claude_content() {
    local src="$1" dest="$2"
    [[ -d "$src" ]] || return
    mkdir -p "$dest"
    for item in "$src"/*; do
        [[ -e "$item" ]] || continue
        local name; name="$(basename "$item")"
        local item_dest="$dest/$name"
        local replaced=false
        [[ -e "$item_dest" ]] && replaced=true
        if [[ -d "$item" ]]; then
            [[ -d "$item_dest" ]] && rm -rf "$item_dest"
            cp -r "$item" "$item_dest"
        else
            cp -f "$item" "$item_dest"
        fi
        local rel="${item_dest#$WORKSPACE/}"
        $replaced && print_warn "Replaced: $name  →  $rel" || print_ok "Installed: $name  →  $rel"
    done
}

# ── Download remote template ────────────────────────────────────────────────────
download_remote_template() {
    local url="$1" dest="$2"
    require_cmd git  # git wajib untuk download remote template

    # Inject auth token ke URL jika host cocok dengan GITLAB_HOST
    local token="${GITLAB_TOKEN:-${GIT_TOKEN:-}}"
    local gitlab_host="${GITLAB_HOST:-}"
    if [[ -n "$token" && -n "$gitlab_host" && "$url" == *"$gitlab_host"* ]]; then
        # https://host/... → https://oauth2:<token>@host/...
        url="${url/https:\/\/$gitlab_host/https://oauth2:${token}@${gitlab_host}}"
    fi

    if [[ "$url" =~ ^([^#]*/-/tree/([^/]+)/(.+))$ ]]; then
        local repo_url="${BASH_REMATCH[1]%/-/tree/*}"
        local ref="${BASH_REMATCH[2]}" subpath="${BASH_REMATCH[3]}"
        [[ "$repo_url" != *.git ]] && repo_url="$repo_url.git"
        local is_branch=true
        [[ "$ref" =~ ^[0-9a-f]{40}$ ]] && is_branch=false
        print_info "Mengunduh '$subpath' dari repo (ref: $ref) ..."
        local tmpdir; tmpdir="$(mktemp -d)"
        trap "rm -rf '$tmpdir'" RETURN
        if $is_branch; then
            git clone --depth 1 --branch "$ref" "$repo_url" "$tmpdir/repo" 2>&1 | sed 's/^/    /'
        else
            git clone --filter=blob:none --no-checkout "$repo_url" "$tmpdir/repo" 2>&1 | sed 's/^/    /'
            (cd "$tmpdir/repo" && git checkout "$ref" -- "$subpath" 2>&1 | sed 's/^/    /')
        fi
        local src_folder="$tmpdir/repo/$subpath"
        [[ -d "$src_folder" ]] || { print_err "Subfolder '$subpath' tidak ditemukan."; return 1; }
        cp -r "$src_folder" "$dest"
        return
    fi
    print_info "Mengunduh dari repo ..."
    git clone --depth 1 "$url" "$dest" 2>&1 | sed 's/^/    /'
    rm -rf "$dest/.git"
}

# ── Detect & setup dependencies ────────────────────────────────────────────────
detect_and_setup() {
    local app_dir="$1"
    if [[ -f "$app_dir/Cargo.toml" ]]; then
        command -v cargo &>/dev/null && (cd "$app_dir" && cargo fetch 2>&1 | sed 's/^/    /') && print_ok "Cargo dependencies fetched." || print_warn "cargo tidak ditemukan."
    elif [[ -f "$app_dir/pubspec.yaml" ]]; then
        command -v flutter &>/dev/null && (cd "$app_dir" && flutter pub get 2>&1 | sed 's/^/    /') && print_ok "Flutter dependencies installed." || print_warn "flutter tidak ditemukan."
    elif [[ -f "$app_dir/requirements.txt" || -f "$app_dir/main.py" ]]; then
        if command -v python3 &>/dev/null; then
            (cd "$app_dir" && python3 -m venv .venv 2>&1 | sed 's/^/    /')
            local pip="$app_dir/.venv/bin/pip"
            [[ -f "$pip" ]] && "$pip" install -U pip wheel 2>&1 | sed 's/^/    /'
            [[ -f "$app_dir/requirements.txt" && -f "$pip" ]] && "$pip" install -r "$app_dir/requirements.txt" 2>&1 | sed 's/^/    /'
            print_ok "Python environment ready."
        else
            print_warn "python3 tidak ditemukan."
        fi
    elif [[ -f "$app_dir/package.json" ]]; then
        command -v npm &>/dev/null && (cd "$app_dir" && npm install --force 2>&1 | sed 's/^/    /') && print_ok "Node dependencies installed." || print_warn "npm tidak ditemukan."
    else
        print_warn "Stack tidak terdeteksi. Skip dependency installation."
    fi
}

# ── Parse templates.json (tanpa jq) ────────────────────────────────────────────
_parse_templates_json() {
    local json_file="$1" current_cat="" current_name="" current_desc="" brace_depth=0
    while IFS= read -r line; do
        line="${line#"${line%%[![:space:]]*}"}"
        [[ -z "$line" ]] && continue
        if [[ "$line" =~ \"([^\"]+)\"[[:space:]]*:[[:space:]]*\[ ]]; then
            current_cat="${BASH_REMATCH[1]}"
            local cat_label="${current_cat^}"
            echo ""; echo "    ${BOLD}[${cat_label}]${RESET}"
            brace_depth=0; current_name=""; current_desc=""; continue
        fi
        [[ "$brace_depth" -eq 0 && "$line" == "]" ]] && continue
        if [[ "$brace_depth" -eq 1 ]]; then
            [[ "$line" =~ \"name\"[[:space:]]*:[[:space:]]*\"([^\"]+)\" ]] && current_name="${BASH_REMATCH[1]}"
            [[ "$line" =~ \"description\"[[:space:]]*:[[:space:]]*\"([^\"]+)\" ]] && current_desc="${BASH_REMATCH[1]}"
        fi
        local opens closes
        opens=$(echo "$line" | tr -cd '{' | wc -c)
        closes=$(echo "$line" | tr -cd '}' | wc -c)
        brace_depth=$((brace_depth + opens - closes))
        if [[ "$brace_depth" -eq 0 && "$closes" -gt 0 && -n "$current_name" ]]; then
            echo "      • $current_name  --  ${current_desc:-no description}"
            current_name=""; current_desc=""
        fi
    done < "$json_file"
}

# ══════════════════════════════════════════════════════════════════════════════
# COMMANDS
# ══════════════════════════════════════════════════════════════════════════════

# ── cmd_start: clone .bootstrap dari remote ─────────────────────────────────
cmd_start() {
    require_cmd git

    local repo="${VIBE_BASE_REPO:-}"
    local tag="${VIBE_BASE_TAG:-}"

    if [[ -z "$repo" ]]; then
        print_err "VIBE_BASE_REPO belum diset di .env"
        print_info "Tambahkan: VIBE_BASE_REPO=https://git.blackeye.id/..."
        return 1
    fi

    if [[ -d "$TEMPLATE_BASE" ]]; then
        print_warn ".bootstrap sudah ada di: $TEMPLATE_BASE"
        confirm "Update (pull tag terbaru)?" "n" || { echo "  Dibatalkan."; return; }
        rm -rf "$TEMPLATE_BASE"
    fi

    # Inject token ke URL jika host cocok
    local clone_url="$repo"
    local token="${GITLAB_TOKEN:-${GIT_TOKEN:-}}"
    local gitlab_host="${GITLAB_HOST:-}"
    if [[ -n "$token" && -n "$gitlab_host" && "$clone_url" == *"$gitlab_host"* ]]; then
        clone_url="${clone_url/https:\/\/$gitlab_host/https://oauth2:${token}@${gitlab_host}}"
    fi

    echo ""
    if [[ -n "$tag" ]]; then
        print_info "Cloning .bootstrap (tag: $tag) ..."
        git clone --depth 1 --branch "$tag" "$clone_url" "$TEMPLATE_BASE" 2>&1 | sed 's/^/    /'
    else
        print_info "Cloning .bootstrap (branch: master) ..."
        git clone --depth 1 "$clone_url" "$TEMPLATE_BASE" 2>&1 | sed 's/^/    /'
    fi

    # Hapus .git dari template -- tidak perlu
    rm -rf "$TEMPLATE_BASE/.git"

    echo ""
    print_ok ".bootstrap siap di: $TEMPLATE_BASE"
    print_info "Sekarang jalankan: ./ai.sh new <project-name>"
    echo ""
}

# ── cmd_new: buat project baru dari .bootstrap ──────────────────────────────
cmd_new() {
    check_template_base

    local project_name="${1:-}"
    local opt_path=""

    shift || true
    while [[ $# -gt 0 ]]; do
        case "$1" in
            --path|--dir) opt_path="${2:-}"; shift 2 ;;
            *) shift ;;
        esac
    done

    if [[ -z "$project_name" ]]; then
        echo ""
        printf "  ${BOLD}Nama project baru:${RESET} "
        read -r project_name
        [[ -z "$project_name" ]] && { print_err "Nama project tidak boleh kosong."; return 1; }
    fi

    # Strip karakter berbahaya dari nama
    project_name="${project_name//[^a-zA-Z0-9._-]/}"

    # Tentukan destination
    local dest
    if [[ -n "$opt_path" ]]; then
        # Expand ~ jika ada
        dest="${opt_path/#\~/$HOME}"
    else
        dest="$WORKSPACE/$project_name"
    fi

    if [[ -d "$dest" ]]; then
        print_warn "Folder '$project_name' sudah ada di $WORKSPACE"
        confirm "Replace?" "n" || { echo "  Dibatalkan."; return; }
        rm -rf "$dest"
    fi

    echo ""
    print_info "Meng-copy .bootstrap → $project_name ..."
    cp -r "$TEMPLATE_BASE" "$dest"

    # Hapus .git dari template -- git setup diserahkan ke user
    rm -rf "$dest/.git"
    print_ok ".git template dihapus (jalankan git init manual sesuai kebutuhan)."

    # Hapus file/folder yang tidak perlu di project baru
    rm -rf "$dest/.ai"
    rm -rf "$dest/.claude"

    # Hapus backend-specific docs -- akan ditambahkan saat init backend template
    rm -rf "$dest/docs/api"
    rm -f  "$dest/docs/api-spec.md" "$dest/docs/database-schema.md"
    print_ok "Backend docs dikecualikan dari docs/ (akan ditambah saat init backend)."

    # Rename CLAUDE.md → AGENTS.md
    [[ -f "$dest/CLAUDE.md" ]] && mv "$dest/CLAUDE.md" "$dest/AGENTS.md"

    # Update AGENTS.md -- sesuaikan placeholder paths
    if [[ -f "$dest/AGENTS.md" ]]; then
        "${SED_I[@]}" \
            -e 's|`rules/{stack}/orchestra\.md`|`.claude/rules/{platform}/{template}/orchestra.md`|g' \
            -e 's|`skills/{stack}/orchestra\.md`|`.claude/skills/{platform}/{template}/orchestra.md`|g' \
            "$dest/AGENTS.md"
        print_ok "AGENTS.md diperbarui (path disesuaikan ke struktur baru)."
    fi

    # Bersihkan apps/ -- hapus semua subfolder (hasil scaffold sebelumnya di template)
    # Sisakan hanya file penting: agent-memory.json, agent-request.json, orchestra.md
    if [[ -d "$dest/apps" ]]; then
        for item in "$dest/apps"/*; do
            [[ -e "$item" ]] || continue
            local iname; iname="$(basename "$item")"
            case "$iname" in
                agent-memory.json|agent-request.json|orchestra.md|.gitkeep) ;;
                *) rm -rf "$item" ;;
            esac
        done
        print_ok "apps/ dibersihkan (siap untuk scaffold)."
    fi

    # Buat .claude/ dari .claude/ di .bootstrap
    # rules/{web,backend,mobile} dan skills/{web,backend,mobile} TIDAK di-copy di sini --
    # akan di-install selektif oleh cmd_init sesuai template yang dipilih.
    local claude_src="$TEMPLATE_BASE/.claude"
    local _PLAT_DIRS=("web" "backend" "mobile")
    if [[ -d "$claude_src" ]]; then
        mkdir -p "$dest/.claude"
        for _item in "$claude_src"/*; do
            [[ -e "$_item" ]] || continue
            local _iname; _iname="$(basename "$_item")"
            case "$_iname" in
                rules|skills)
                    mkdir -p "$dest/.claude/$_iname"
                    for _sub in "$_item"/*; do
                        [[ -e "$_sub" ]] || continue
                        local _sname; _sname="$(basename "$_sub")"
                        local _skip=false
                        for _p in "${_PLAT_DIRS[@]}"; do [[ "$_sname" == "$_p" ]] && { _skip=true; break; }; done
                        $_skip && continue
                        [[ -d "$_sub" ]] && cp -r "$_sub" "$dest/.claude/$_iname/" || cp -f "$_sub" "$dest/.claude/$_iname/"
                    done
                    ;;
                *)
                    [[ -d "$_item" ]] && cp -r "$_item" "$dest/.claude/" || cp -f "$_item" "$dest/.claude/"
                    ;;
            esac
        done

        # Fix encoding corruption (â†' → →) dan isi Routing section jika kosong
        if command -v python3 &>/dev/null; then
            python3 - "$dest/.claude" <<'PYEOF' 2>/dev/null || true
import os, sys, re

root = sys.argv[1]

encoding_fixes = {
    'â†'': '→',
    'â†'': '→',
    'â†"': '←',
    'â†"': '↔',
}

routing_stub = """\

| Task Type | Agents | Files to Load |
|-----------|--------|---------------|
| Stack task (web / backend / mobile) | Stack agent | `.claude/skills/{platform}/{template}/orchestra.md` |
| Cross-platform | Semua stack agents | Load orchestra tiap stack secara paralel |
| Planning / sprint | -- | `plan/active/` + `.claude/rules/plan/sprint-planning.md` |

"""

for dirpath, dirs, files in os.walk(root):
    dirs[:] = [d for d in dirs if not d.startswith('.')]
    for fname in files:
        if not fname.endswith('.md'):
            continue
        path = os.path.join(dirpath, fname)
        try:
            with open(path, encoding='utf-8', errors='replace') as f:
                text = f.read()
            for bad, good in encoding_fixes.items():
                text = text.replace(bad, good)
            if fname == 'orchestra.md' and os.path.basename(dirpath) == 'agents':
                text = re.sub(
                    r'(## Routing\s*\n)(\s*\n)*(##)',
                    r'\1' + routing_stub + r'\3',
                    text
                )
            with open(path, 'w', encoding='utf-8') as f:
                f.write(text)
        except Exception:
            pass
PYEOF
            print_ok "Encoding & Routing diperbaiki di .claude/."
        fi

        print_ok ".claude/ dibuat dari .claude/ (shared agent config)."
    fi

    # Bersihkan .gitignore -- hapus rules apps/* yang hanya relevan di .bootstrap
    local gitignore="$dest/.gitignore"
    if [[ -f "$gitignore" ]]; then
        # Hapus blok: apps/* dan exception !apps/... di bawahnya
        "${SED_I[@]}" '/^apps\/\*/d; /^!apps\//d' "$gitignore"
        print_ok ".gitignore dibersihkan (hapus apps/* ignore rules)."
    fi

    echo ""
    print_ok "Project '$project_name' siap di: $dest"
    echo ""
    print_info "Langkah selanjutnya:"
    echo "    ${BLUE}./ai.sh init $project_name${RESET}   → scaffold app di dalamnya"
    echo "    ${BLUE}cd $dest && git init${RESET}   → init git (opsional, sesuai kebutuhan)"
    echo ""
}

# ── cmd_list ──────────────────────────────────────────────────────────────────
cmd_list() {
    check_template_base
    echo ""
    echo "  ${BOLD}Local templates (.bootstrap/.ai/boilerplates/):${RESET}"
    if [[ -d "$BOILERPLATES_DIR" ]]; then
        echo ""; echo "    ${BOLD}[Backend]${RESET}"
        for d in "$BOILERPLATES_DIR"/be-*; do [[ -d "$d" ]] && echo "      • $(basename "$d")"; done
        echo ""; echo "    ${BOLD}[Frontend]${RESET}"
        for d in "$BOILERPLATES_DIR"/web-* "$BOILERPLATES_DIR"/fe-*; do [[ -d "$d" ]] && echo "      • $(basename "$d")"; done
        echo ""; echo "    ${BOLD}[Mobile]${RESET}"
        for d in "$BOILERPLATES_DIR"/mobile-*; do [[ -d "$d" ]] && echo "      • $(basename "$d")"; done
    else
        echo "    (tidak ada local templates)"
    fi
    if [[ -f "$TEMPLATES_JSON" ]]; then
        echo ""; echo "  ${BOLD}Remote templates (templates.json):${RESET}"
        _parse_templates_json "$TEMPLATES_JSON"
    fi
    echo ""
}

# ── cmd_init: scaffold app di dalam sebuah project ────────────────────────────
cmd_init() {
    check_template_base

    local project_name="${1:-}"
    local project_dir
    local opt_template="" opt_out="" opt_no_install=false

    # Parse flag: --template <name> --out <dir> --no-install
    shift || true
    while [[ $# -gt 0 ]]; do
        case "$1" in
            --template)   opt_template="${2:-}"; shift 2 ;;
            --out)        opt_out="${2:-}";      shift 2 ;;
            --no-install) opt_no_install=true;   shift ;;
            *) shift ;;
        esac
    done

    # Kalau tidak ada argumen, pilih dari daftar project yang ada
    if [[ -z "$project_name" ]]; then
        local projects=()
        for d in "$WORKSPACE"/*/; do
            local dname; dname="$(basename "$d")"
            # Skip .bootstrap dan folder hidden
            [[ "$dname" == .* ]] && continue
            [[ -d "$d/apps" || -d "$d/.claude" || -d "$d/.claude" ]] && projects+=("$dname")
        done
        if [[ ${#projects[@]} -eq 0 ]]; then
            print_warn "Tidak ada project ditemukan. Buat dulu dengan: ./ai.sh new <name>"
            return 1
        fi
        select_choice "Pilih project:" "${projects[@]}" "← Kembali"
        [[ "$SELECTED" == "← Kembali" ]] && return
        project_name="$SELECTED"
    fi

    project_dir="$WORKSPACE/$project_name"
    if [[ ! -d "$project_dir" ]]; then
        print_err "Project '$project_name' tidak ditemukan di $WORKSPACE"
        print_info "Buat dulu dengan: ./ai.sh new $project_name"
        return 1
    fi

    local apps_dir="$project_dir/apps"
    local claude_dir="$project_dir/.claude"
    local chosen="" out_dir=""

    if [[ -n "$opt_template" ]]; then
        # Non-interactive: semua dari flag
        chosen="$opt_template"
        local meta; meta="$(get_meta "$chosen")"
        if [[ -z "$meta" ]]; then
            print_err "Template '$chosen' tidak dikenal."
            return 1
        fi
        local plat_infer="${meta##*:}"
        out_dir="${opt_out:-${PLATFORM_DEFAULTS[$plat_infer]:-$plat_infer}}"
    else
        # Interactive
        echo ""
        select_choice "Platform:" "web" "backend" "mobile" "← Kembali"
        local platform="$SELECTED"
        [[ "$platform" == "← Kembali" ]] && return

        local default_out="${PLATFORM_DEFAULTS[$platform]:-$platform}"
        echo ""
        printf "  ${BOLD}Nama folder app di apps/ [${default_out}]:${RESET} "
        read -r out_dir
        out_dir="${out_dir:-$default_out}"
        out_dir="${out_dir%/}"

        local templates=()
        if [[ -d "$BOILERPLATES_DIR" ]]; then
            for d in "$BOILERPLATES_DIR"/*; do
                [[ -d "$d" ]] || continue
                local tname; tname="$(basename "$d")"
                case "$platform" in
                    web)     [[ "$tname" == web-* || "$tname" == fe-* ]] && templates+=("$tname") ;;
                    backend) [[ "$tname" == be-* ]] && templates+=("$tname") ;;
                    mobile)  [[ "$tname" == mobile-* ]] && templates+=("$tname") ;;
                esac
            done
        fi

        if [[ ${#templates[@]} -eq 0 ]]; then
            print_err "Tidak ada template untuk platform '$platform'."
            return 1
        fi

        select_choice "Pilih template:" "${templates[@]}" "← Kembali"
        chosen="$SELECTED"
        [[ "$chosen" == "← Kembali" ]] && return
    fi

    # Assign dest setelah out_dir diketahui
    local dest="$apps_dir/$out_dir"

    echo ""
    echo "  Project  : ${BOLD}$project_name${RESET}"
    echo "  Template : ${BOLD}$chosen${RESET}"
    echo "  Output   : ${BOLD}apps/$out_dir${RESET}"

    if [[ -d "$dest" ]]; then
        print_warn "Destinasi sudah ada: apps/$out_dir"
        confirm "Replace?" "n" || { echo "  Dibatalkan."; return; }
        rm -rf "$dest"
    fi

    echo ""
    mkdir -p "$apps_dir"
    print_info "Meng-copy boilerplate ..."
    cp -r "$BOILERPLATES_DIR/$chosen" "$dest"
    print_ok "$chosen  →  $project_name/apps/$out_dir"

    # Install brains ke .claude/skills/{platform}/{subfolder}/
    local meta; meta="$(get_meta "$chosen")"
    if [[ -n "$meta" ]]; then
        local ttype="${meta%%:*}"
        local plat="${meta##*:}"
        local subfolder; subfolder="$(get_subfolder_name "$chosen" "$plat")"
        local brains_src="$BRAINS_DIR/$ttype"
        local claude_base="$project_dir/.claude"

        # 1. Platform-level skills dari .claude/skills/{platform}/
        local plat_skills_src="$TEMPLATE_BASE/.claude/skills/$plat"
        if [[ -d "$plat_skills_src" ]]; then
            echo ""; print_info "Installing platform skills → .claude/skills/$plat/ ..."
            install_claude_content "$plat_skills_src" "$claude_base/skills/$plat"
        fi

        # 2. Template skills dari brains → .claude/skills/{platform}/{subfolder}/
        if [[ -d "$brains_src/skills" ]]; then
            echo ""; print_info "Installing skills → .claude/skills/$plat/$subfolder/ ..."
            install_claude_content "$brains_src/skills" "$claude_base/skills/$plat/$subfolder"
        fi

        # 3. Platform-level rules dari .claude/rules/{platform}/
        local plat_rules_src="$TEMPLATE_BASE/.claude/rules/$plat"
        if [[ -d "$plat_rules_src" ]]; then
            echo ""; print_info "Installing platform rules → .claude/rules/$plat/ ..."
            install_claude_content "$plat_rules_src" "$claude_base/rules/$plat"
        fi

        # 4. Template rules dari brains → .claude/rules/{platform}/{subfolder}/
        if [[ -d "$brains_src/rules" ]]; then
            echo ""; print_info "Installing rules → .claude/rules/$plat/$subfolder/ ..."
            install_claude_content "$brains_src/rules" "$claude_base/rules/$plat/$subfolder"
        fi

        print_ok "Skills & rules → .claude/skills/$plat/$subfolder/"
    fi

    # Update AGENTS.md: ganti default stacks dengan folder app yang sebenarnya
    local meta_for_stacks; meta_for_stacks="$(get_meta "$chosen")"
    local claude_md_path="$project_dir/AGENTS.md"
    if [[ -f "$claude_md_path" && -n "$meta_for_stacks" ]] && command -v python3 &>/dev/null; then
        python3 - "$claude_md_path" "$out_dir" <<'PYEOF' 2>/dev/null || true
import sys, re
path, app = sys.argv[1], sys.argv[2]
with open(path, encoding='utf-8') as f:
    text = f.read()
entry = f'`apps/{app}`'
# Ganti placeholder defaults (apps/web · apps/mobile · apps/be-svc) pada first init
default_pat = r'`apps/web`\s*·\s*`apps/mobile`\s*·\s*`apps/be-svc`'
if re.search(default_pat, text):
    text = re.sub(r'(\*\*Stacks:\*\*\s+)' + default_pat, r'\g<1>' + entry, text)
elif re.search(r'\*\*Stacks:\*\*', text) and entry not in text:
    # Append ke stacks yang sudah ada pada subsequent init
    text = re.sub(r'(\*\*Stacks:\*\*[^\n]*)', r'\1 · ' + entry, text)
with open(path, 'w', encoding='utf-8') as f:
    f.write(text)
PYEOF
        print_ok "AGENTS.md Stacks diperbarui (+apps/$out_dir)."
    fi

    # Copy backend-specific docs jika platform backend
    if [[ "$plat" == "backend" ]]; then
        local docs_dest="$project_dir/docs"
        mkdir -p "$docs_dest"
        local added_docs=false
        for item in "api" "api-spec.md" "database-schema.md"; do
            local src_item="$TEMPLATE_BASE/docs/$item"
            if [[ -e "$src_item" ]]; then
                cp -r "$src_item" "$docs_dest/"
                print_ok "Backend docs: $item → docs/"
                added_docs=true
            fi
        done
        $added_docs || print_warn "Backend docs tidak ditemukan di .bootstrap/docs/"
    fi

    # Setup dependencies
    if $opt_no_install; then
        print_warn "Skip install dependencies (--no-install)."
    else
        echo ""; print_info "Installing dependencies ..."
        detect_and_setup "$dest"
    fi

    echo ""; print_ok "Selesai!  →  $project_name/apps/$out_dir"; echo ""
}

# ── cmd_init_skills ────────────────────────────────────────────────────────────
cmd_init_skills() {
    check_template_base
    local project_name="${1:-}"
    local project_dir claude_dir

    project_name="$(_pick_project "$project_name")" || return
    project_dir="$WORKSPACE/$project_name"

    local templates=()
    [[ -d "$BRAINS_DIR" ]] && for d in "$BRAINS_DIR"/*; do
        [[ -d "$d/skills" ]] && templates+=("$(basename "$d")")
    done

    [[ ${#templates[@]} -eq 0 ]] && { print_err "Tidak ada skill set."; return 1; }

    select_choice "Install Skills -- Pilih template:" "${templates[@]}" "← Kembali"
    [[ "$SELECTED" == "← Kembali" ]] && return
    local chosen="$SELECTED"
    local plat; plat="$(get_template_platform "$chosen")"
    if [[ -z "$plat" ]]; then
        select_choice "Platform tidak terdeteksi. Pilih manual:" "web" "backend" "mobile" "← Kembali"
        [[ "$SELECTED" == "← Kembali" ]] && return
        plat="$SELECTED"
    fi

    local dest="$project_dir/.claude/skills/$plat/$chosen"
    echo ""; echo "  Project  : ${BOLD}$project_name${RESET}"
    echo "  Template : ${BOLD}$chosen${RESET}"
    echo "  Target   : .claude/skills/$plat/$chosen"
    print_warn "File yang sudah ada akan diganti."
    confirm "Lanjutkan?" "n" || { echo "  Dibatalkan."; return; }

    # 1. Platform-level skills dari .bootstrap/.claude/skills/{platform}/
    local plat_skills_src="$TEMPLATE_BASE/.claude/skills/$plat"
    if [[ -d "$plat_skills_src" ]]; then
        echo ""; print_info "Installing platform skills → .claude/skills/$plat/ ..."
        install_claude_content "$plat_skills_src" "$project_dir/.claude/skills/$plat"
    fi

    # 2. Template skills dari brains → .claude/skills/{platform}/{chosen}/
    echo ""; print_info "Installing template skills → .claude/skills/$plat/$chosen/ ..."
    install_claude_content "$BRAINS_DIR/$chosen/skills" "$dest"

    echo ""; print_ok "Skills installed → $project_name/.claude/skills/$plat/$chosen"; echo ""
}

# ── cmd_init_rules ─────────────────────────────────────────────────────────────
cmd_init_rules() {
    check_template_base
    local project_name="${1:-}"
    local project_dir claude_dir

    project_name="$(_pick_project "$project_name")" || return
    project_dir="$WORKSPACE/$project_name"

    local templates=()
    [[ -d "$BRAINS_DIR" ]] && for d in "$BRAINS_DIR"/*; do
        [[ -d "$d/rules" ]] && templates+=("$(basename "$d")")
    done

    [[ ${#templates[@]} -eq 0 ]] && { print_err "Tidak ada rule set."; return 1; }

    select_choice "Install Rules -- Pilih template:" "${templates[@]}" "← Kembali"
    [[ "$SELECTED" == "← Kembali" ]] && return
    local chosen="$SELECTED"
    local plat; plat="$(get_template_platform "$chosen")"
    if [[ -z "$plat" ]]; then
        select_choice "Platform tidak terdeteksi. Pilih manual:" "web" "backend" "mobile" "← Kembali"
        [[ "$SELECTED" == "← Kembali" ]] && return
        plat="$SELECTED"
    fi

    local dest="$project_dir/.claude/rules/$plat/$chosen"
    echo ""; echo "  Project  : ${BOLD}$project_name${RESET}"
    echo "  Template : ${BOLD}$chosen${RESET}"
    echo "  Target   : .claude/rules/$plat/$chosen"
    print_warn "File yang sudah ada akan diganti."
    confirm "Lanjutkan?" "n" || { echo "  Dibatalkan."; return; }

    # 1. Platform-level rules dari .bootstrap/.claude/rules/{platform}/
    local plat_rules_src="$TEMPLATE_BASE/.claude/rules/$plat"
    if [[ -d "$plat_rules_src" ]]; then
        echo ""; print_info "Installing platform rules → .claude/rules/$plat/ ..."
        install_claude_content "$plat_rules_src" "$project_dir/.claude/rules/$plat"
    fi

    # 2. Template rules dari brains → .claude/rules/{platform}/{chosen}/
    echo ""; print_info "Installing template rules → .claude/rules/$plat/$chosen/ ..."
    install_claude_content "$BRAINS_DIR/$chosen/rules" "$dest"
    echo ""; print_ok "Rules installed → $project_name/.claude/rules/$plat/$chosen"; echo ""
}

# ── cmd_setup ──────────────────────────────────────────────────────────────────
cmd_setup() {
    local project_name="${1:-}" app_name="${2:-}"
    project_name="$(_pick_project "$project_name")" || return
    local apps_dir="$WORKSPACE/$project_name/apps"

    if [[ -z "$app_name" ]]; then
        local apps=()
        for d in "$apps_dir"/*/; do [[ -d "$d" ]] && apps+=("$(basename "$d")"); done
        [[ ${#apps[@]} -eq 0 ]] && { print_err "Tidak ada app di $project_name/apps/"; return 1; }
        select_choice "Pilih app:" "${apps[@]}" "← Kembali"
        [[ "$SELECTED" == "← Kembali" ]] && return
        app_name="$SELECTED"
    fi

    local app_dir="$apps_dir/$app_name"
    [[ -d "$app_dir" ]] || { print_err "App '$app_name' tidak ditemukan."; return 1; }
    echo ""; print_info "Setup '$app_name' di project '$project_name' ..."
    detect_and_setup "$app_dir"
    echo ""; print_ok "Setup selesai untuk '$project_name/apps/$app_name'!"; echo ""
}

# ── cmd_run ────────────────────────────────────────────────────────────────────
cmd_run() {
    local project_name="${1:-}" app_name="${2:-}"
    project_name="$(_pick_project "$project_name")" || return
    local apps_dir="$WORKSPACE/$project_name/apps"

    if [[ -z "$app_name" ]]; then
        local apps=()
        for d in "$apps_dir"/*/; do [[ -d "$d" ]] && apps+=("$(basename "$d")"); done
        [[ ${#apps[@]} -eq 0 ]] && { print_err "Tidak ada app di $project_name/apps/"; return 1; }
        select_choice "Pilih app:" "${apps[@]}" "← Kembali"
        [[ "$SELECTED" == "← Kembali" ]] && return
        app_name="$SELECTED"
    fi

    local app_dir="$apps_dir/$app_name"
    [[ -d "$app_dir" ]] || { print_err "App '$app_name' tidak ditemukan."; return 1; }
    echo ""; print_info "Menjalankan '$app_name' di project '$project_name' ..."
    echo ""

    if [[ -f "$app_dir/Cargo.toml" ]]; then
        require_cmd cargo; (cd "$app_dir" && cargo run --bin api)
    elif [[ -f "$app_dir/pubspec.yaml" ]]; then
        require_cmd flutter; (cd "$app_dir" && flutter run)
    elif [[ -f "$app_dir/requirements.txt" || -f "$app_dir/main.py" ]]; then
        local py=""
        [[ -f "$app_dir/.venv/bin/python" ]] && py="$app_dir/.venv/bin/python"
        [[ -z "$py" ]] && command -v python3 &>/dev/null && py="python3"
        [[ -z "$py" ]] && { print_err "python3 tidak ditemukan."; return 1; }
        local entry=""
        for e in api.py main.py app.py; do [[ -f "$app_dir/$e" ]] && { entry="$e"; break; }; done
        [[ -z "$entry" ]] && entry="$(find "$app_dir" -maxdepth 1 -name "*.py" | head -1 | xargs basename 2>/dev/null)"
        [[ -n "$entry" ]] || { print_err "Tidak ada entry point Python."; return 1; }
        [[ "$entry" == "api.py" ]] && (cd "$app_dir" && "$py" "$entry" --port 8020) || (cd "$app_dir" && "$py" "$entry")
    elif [[ -f "$app_dir/package.json" ]]; then
        require_cmd npm; (cd "$app_dir" && npm run dev)
    else
        print_err "Stack tidak terdeteksi untuk '$app_name'."
    fi
}

# ── Helper: pick project interaktif ───────────────────────────────────────────
_pick_project() {
    local name="${1:-}"
    if [[ -n "$name" ]]; then
        if [[ ! -d "$WORKSPACE/$name" ]]; then
            print_err "Project '$name' tidak ditemukan di $WORKSPACE"
            return 1
        fi
        echo "$name"; return
    fi
    local projects=()
    for d in "$WORKSPACE"/*/; do
        local dname; dname="$(basename "$d")"
        [[ "$dname" == .* ]] && continue
        [[ -d "$d" ]] && projects+=("$dname")
    done
    if [[ ${#projects[@]} -eq 0 ]]; then
        print_err "Tidak ada project. Buat dulu: ./ai.sh new <nama>"
        return 1
    fi
    select_choice "Pilih project:" "${projects[@]}" "← Kembali"
    [[ "$SELECTED" == "← Kembali" ]] && return 1
    echo "$SELECTED"
}

# ── cmd_clean: hapus .bootstrap ───────────────────────────────────────────────
cmd_clean() {
    if [[ ! -d "$TEMPLATE_BASE" ]]; then
        print_warn ".bootstrap tidak ditemukan di: $TEMPLATE_BASE"
        return
    fi
    print_warn "Ini akan menghapus: $TEMPLATE_BASE"
    printf "  Lanjutkan? [y/N] "; read -r confirm
    [[ "${confirm,,}" != "y" ]] && { print_info "Dibatalkan."; return; }
    rm -rf "$TEMPLATE_BASE"
    print_ok ".bootstrap dihapus. Jalankan './ai.sh start' untuk mengunduh ulang."
}

# ── Interactive Menu ───────────────────────────────────────────────────────────
wizard() {
    while true; do
        print_header "Workspace: $WORKSPACE"
        select_choice "Menu:" \
            "Buat Project Baru" \
            "List Templates" \
            "Init App -- scaffold boilerplate, skills & rules" \
            "Init Skills -- install skills ke project" \
            "Init Rules -- install rules ke project" \
            "Setup App -- install dependencies" \
            "Run App -- start dev server" \
            "Clean -- hapus .bootstrap template" \
            "Keluar"

        case "$SELECTED" in
            "Buat Project Baru")
                echo ""; printf "  ${BOLD}Nama project baru:${RESET} "; read -r pname
                [[ -n "$pname" ]] && cmd_new "$pname"; pause ;;
            "List Templates")            cmd_list; pause ;;
            "Init App -- scaffold boilerplate, skills & rules") cmd_init ;;
            "Init Skills -- install skills ke project")         cmd_init_skills; pause ;;
            "Init Rules -- install rules ke project")           cmd_init_rules; pause ;;
            "Setup App -- install dependencies")                cmd_setup; pause ;;
            "Run App -- start dev server")                      cmd_run ;;
            "Clean -- hapus .bootstrap template")               cmd_clean; pause ;;
            "Keluar") echo ""; echo "  ${DIM}Sampai jumpa. 🍃${RESET}"; echo ""; exit 0 ;;
        esac
    done
}

# ── Help ───────────────────────────────────────────────────────────────────────
show_help() {
    cat <<EOF

  🌊  Vibe Coding Manager
  ───────────────────────────────────────────────────────
  Dijalankan dari: $WORKSPACE
  Template base  : $TEMPLATE_BASE

  USAGE:
    ./ai.sh                              Interactive menu
    ./ai.sh start                        Clone .bootstrap dari remote (pertama kali)
    ./ai.sh new  <project-name> [--path <dir>]   Buat project baru dari .bootstrap
    ./ai.sh list                         Tampilkan semua template
    ./ai.sh init [project] [--template <name>] [--out <dir>] [--no-install]   Scaffold app
    ./ai.sh init-skills [project]        Update platform + template skills ke project
    ./ai.sh init-rules  [project]        Update platform + template rules ke project
    ./ai.sh setup [project] [app]        Install dependencies untuk app
    ./ai.sh run   [project] [app]        Start dev server
    ./ai.sh clean                        Hapus .bootstrap (download ulang dengan start)

  CONTOH:
    ./ai.sh start                                         → clone .bootstrap (pertama kali)
    ./ai.sh new my-saas                                   → buat project baru di workspace
    ./ai.sh new my-saas --path ~/projects/my-saas         → buat di path custom
    ./ai.sh init my-saas                                  → scaffold app (interactive)
    ./ai.sh init my-saas --template web-reactjs           → langsung pakai template
    ./ai.sh init my-saas --template be-python --out api   → template + custom folder
    ./ai.sh init-skills my-saas                           → update platform + template skills
    ./ai.sh init-rules  my-saas                           → update platform + template rules
    ./ai.sh setup my-saas web                             → npm install
    ./ai.sh run   my-saas web                             → npm run dev

EOF
}

# ── Main ───────────────────────────────────────────────────────────────────────
main() {
    local command="${1:-}"
    [[ -z "$command" ]] && { wizard; return; }
    case "$command" in
        -h|--help|help) show_help ;;
        start)          cmd_start ;;
        new)            cmd_new "${2:-}" "${@:3}" ;;
        list)           cmd_list ;;
        init)           cmd_init "${2:-}" "${@:3}" ;;
        init-skills)    cmd_init_skills "${2:-}" ;;
        init-rules)     cmd_init_rules "${2:-}" ;;
        setup)          cmd_setup "${2:-}" "${3:-}" ;;
        run)            cmd_run "${2:-}" "${3:-}" ;;
        clean)          cmd_clean ;;
        *)
            print_err "Command tidak dikenal: $command"
            show_help; exit 1 ;;
    esac
}

main "$@"
