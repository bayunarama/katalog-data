List all available skills in this project and their purpose.

Steps:
1. Read `.claude/skill/orchestra.md` to get the global skills index.
2. For each skill listed, read the first 20 lines of its `SKILL.md` to extract the `description` frontmatter field (if present) or the first heading/paragraph.
3. Also scan `.claude/skill/` for any subdirectories that contain a `SKILL.md` not yet listed in orchestra.md.
4. Output a formatted table:

```
## Available Skills

| Skill | File | Description |
|-------|------|-------------|
| <name> | <relative path> | <one-line description> |
```

5. After the table, print:
   > To load a skill: tell Claude "load skill <name>" or reference the file path directly.
