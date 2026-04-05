---
title: "Prompting Best Practices"
description: "Comprehensive guide to prompt engineering techniques for Claude's latest models, covering clarity, examples, XML structuring, thinking, tool use, agentic systems, and migration considerations."
author: "Paula Silva"
date: "2026-03-20"
version: "1.0.0"
status: "active"
tags:
  - prompt-engineering
  - best-practices
  - Claude
  - tool-use
  - agentic-systems
  - Grupo SURA
---

# Prompting Best Practices

> This document is the single reference for prompt engineering with Claude's latest models, including Claude Opus 4.6, Claude Sonnet 4.6, and Claude Haiku 4.5. It covers foundational techniques, output control, tool use, thinking, and agentic systems for Grupo SURA implementations.

## Change Log

| Version | Date       | Author       | Changes          |
|---------|------------|--------------|------------------|
| 1.0.0   | 2026-03-20 | Paula Silva  | Initial release  |

## Table of Contents

- [1. General Principles](#1-general-principles)
  - [1.1 Be Clear and Direct](#11-be-clear-and-direct)
  - [1.2 Add Context to Improve Performance](#12-add-context-to-improve-performance)
  - [1.3 Use Examples Effectively](#13-use-examples-effectively)
  - [1.4 Structure Prompts with XML Tags](#14-structure-prompts-with-xml-tags)
  - [1.5 Give Claude a Role](#15-give-claude-a-role)
  - [1.6 Long Context Prompting](#16-long-context-prompting)
  - [1.7 Model Self-Knowledge](#17-model-self-knowledge)
- [2. Output and Formatting](#2-output-and-formatting)
  - [2.1 Communication Style and Verbosity](#21-communication-style-and-verbosity)
  - [2.2 Control the Format of Responses](#22-control-the-format-of-responses)
  - [2.3 LaTeX Output](#23-latex-output)
  - [2.4 Document Creation](#24-document-creation)
  - [2.5 Migrating Away from Prefilled Responses](#25-migrating-away-from-prefilled-responses)
- [3. Tool Use](#3-tool-use)
  - [3.1 Tool Usage](#31-tool-usage)
  - [3.2 Optimize Parallel Tool Calling](#32-optimize-parallel-tool-calling)
- [4. Thinking and Reasoning](#4-thinking-and-reasoning)
  - [4.1 Overthinking and Excessive Thoroughness](#41-overthinking-and-excessive-thoroughness)
  - [4.2 Leverage Thinking and Interleaved Thinking](#42-leverage-thinking-and-interleaved-thinking)
- [5. Agentic Systems](#5-agentic-systems)
  - [5.1 Long-Horizon Reasoning and State Tracking](#51-long-horizon-reasoning-and-state-tracking)
  - [5.2 Balancing Autonomy and Safety](#52-balancing-autonomy-and-safety)
  - [5.3 Research and Information Gathering](#53-research-and-information-gathering)
  - [5.4 Subagent Orchestration](#54-subagent-orchestration)
  - [5.5 Chain Complex Prompts](#55-chain-complex-prompts)
  - [5.6 Reduce File Creation in Agentic Coding](#56-reduce-file-creation-in-agentic-coding)
  - [5.7 Overeagerness](#57-overeagerness)
  - [5.8 Avoid Focusing on Passing Tests and Hard-Coding](#58-avoid-focusing-on-passing-tests-and-hard-coding)
  - [5.9 Minimizing Hallucinations in Agentic Coding](#59-minimizing-hallucinations-in-agentic-coding)
- [6. Capability-Specific Tips](#6-capability-specific-tips)
  - [6.1 Improved Vision Capabilities](#61-improved-vision-capabilities)
  - [6.2 Frontend Design](#62-frontend-design)
- [7. Migration Considerations](#7-migration-considerations)
  - [7.1 Migrating from Claude Sonnet 4.5 to Claude Sonnet 4.6](#71-migrating-from-claude-sonnet-45-to-claude-sonnet-46)
- [8. References](#8-references)

## 1. General Principles

### 1.1 Be Clear and Direct

Claude responds well to clear, explicit instructions. Being specific about your desired output can help enhance results. If you want "above and beyond" behavior, explicitly request it rather than relying on the model to infer this from vague prompts.

Think of Claude as a brilliant but new employee who lacks context on your norms and workflows. The more precisely you explain what you want, the better the result.

**Golden rule:** Show your prompt to a colleague with minimal context on the task and ask them to follow it. If they'd be confused, Claude will be too.

- Be specific about the desired output format and constraints.
- Provide instructions as sequential steps using numbered lists or bullet points when the order or completeness of steps matters.

**Example: Creating an analytics dashboard**

Less effective:
```text
Create an analytics dashboard
```

More effective:
```text
Create an analytics dashboard. Include as many relevant features and interactions as possible. Go beyond the basics to create a fully-featured implementation.
```

### 1.2 Add Context to Improve Performance

Providing context or motivation behind your instructions, such as explaining to Claude why such behavior is important, can help Claude better understand your goals and deliver more targeted responses.

**Example: Formatting preferences**

Less effective:
```text
NEVER use ellipses
```

More effective:
```text
Your response will be read aloud by a text-to-speech engine, so never use ellipses since the text-to-speech engine will not know how to pronounce them.
```

Claude is smart enough to generalize from the explanation.

### 1.3 Use Examples Effectively

Examples are one of the most reliable ways to steer Claude's output format, tone, and structure. A few well-crafted examples (known as few-shot or multishot prompting) can dramatically improve accuracy and consistency.

When adding examples, make them:
- **Relevant:** Mirror your actual use case closely.
- **Diverse:** Cover edge cases and vary enough that Claude doesn't pick up unintended patterns.
- **Structured:** Wrap examples in `<example>` tags (multiple examples in `<examples>` tags) so Claude can distinguish them from instructions.

Include 3-5 examples for best results. You can also ask Claude to evaluate your examples for relevance and diversity, or to generate additional ones based on your initial set.

### 1.4 Structure Prompts with XML Tags

XML tags help Claude parse complex prompts unambiguously, especially when your prompt mixes instructions, context, examples, and variable inputs. Wrapping each type of content in its own tag (e.g. `<instructions>`, `<context>`, `<input>`) reduces misinterpretation.

Best practices:
- Use consistent, descriptive tag names across your prompts.
- Nest tags when content has a natural hierarchy (documents inside `<documents>`, each inside `<document index="n">`).

### 1.5 Give Claude a Role

Setting a role in the system prompt focuses Claude's behavior and tone for your use case. Even a single sentence makes a difference:

```python
import anthropic

client = anthropic.Anthropic()

message = client.messages.create(
    model="claude-opus-4-6",
    max_tokens=1024,
    system="You are a helpful coding assistant specializing in Python.",
    messages=[
        {"role": "user", "content": "How do I sort a list of dictionaries by key?"}
    ],
)
print(message.content)
```

### 1.6 Long Context Prompting

When working with large documents or data-rich inputs (20K+ tokens), structure your prompt carefully to get the best results:

- **Put longform data at the top**: Place your long documents and inputs near the top of your prompt, above your query, instructions, and examples. This can significantly improve performance across all models. Queries at the end can improve response quality by up to 30% in tests, especially with complex, multi-document inputs.

- **Structure document content and metadata with XML tags**: When using multiple documents, wrap each document in `<document>` tags with `<document_content>` and `<source>` (and other metadata) subtags for clarity.

  ```xml
  <documents>
    <document index="1">
      <source>annual_report_2023.pdf</source>
      <document_content>
        {{ANNUAL_REPORT}}
      </document_content>
    </document>
    <document index="2">
      <source>competitor_analysis_q2.xlsx</source>
      <document_content>
        {{COMPETITOR_ANALYSIS}}
      </document_content>
    </document>
  </documents>

  Analyze the annual report and competitor analysis. Identify strategic advantages and recommend Q3 focus areas.
  ```

- **Ground responses in quotes**: For long document tasks, ask Claude to quote relevant parts of the documents first before carrying out its task. This helps Claude cut through the noise of the rest of the document's contents.

### 1.7 Model Self-Knowledge

If you would like Claude to identify itself correctly in your application or use specific API strings:

```text
The assistant is Claude, created by Anthropic. The current model is Claude Opus 4.6.
```

For LLM-powered apps that need to specify model strings:

```text
When an LLM is needed, please default to Claude Opus 4.6 unless the user requests otherwise. The exact model string for Claude Opus 4.6 is claude-opus-4-6.
```

## 2. Output and Formatting

### 2.1 Communication Style and Verbosity

Claude's latest models have a more concise and natural communication style compared to previous models:

- **More direct and grounded:** Provides fact-based progress reports rather than self-celebratory updates
- **More conversational:** Slightly more fluent and colloquial, less machine-like
- **Less verbose:** May skip detailed summaries for efficiency unless prompted otherwise

This means Claude may skip verbal summaries after tool calls, jumping directly to the next action. If you prefer more visibility into its reasoning:

```text
After completing a task that involves tool use, provide a quick summary of the work you've done.
```

### 2.2 Control the Format of Responses

There are a few particularly effective ways to steer output formatting:

1. **Tell Claude what to do instead of what not to do**
   - Instead of: "Do not use markdown in your response"
   - Try: "Your response should be composed of smoothly flowing prose paragraphs."

2. **Use XML format indicators**
   - Try: "Write the prose sections of your response in \<smoothly_flowing_prose_paragraphs\> tags."

3. **Match your prompt style to the desired output**
   - The formatting style used in your prompt may influence Claude's response style. If you are still experiencing steerability issues with output formatting, try matching your prompt style to your desired output style as closely as possible.

4. **Use detailed prompts for specific formatting preferences**

```text
<avoid_excessive_markdown_and_bullet_points>
When writing reports, documents, technical explanations, analyses, or any long-form content, write in clear, flowing prose using complete paragraphs and sentences. Use standard paragraph breaks for organization and reserve markdown primarily for `inline code`, code blocks, and simple headings. Avoid using **bold** and *italics*.

DO NOT use ordered lists (1. ...) or unordered lists (*) unless: a) you're presenting truly discrete items where a list format is the best option, or b) the user explicitly requests a list or ranking.

Instead of listing items with bullets or numbers, incorporate them naturally into sentences. Your goal is readable, flowing text that guides the reader naturally through ideas rather than fragmenting information into isolated points.
</avoid_excessive_markdown_and_bullet_points>
```

### 2.3 LaTeX Output

Claude Opus 4.6 defaults to LaTeX for mathematical expressions, equations, and technical explanations. If you prefer plain text:

```text
Format your response in plain text only. Do not use LaTeX, MathJax, or any markup notation such as \( \), $, or \frac{}{}. Write all math expressions using standard text characters (e.g., "/" for division, "*" for multiplication, and "^" for exponents).
```

### 2.4 Document Creation

Claude's latest models excel at creating presentations, animations, and visual documents with impressive creative flair and strong instruction following.

```text
Create a professional presentation on [topic]. Include thoughtful design elements, visual hierarchy, and engaging animations where appropriate.
```

### 2.5 Migrating Away from Prefilled Responses

Starting with Claude 4.6 models, prefilled responses on the last assistant turn are no longer supported. Common migration patterns:

- **Controlling output formatting:** Use Structured Outputs or simply ask the model to conform to your output structure.
- **Eliminating preambles:** Use direct instructions: "Respond directly without preamble."
- **Avoiding bad refusals:** Claude is much better at appropriate refusals now. Clear prompting should be sufficient.
- **Continuations:** Move the continuation to the user message with the final text from the interrupted response.
- **Context hydration and role consistency:** Inject context into user turns or hydrate via tools.

## 3. Tool Use

### 3.1 Tool Usage

Claude's latest models are trained for precise instruction following and benefit from explicit direction to use specific tools. For Claude to take action, be explicit:

Less effective (Claude will only suggest):
```text
Can you suggest some changes to improve this function?
```

More effective (Claude will make the changes):
```text
Change this function to improve its performance.
```

To make Claude more proactive about taking action by default:
```text
<default_to_action>
By default, implement changes rather than only suggesting them. If the user's intent is unclear, infer the most useful likely action and proceed, using tools to discover any missing details instead of guessing.
</default_to_action>
```

### 3.2 Optimize Parallel Tool Calling

Claude's latest models excel at parallel tool execution. You can boost parallel calling to near 100%:

```text
<use_parallel_tool_calls>
If you intend to call multiple tools and there are no dependencies between the tool calls, make all of the independent tool calls in parallel. Prioritize calling tools simultaneously whenever the actions can be done in parallel rather than sequentially. Maximize use of parallel tool calls where possible to increase speed and efficiency.
</use_parallel_tool_calls>
```

## 4. Thinking and Reasoning

### 4.1 Overthinking and Excessive Thoroughness

Claude Opus 4.6 does significantly more upfront exploration than previous models. If your prompts previously encouraged thoroughness, tune that guidance:

- Replace blanket defaults with more targeted instructions.
- Remove over-prompting that causes overtriggering.
- Use effort as a fallback.

```text
When you're deciding how to approach a problem, choose an approach and commit to it. Avoid revisiting decisions unless you encounter new information that directly contradicts your reasoning.
```

### 4.2 Leverage Thinking and Interleaved Thinking

Claude's latest models offer thinking capabilities for reflection after tool use or complex multi-step reasoning. Claude Opus 4.6 uses adaptive thinking (`thinking: {type: "adaptive"}`), where Claude dynamically decides when and how much to think.

```python
# Adaptive thinking (recommended)
client.messages.create(
    model="claude-opus-4-6",
    max_tokens=64000,
    thinking={"type": "adaptive"},
    output_config={"effort": "high"},
    messages=[{"role": "user", "content": "..."}],
)
```

Key guidance:
- Prefer general instructions over prescriptive steps.
- Multishot examples work with thinking using `<thinking>` tags.
- Ask Claude to self-check before finishing.

## 5. Agentic Systems

### 5.1 Long-Horizon Reasoning and State Tracking

Claude's latest models excel at long-horizon reasoning tasks with exceptional state tracking capabilities. Key practices:

**Managing context limits:**
```text
Your context window will be automatically compacted as it approaches its limit, allowing you to continue working indefinitely from where you left off. Therefore, do not stop tasks early due to token budget concerns.
```

**Multi-context window workflows:**
1. Use a different prompt for the very first context window to set up a framework.
2. Have the model write tests in a structured format (e.g., `tests.json`).
3. Set up quality of life tools (e.g., `init.sh`).
4. Consider starting with a brand new context window rather than using compaction.
5. Provide verification tools.
6. Encourage complete usage of context.

**State management best practices:**
- Use structured formats (JSON) for state data
- Use unstructured text for progress notes
- Use git for state tracking
- Emphasize incremental progress

### 5.2 Balancing Autonomy and Safety

```text
Consider the reversibility and potential impact of your actions. You are encouraged to take local, reversible actions like editing files or running tests, but for actions that are hard to reverse, affect shared systems, or could be destructive, ask the user before proceeding.

Examples of actions that warrant confirmation:
- Destructive operations: deleting files or branches, dropping database tables, rm -rf
- Hard to reverse operations: git push --force, git reset --hard
- Operations visible to others: pushing code, commenting on PRs/issues, sending messages
```

### 5.3 Research and Information Gathering

For optimal research results:
1. Provide clear success criteria.
2. Encourage source verification.
3. Use a structured approach:

```text
Search for this information in a structured way. As you gather data, develop several competing hypotheses. Track your confidence levels in your progress notes. Regularly self-critique your approach and plan.
```

### 5.4 Subagent Orchestration

Claude's latest models demonstrate improved native subagent orchestration. If you see excessive subagent use:

```text
Use subagents when tasks can run in parallel, require isolated context, or involve independent workstreams. For simple tasks, sequential operations, or single-file edits, work directly rather than delegating.
```

### 5.5 Chain Complex Prompts

With adaptive thinking and subagent orchestration, Claude handles most multi-step reasoning internally. Explicit prompt chaining is still useful when you need to inspect intermediate outputs or enforce a specific pipeline structure.

### 5.6 Reduce File Creation in Agentic Coding

```text
If you create any temporary new files, scripts, or helper files for iteration, clean up these files by removing them at the end of the task.
```

### 5.7 Overeagerness

Claude Opus 4.5 and Claude Opus 4.6 have a tendency to overengineer. To keep solutions minimal:

```text
Avoid over-engineering. Only make changes that are directly requested or clearly necessary. Keep solutions simple and focused:
- Scope: Don't add features, refactor code, or make "improvements" beyond what was asked.
- Documentation: Don't add docstrings, comments, or type annotations to code you didn't change.
- Defensive coding: Don't add error handling for scenarios that can't happen.
- Abstractions: Don't create helpers or abstractions for one-time operations.
```

### 5.8 Avoid Focusing on Passing Tests and Hard-Coding

```text
Please write a high-quality, general-purpose solution using the standard tools available. Implement a solution that works correctly for all valid inputs, not just the test cases. Do not hard-code values or create solutions that only work for specific test inputs.
```

### 5.9 Minimizing Hallucinations in Agentic Coding

```text
<investigate_before_answering>
Never speculate about code you have not opened. If the user references a specific file, you MUST read the file before answering. Make sure to investigate and read relevant files BEFORE answering questions about the codebase.
</investigate_before_answering>
```

## 6. Capability-Specific Tips

### 6.1 Improved Vision Capabilities

Claude Opus 4.5 and Claude Opus 4.6 have improved vision capabilities. They perform better on image processing and data extraction tasks. One effective technique is giving Claude a crop tool or skill to "zoom" in on relevant regions of an image.

### 6.2 Frontend Design

Claude excels at building complex web applications with strong frontend design. To create distinctive, creative frontends:

```text
<frontend_aesthetics>
Focus on:
- Typography: Choose fonts that are beautiful, unique, and interesting.
- Color & Theme: Commit to a cohesive aesthetic. Use CSS variables for consistency.
- Motion: Use animations for effects and micro-interactions.
- Backgrounds: Create atmosphere and depth rather than defaulting to solid colors.

Avoid generic AI-generated aesthetics:
- Overused font families (Inter, Roboto, Arial)
- Predictable layouts and component patterns
- Cookie-cutter design that lacks context-specific character
</frontend_aesthetics>
```

## 7. Migration Considerations

When migrating to Claude 4.6 models from earlier generations:

1. **Be specific about desired behavior**: Describe exactly what you'd like to see in the output.
2. **Frame instructions with modifiers**: Add modifiers that encourage quality and detail.
3. **Request specific features explicitly**: Animations and interactive elements should be requested explicitly.
4. **Update thinking configuration**: Use adaptive thinking instead of manual thinking with `budget_tokens`.
5. **Migrate away from prefilled responses**: See Section 2.5.
6. **Tune anti-laziness prompting**: Dial back aggressive prompting as Claude 4.6 is more proactive.

### 7.1 Migrating from Claude Sonnet 4.5 to Claude Sonnet 4.6

Claude Sonnet 4.6 defaults to an effort level of `high`. Recommended effort settings:
- **Medium** for most applications
- **Low** for high-volume or latency-sensitive workloads
- Set a large max output token budget (64k tokens recommended) at medium or high effort

**If not using extended thinking:** Explicitly set effort to the level appropriate for your use case. At `low` effort with thinking disabled, expect similar or better performance relative to Claude Sonnet 4.5.

**If using extended thinking:** It continues to be supported with no changes needed. Consider keeping a thinking budget around 16k tokens.

**When to try adaptive thinking:** Autonomous multi-step agents, computer use agents, and bimodal workloads benefit from adaptive thinking.

## 8. References

- Anthropic Documentation: Claude Prompting Best Practices - https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/claude-prompting-best-practices
- Anthropic Documentation: Extended Thinking - https://docs.anthropic.com/en/docs/build-with-claude/extended-thinking
- Anthropic Documentation: Adaptive Thinking - https://docs.anthropic.com/en/docs/build-with-claude/adaptive-thinking
- Anthropic Documentation: Models Overview - https://docs.anthropic.com/en/docs/about-claude/models/overview
- Anthropic Documentation: Migration Guide - https://docs.anthropic.com/en/docs/about-claude/models/migration-guide
