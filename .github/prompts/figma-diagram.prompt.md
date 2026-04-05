---
description: "Generate a FigJam diagram from a text description. Creates Mermaid syntax with Microsoft brand colors and FigJam-safe rendering patterns. USE FOR: create a FigJam diagram, draw a flowchart, make a sequence diagram, visualize architecture, diagram this process."
agent: "Document Creator"
---

# Create FigJam Diagram

Generate a professional FigJam diagram using Mermaid syntax with Microsoft brand colors.

## Input

**What to diagram:** {{diagram_description}}
**Diagram type (optional):** {{diagram_type}} (flowchart LR, flowchart TB, sequenceDiagram, stateDiagram-v2)
**Number of main elements:** {{element_count}}

## Diagram Type Selection

| Type | Direction | Best For |
|------|-----------|----------|
| `flowchart LR` | Left-to-right | Pipelines, CI/CD, workflows |
| `flowchart TB` | Top-to-bottom | Org charts, hierarchies, architectures |
| `sequenceDiagram` | Top-to-bottom | API calls, handoffs, interactions |
| `stateDiagram-v2` | Auto | Lifecycle, state machines |

## Rules

1. **NEVER** use `classDef` with `fill` — nodes render invisible in FigJam
2. **NEVER** use `fill` in individual `style` declarations for flowchart nodes
3. Use `stroke` + `stroke-width` + `color` only for node styling
4. Declare ALL nodes and edges FIRST, then ALL styles LAST
5. Use Microsoft palette only: Blue #0078D4, Yellow #FFB900, Green #107C10, Red #E81123, Teal #008272, Purple #5C2D91, Orange #D83B01
6. For sequence diagrams, use `rect rgba(R,G,B,0.15)` for color bands (15% opacity)
7. Max 5 colors per diagram
8. Node labels: under 30 characters — use abbreviations
9. Edge labels: 1–3 words maximum
10. Max 15–20 nodes per diagram — split larger diagrams into multiple views
11. Avoid special characters in labels: no quotes, no backticks, no HTML entities

## Output Format

Return the Mermaid code block and call the Figma MCP `generate_diagram` tool:

```json
{
  "mermaidSyntax": "<mermaid code>",
  "userIntent": "<descriptive intent for the diagram>"
}
```
