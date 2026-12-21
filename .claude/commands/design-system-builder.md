Load and execute the design-system-builder skill.

Steps:
1. Read `.claude/skill/design-system-builder/SKILL.md` to load the full skill instructions.
2. Read the 3 template assets:
   - `.claude/skill/design-system-builder/assets/template/DESIGN.md`
   - `.claude/skill/design-system-builder/assets/template/tailwind.css`
   - `.claude/skill/design-system-builder/assets/template/variable.css`
3. Follow the workflow in SKILL.md to gather inputs and generate the design system.

If `$ARGUMENTS` is provided, treat it as the theme name and proceed to ask only for missing inputs (personality, colors).
