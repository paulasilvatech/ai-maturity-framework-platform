## Pull Request

### Description

<!-- What does this PR do? One sentence. -->

### Type of Change

- [ ] New agent (`.agent.md`)
- [ ] New skill (`SKILL.md`)
- [ ] New prompt (`.prompt.md`)
- [ ] New instruction (`.instructions.md`)
- [ ] MCP server change
- [ ] Documentation update
- [ ] Bug fix
- [ ] Other: ___

### Checklist

#### All Changes 
- [ ] All content is in English
- [ ] No `{{}}` placeholders left in non-template files
- [ ] `description` field uses "USE FOR / DO NOT USE FOR" pattern (agents, skills, prompts)

#### Agents
- [ ] Has `## Step 0: Load Skill Knowledge` (if skill exists)
- [ ] Ends with `## Operating Rules`
- [ ] `name` field matches intended agent name

#### Skills
- [ ] Folder name matches `name` in frontmatter
- [ ] Includes `## Quality Checklist`
- [ ] No hardcoded values that should be `{{variables}}`

#### Prompts
- [ ] Has `## Input` with template variables
- [ ] Has `## Rules` or `## Instructions`
- [ ] Has `## Output` with expected format
- [ ] `agent` field set when matching agent exists

#### Instructions
- [ ] `applyTo` uses specific globs (not `"**"`)
- [ ] Includes DO/DON'T code examples

#### MCP Server
- [ ] `make health` passes
- [ ] `make test-tool` responds
- [ ] Updated `mcp-ecosystem/SKILL.md` if tools changed

### Testing

<!-- How did you verify this works? -->
