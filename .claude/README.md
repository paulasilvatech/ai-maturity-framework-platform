# .claude/ — Claude Code Configuration

Project-level configuration for Claude Code CLI.

## Structure

| File | Purpose | Git? |
|------|---------|------|
| `settings.json` | Project permissions (allow/deny) — shared | Yes |
| `settings.local.json` | Personal overrides — not committed | No |
| `commands/` | Custom slash commands | Yes |
| `skills/firecrawl` | Symlink to web scraping skill | Yes |

## Commands

Add custom slash commands as `.md` files in `commands/`. Claude Code loads them automatically.

## Permissions

**Allowed:** Read, Edit, make, docker compose, curl, python3, node, MCP tools.
**Denied:** `rm -rf`, `git push`, `git reset --hard`.

## Workspace Summary

This workspace uses agents, reusable skills, prompts, and auto-apply instructions. Skills are the source of truth — agents load them via Step 0 before generating.

## Related

| File | Purpose |
|------|---------|
| [`../CLAUDE.md`](../CLAUDE.md) | Project instructions (Claude Code reads automatically) |
| [`../.mcp.json`](../.mcp.json) | MCP server configuration |
| [`../.github/copilot-instructions.md`](../.github/copilot-instructions.md) | VS Code Copilot equivalent |
| [`../.github/README.md`](../.github/README.md) | AI primitives guide (agents, skills, prompts, instructions) |
| [`../WORKSPACE-MAP.md`](../WORKSPACE-MAP.md) | Complete workspace navigation map |
