---
title: "How to Implement Tool Use"
description: "Comprehensive guide to implementing tool use with Claude, covering tool definitions, tool runner, examples, parallel tool use, controlling output, handling results, streaming, and troubleshooting."
author: "Paula Silva"
date: "2026-03-20"
version: "1.0.0"
status: "active"
tags:
  - tool-use
  - API
  - implementation
  - parallel-tools
  - Claude
  - Grupo SURA
---

# How to Implement Tool Use

> This document provides a comprehensive implementation guide for tool use with Claude's API, covering model selection, tool definitions, the tool runner SDK, input examples, controlling output, parallel tool execution, handling results, streaming, and troubleshooting for Grupo SURA deployments.

## Change Log

| Version | Date       | Author       | Changes          |
|---------|------------|--------------|------------------|
| 1.0.0   | 2026-03-20 | Paula Silva  | Initial release  |

## Table of Contents

- [1. Choosing a Model](#1-choosing-a-model)
- [2. Specifying Client Tools](#2-specifying-client-tools)
  - [2.1 Tool Use System Prompt](#21-tool-use-system-prompt)
  - [2.2 Best Practices for Tool Definitions](#22-best-practices-for-tool-definitions)
- [3. Providing Tool Use Examples](#3-providing-tool-use-examples)
  - [3.1 Basic Usage](#31-basic-usage)
  - [3.2 Requirements and Limitations](#32-requirements-and-limitations)
- [4. Tool Runner (Beta)](#4-tool-runner-beta)
  - [4.1 Basic Usage](#41-basic-usage)
  - [4.2 Iterating Over the Tool Runner](#42-iterating-over-the-tool-runner)
  - [4.3 Advanced Usage](#43-advanced-usage)
  - [4.4 Streaming](#44-streaming)
- [5. Controlling Claude's Output](#5-controlling-claudes-output)
  - [5.1 Forcing Tool Use](#51-forcing-tool-use)
  - [5.2 JSON Output](#52-json-output)
  - [5.3 Model Responses with Tools](#53-model-responses-with-tools)
- [6. Parallel Tool Use](#6-parallel-tool-use)
  - [6.1 Maximizing Parallel Tool Use](#61-maximizing-parallel-tool-use)
- [7. Handling Tool Use and Tool Result Content Blocks](#7-handling-tool-use-and-tool-result-content-blocks)
  - [7.1 Handling Results from Client Tools](#71-handling-results-from-client-tools)
  - [7.2 Handling Results from Server Tools](#72-handling-results-from-server-tools)
  - [7.3 Handling the max_tokens Stop Reason](#73-handling-the-max_tokens-stop-reason)
  - [7.4 Handling the pause_turn Stop Reason](#74-handling-the-pause_turn-stop-reason)
- [8. Troubleshooting Errors](#8-troubleshooting-errors)
  - [8.1 Tool Execution Error](#81-tool-execution-error)
  - [8.2 Invalid Tool Name](#82-invalid-tool-name)
  - [8.3 search_quality_reflection Tags](#83-search_quality_reflection-tags)
  - [8.4 Server Tool Errors](#84-server-tool-errors)
  - [8.5 Parallel Tool Calls Not Working](#85-parallel-tool-calls-not-working)
- [9. References](#9-references)

## 1. Choosing a Model

Use the latest Claude Opus (4.6) model for complex tools and ambiguous queries; it handles multiple tools better and seeks clarification when needed.

Use Claude Haiku models for straightforward tools, but note they may infer missing parameters.

If using Claude with tool use and extended thinking, refer to the extended thinking guide for more information.

## 2. Specifying Client Tools

Client tools (both Anthropic-defined and user-defined) are specified in the `tools` top-level parameter of the API request. Each tool definition includes:

| Parameter      | Description                                                                                         |
| :------------- | :-------------------------------------------------------------------------------------------------- |
| `name`         | The name of the tool. Must match the regex `^[a-zA-Z0-9_-]{1,64}$`.                                 |
| `description`  | A detailed plaintext description of what the tool does, when it should be used, and how it behaves. |
| `input_schema` | A JSON Schema object defining the expected parameters for the tool.     |
| `input_examples` | (Optional) An array of example input objects to help Claude understand how to use the tool. |

**Example simple tool definition:**

```json
{
  "name": "get_weather",
  "description": "Get the current weather in a given location",
  "input_schema": {
    "type": "object",
    "properties": {
      "location": {
        "type": "string",
        "description": "The city and state, e.g. San Francisco, CA"
      },
      "unit": {
        "type": "string",
        "enum": ["celsius", "fahrenheit"],
        "description": "The unit of temperature, either 'celsius' or 'fahrenheit'"
      }
    },
    "required": ["location"]
  }
}
```

This tool, named `get_weather`, expects an input object with a required `location` string and an optional `unit` string that must be either "celsius" or "fahrenheit".

### 2.1 Tool Use System Prompt

When you call the Claude API with the `tools` parameter, the API constructs a special system prompt from the tool definitions, tool configuration, and any user-specified system prompt:

```text
In this environment you have access to a set of tools you can use to answer the user's question.
{{ FORMATTING INSTRUCTIONS }}
String and scalar parameters should be specified as is, while lists and objects should use JSON format.
Here are the functions available in JSONSchema format:
{{ TOOL DEFINITIONS IN JSON SCHEMA }}
{{ USER SYSTEM PROMPT }}
{{ TOOL CONFIGURATION }}
```

### 2.2 Best Practices for Tool Definitions

To get the best performance out of Claude when using tools:

- **Provide extremely detailed descriptions.** This is by far the most important factor in tool performance. Explain what the tool does, when it should be used, what each parameter means, and any caveats or limitations. Aim for at least 3-4 sentences per tool description.
- **Prioritize descriptions, but consider using `input_examples` for complex tools.** Clear descriptions are most important, but for tools with complex inputs, nested objects, or format-sensitive parameters, use the `input_examples` field.
- **Consolidate related operations into fewer tools.** Rather than creating separate tools for every action (`create_pr`, `review_pr`, `merge_pr`), group them into a single tool with an `action` parameter.
- **Use meaningful namespacing in tool names.** Prefix names with the service (e.g., `github_list_prs`, `slack_send_message`).
- **Design tool responses to return only high-signal information.** Return semantic, stable identifiers rather than opaque internal references.

**Example of a good tool description:**

```json
{
  "name": "get_stock_price",
  "description": "Retrieves the current stock price for a given ticker symbol. The ticker symbol must be a valid symbol for a publicly traded company on a major US stock exchange like NYSE or NASDAQ. The tool will return the latest trade price in USD. It should be used when the user asks about the current or most recent price of a specific stock. It will not provide any other information about the stock or company.",
  "input_schema": {
    "type": "object",
    "properties": {
      "ticker": {
        "type": "string",
        "description": "The stock ticker symbol, e.g. AAPL for Apple Inc."
      }
    },
    "required": ["ticker"]
  }
}
```

**Example of a poor tool description:**

```json
{
  "name": "get_stock_price",
  "description": "Gets the stock price for a ticker.",
  "input_schema": {
    "type": "object",
    "properties": {
      "ticker": {
        "type": "string"
      }
    },
    "required": ["ticker"]
  }
}
```

The good description clearly explains what the tool does, when to use it, what data it returns, and what the `ticker` parameter means.

## 3. Providing Tool Use Examples

You can provide concrete examples of valid tool inputs to help Claude understand how to use your tools more effectively, particularly for complex tools with nested objects, optional parameters, or format-sensitive inputs.

### 3.1 Basic Usage

Add an optional `input_examples` field to your tool definition with an array of example input objects. Each example must be valid according to the tool's `input_schema`.

**Python example:**
```python
import anthropic

client = anthropic.Anthropic()

response = client.messages.create(
    model="claude-opus-4-6",
    max_tokens=1024,
    tools=[
        {
            "name": "get_weather",
            "description": "Get the current weather in a given location",
            "input_schema": {
                "type": "object",
                "properties": {
                    "location": {
                        "type": "string",
                        "description": "The city and state, e.g. San Francisco, CA",
                    },
                    "unit": {
                        "type": "string",
                        "enum": ["celsius", "fahrenheit"],
                        "description": "The unit of temperature",
                    },
                },
                "required": ["location"],
            },
            "input_examples": [
                {"location": "San Francisco, CA", "unit": "fahrenheit"},
                {"location": "Tokyo, Japan", "unit": "celsius"},
                {"location": "New York, NY"},
            ],
        }
    ],
    messages=[{"role": "user", "content": "What's the weather like in San Francisco?"}],
)
```

Examples are included in the prompt alongside your tool schema, showing Claude concrete patterns for well-formed tool calls.

### 3.2 Requirements and Limitations

- **Schema validation** - Each example must be valid according to the tool's `input_schema`. Invalid examples return a 400 error.
- **Not supported for server-side tools** - Only user-defined tools can have input examples.
- **Token cost** - Examples add to prompt tokens: approximately 20-50 tokens for simple examples, approximately 100-200 tokens for complex nested objects.

## 4. Tool Runner (Beta)

The tool runner provides an out-of-the-box solution for executing tools with Claude. Instead of manually handling tool calls, tool results, and conversation management, the tool runner automatically executes tools when Claude calls them, handles the request/response cycle, manages conversation state, and provides type safety and validation.

The tool runner is currently in beta and available in the Python, TypeScript, and Ruby SDKs. It supports automatic compaction for long-running agentic tasks.

### 4.1 Basic Usage

**Python:**
```python
import anthropic
import json
from anthropic import beta_tool

client = anthropic.Anthropic()

@beta_tool
def get_weather(location: str, unit: str = "fahrenheit") -> str:
    """Get the current weather in a given location.

    Args:
        location: The city and state, e.g. San Francisco, CA
        unit: Temperature unit, either 'celsius' or 'fahrenheit'
    """
    return json.dumps({"temperature": "20C", "condition": "Sunny"})

@beta_tool
def calculate_sum(a: int, b: int) -> str:
    """Add two numbers together.

    Args:
        a: First number
        b: Second number
    """
    return str(a + b)

runner = client.beta.messages.tool_runner(
    model="claude-opus-4-6",
    max_tokens=1024,
    tools=[get_weather, calculate_sum],
    messages=[
        {
            "role": "user",
            "content": "What's the weather like in Paris? Also, what's 15 + 27?",
        }
    ],
)
for message in runner:
    print(message.content[0].text)
```

**TypeScript (using Zod):**
```typescript
import Anthropic from "@anthropic-ai/sdk";
import { betaZodTool } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";

const client = new Anthropic();

const getWeatherTool = betaZodTool({
  name: "get_weather",
  description: "Get the current weather in a given location",
  inputSchema: z.object({
    location: z.string().describe("The city and state, e.g. San Francisco, CA"),
    unit: z.enum(["celsius", "fahrenheit"]).default("fahrenheit").describe("Temperature unit")
  }),
  run: async (input) => {
    return JSON.stringify({ temperature: "20C", condition: "Sunny" });
  }
});
```

The tool function must return a content block or content block array, including text, images, or document blocks. Returned strings will be converted to a text content block.

### 4.2 Iterating Over the Tool Runner

The tool runner is an iterable that yields messages from Claude (a "tool call loop"). Each iteration, the runner checks if Claude requested a tool use. If so, it calls the tool and sends the result back automatically. You can end the loop with a `break` statement.

If you don't need intermediate messages, get the final message directly:

**Python:**
```python
runner = client.beta.messages.tool_runner(
    model="claude-opus-4-6",
    max_tokens=1024,
    tools=[get_weather, calculate_sum],
    messages=[{"role": "user", "content": "What's the weather like in Paris?"}],
)
final_message = runner.until_done()
print(final_message.content[0].text)
```

### 4.3 Advanced Usage

Within the loop, you can customize the tool runner's next request, inspect tool results for logging or debugging, and modify request parameters before the next API call.

**Debugging tool execution:** Set the `ANTHROPIC_LOG` environment variable to `info` or `debug` to view full exception details.

**Intercepting tool errors:** Use the tool response method to intercept tool results and check for errors before they're sent to Claude.

**Modifying tool results:** You can modify tool results before they're sent back to Claude, such as adding `cache_control` metadata for prompt caching.

### 4.4 Streaming

Enable streaming to receive events as they arrive:

**Python:**
```python
runner = client.beta.messages.tool_runner(
    model="claude-opus-4-6",
    max_tokens=1024,
    tools=[calculate_sum],
    messages=[{"role": "user", "content": "What is 15 + 27?"}],
    stream=True,
)

for message_stream in runner:
    for event in message_stream:
        print("event:", event)
    print("message:", message_stream.get_final_message())

print(runner.until_done())
```

## 5. Controlling Claude's Output

### 5.1 Forcing Tool Use

You can force Claude to use a specific tool via the `tool_choice` field. Four options are available:

- `auto` - Claude decides whether to call any provided tools (default when `tools` are provided)
- `any` - Claude must use one of the provided tools but doesn't force a particular tool
- `tool` - Forces Claude to always use a particular tool: `tool_choice = {"type": "tool", "name": "get_weather"}`
- `none` - Prevents Claude from using any tools (default when no `tools` are provided)

When `tool_choice` is `any` or `tool`, the API prefills the assistant message to force tool use. The model will not emit natural language before `tool_use` content blocks.

When using extended thinking with tool use, only `auto` and `none` are compatible.

Combine `tool_choice: {"type": "any"}` with strict tool use (`strict: true`) to guarantee both that a tool will be called AND that inputs strictly follow your schema.

### 5.2 JSON Output

Tools do not necessarily need to be client functions. You can use tools anytime you want the model to return JSON output that follows a provided schema.

### 5.3 Model Responses with Tools

When using tools, Claude will often comment on what it's doing or respond naturally to the user before invoking tools. Your code should treat these responses like any other assistant-generated text, and not rely on specific formatting conventions.

## 6. Parallel Tool Use

By default, Claude may use multiple tools to answer a user query. You can disable this behavior by setting `disable_parallel_tool_use=true` in `tool_choice`.

When Claude makes parallel tool calls, all tool results must be in a single user message. Sending separate user messages for each tool result will reduce future parallel tool use.

**Correct formatting:**
```json
[
  {"role": "assistant", "content": ["tool_use_1", "tool_use_2"]},
  {"role": "user", "content": ["tool_result_1", "tool_result_2"]}
]
```

### 6.1 Maximizing Parallel Tool Use

For Claude 4 models, add to your system prompt:
```text
For maximum efficiency, whenever you need to perform multiple independent operations, invoke all relevant tools simultaneously rather than sequentially.
```

For stronger parallel tool use:
```text
<use_parallel_tool_calls>
For maximum efficiency, whenever you perform multiple independent operations, invoke all relevant tools simultaneously rather than sequentially. Prioritize calling tools in parallel whenever possible. For example, when reading 3 files, run 3 tool calls in parallel to read all 3 files into context at the same time.
</use_parallel_tool_calls>
```

> **Note on Claude Sonnet 3.7:** May be less likely to make parallel tool calls. Upgrade to Claude 4 models for built-in token-efficient tool use and improved parallel tool calling.

## 7. Handling Tool Use and Tool Result Content Blocks

### 7.1 Handling Results from Client Tools

The response will have a `stop_reason` of `tool_use` and one or more `tool_use` content blocks with `id`, `name`, and `input`.

When you receive a tool use response:

1. Extract the `name`, `id`, and `input` from the `tool_use` block.
2. Run the actual tool in your codebase.
3. Continue the conversation by sending a new message with `role` of `user` and a `content` block containing the `tool_result` type with:
   - `tool_use_id`: The `id` of the tool use request
   - `content`: The result of the tool
   - `is_error` (optional): Set to `true` if the tool execution resulted in an error

**Important formatting requirements:**
- Tool result blocks must immediately follow their corresponding tool use blocks.
- In the user message containing tool results, the `tool_result` blocks must come FIRST in the content array. Any text must come AFTER all tool results.

Tool results can contain text, images, or document content blocks.

### 7.2 Handling Results from Server Tools

Claude executes server tools internally and incorporates the results directly into its response without requiring additional user interaction.

### 7.3 Handling the max_tokens Stop Reason

If Claude's response is cut off due to hitting the `max_tokens` limit with an incomplete tool use block, retry the request with a higher `max_tokens` value:

```python
if response.stop_reason == "max_tokens":
    last_block = response.content[-1]
    if last_block.type == "tool_use":
        response = client.messages.create(
            model="claude-opus-4-6",
            max_tokens=4096,
            messages=messages,
            tools=tools,
        )
```

### 7.4 Handling the pause_turn Stop Reason

When using server tools like web search, the API may return a `pause_turn` stop reason, indicating a long-running turn has been paused. Continue the conversation by passing the paused response back as-is:

```python
if response.stop_reason == "pause_turn":
    messages = [
        {"role": "user", "content": "Your original query"},
        {"role": "assistant", "content": response.content},
    ]
    continuation = client.messages.create(
        model="claude-3-7-sonnet-latest",
        max_tokens=1024,
        messages=messages,
        tools=[{"type": "web_search_20250305", "name": "web_search", "max_uses": 10}],
    )
```

## 8. Troubleshooting Errors

### 8.1 Tool Execution Error

If the tool throws an error during execution, return the error message with `"is_error": true`:

```json
{
  "role": "user",
  "content": [
    {
      "type": "tool_result",
      "tool_use_id": "toolu_01A09q90qw90lq917835lq9",
      "content": "ConnectionError: the weather service API is not available (HTTP 500)",
      "is_error": true
    }
  ]
}
```

Write instructive error messages. Instead of generic errors like `"failed"`, include what went wrong and what Claude should try next, e.g., `"Rate limit exceeded. Retry after 60 seconds."`

### 8.2 Invalid Tool Name

If Claude's attempted use of a tool is invalid (e.g., missing required parameters), it usually means there wasn't enough information. Try again with more-detailed `description` values, or continue the conversation with an error `tool_result`. Claude will retry 2-3 times with corrections before apologizing.

To eliminate invalid tool calls entirely, use strict tool use with `strict: true` on your tool definitions.

### 8.3 search_quality_reflection Tags

To prevent Claude from reflecting on search quality with `<search_quality_reflection>` tags, add "Do not reflect on the quality of the returned search results in your response" to your prompt.

### 8.4 Server Tool Errors

Claude transparently handles server tool errors and attempts to provide an alternative response. For web search, possible error codes include:
- `too_many_requests`: Rate limit exceeded
- `invalid_input`: Invalid search query parameter
- `max_uses_exceeded`: Maximum web search tool uses exceeded
- `query_too_long`: Query exceeds maximum length
- `unavailable`: An internal error occurred

### 8.5 Parallel Tool Calls Not Working

Common issues:

1. **Incorrect tool result formatting:** All tool results must be in a single user message, not separate messages.
2. **Weak prompting:** Use stronger language with `<use_parallel_tool_calls>` tags.
3. **Measuring parallel tool usage:** Calculate average tools per tool-calling message; should be > 1.0.
4. **Model-specific behavior:**
   - Claude Opus 4.6, Sonnet 4.6, Sonnet 4.5, Opus 4.5: Excel at parallel tool use with minimal prompting
   - Claude Sonnet 3.7: May need stronger prompting or the `token-efficient-tools-2025-02-19` beta header
   - Claude Haiku: Less likely to use parallel tools without explicit prompting

## 9. References

- Anthropic Documentation: Tool Use Implementation - https://docs.anthropic.com/en/docs/build-with-claude/tool-use/implement-tool-use
- Anthropic Documentation: Tool Use Overview - https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/overview
- Anthropic Documentation: Structured Outputs - https://docs.anthropic.com/en/docs/build-with-claude/structured-outputs
- Anthropic Documentation: Extended Thinking - https://docs.anthropic.com/en/docs/build-with-claude/extended-thinking
- Anthropic Documentation: Prompt Caching - https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching
- Anthropic Blog: Writing Tools for Agents - https://www.anthropic.com/engineering/writing-tools-for-agents
