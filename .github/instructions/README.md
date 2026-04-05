# .github/instructions/ — Auto-Apply Rules

Auto-apply rules by file type. Instructions are loaded automatically when editing files matching the `applyTo` glob.

## Instructions

| File | applyTo | Purpose |
|------|---------|---------|
| `docker-compose.instructions.md` | `**/docker-compose.yml,**/docker-compose.yaml` | Docker Compose standards for local development services |
| `dockerfile.instructions.md` | `**/Dockerfile` | Dockerfile best practices for multi-stage builds and security |
| `client-markdown.instructions.md` | `output/md/**/*.md` | Client Markdown conventions, naming, frontmatter, editorial standards |
| `typescript.instructions.md` | `**/*.ts` | TypeScript coding standards for MCP server and repo code |
| `mermaid-figjam.instructions.md` | `**/*.mmd,**/*.mermaid` | Mermaid diagram syntax rules safe for FigJam rendering |

## Conventions

- Include DO/DON'T code examples for non-obvious rules
- `description` field uses "USE FOR / DO NOT USE FOR" pattern

[Back to parent](../README.md)
