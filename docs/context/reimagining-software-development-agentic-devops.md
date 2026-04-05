# Reimagining Software Development with AI and Agentic DevOps

**FY26 Workshop & Presentation Deck**  
**Presented by Paula Silva**  
Software Engineer, Global Black Belt  
Latam Leader at Microsoft Americas

---

## Table of Contents

1. [Introduction](#introduction)
2. [AI Development & Next Gen Developer](#ai-development--next-gen-developer)
3. [What Is an AI Agent](#what-is-an-ai-agent)
4. [Agentic DevOps](#agentic-devops)
5. [GitHub Agents](#github-agents)
6. [GitHub Copilot Ecosystem](#github-copilot-ecosystem)
7. [Model Context Protocol (MCP) & A2A](#model-context-protocol--a2a)
8. [App Modernization with AI](#app-modernization-with-ai)
9. [Azure SRE Agent](#azure-sre-agent)
10. [Spec-Kit & Spec-Driven Development (SDD)](#spec-kit--spec-driven-development)
11. [Shift Left Security](#shift-left-security)
12. [Three Horizons Platform](#three-horizons-platform)
13. [Customer Stories & Use Cases](#customer-stories--use-cases)

---

## Introduction

### Workshop Agenda

- 01: AI Development
- 02: Next Gen Dev
- 03: What is an Agent?
- 04: Agentic DevOps
- 05: GitHub Agents
- 06: App Modernization
- 07: Spec-Kit (SDD)
- 08: Azure SRE Agent
- 09: MCP & A2A
- 10: GitHub + AI Foundry
- 11: GitHub + Azure DevOps
- 12: Shift Left (Security)
- 13: Three Horizons Platform
- 14: Agentic Architecture
- 15: Use Cases
- 16: Customer Stories

### Prerequisites

- GitHub Account and Copilot Free
- Azure Subscription Free ($200 credits)

### Hands-On Labs & Workshops

1. Mastering GitHub Copilot
2. GitHub Copilot Exercises
3. Choose Your Own Copilot Adventure
4. Model Context Protocol (MCP) Curriculum for Beginners
5. Generative AI for Beginners
6. AI Agents for Beginners

---

## AI Development & Next Gen Developer

### The Complex Landscape of AI Development

Software development is increasingly complex with multiple challenges:

#### Key Challenges

| Challenge | Description |
|-----------|-------------|
| **Demands to deliver complex AI apps** | Need to deliver AI applications and agents with speed and scale |
| **Evaluate and test massive volume** | Need to evaluate and test a massive volume and diversity of AI models |
| **Learn new skills and evolving tech** | Requirements to learn new skills and quickly evolving AI technologies |
| **Growing technical debt** | Backlog of low-value, time-consuming tasks compounded by growing technical debt |
| **Complex infrastructure** | App infrastructure is growing increasingly complex, diverse, and hard to manage |
| **New security risks** | New security risks that must be addressed to make safe AI applications |

### The Evolution: From Traditional to AI-Native

#### From → To

| Aspect | From | To |
|--------|------|-----|
| **Models** | Single model | Next-gen AI platform - Multi-model |
| **Development** | Simple POCs | Automated agentic workflows |
| **Improvement** | Point-in-time ROI | Continuous improvement |
| **Logic & Features** | Deterministic logic features | Adaptive reasoning agents |
| **Development Process** | Manual coding – Building – Testing | Writing prompts – Creating – Evaluation |
| **Security** | Reactive monitoring | Proactive security and governance |
| **Observability** | Reactive monitoring | Ongoing predictive observability |
| **Deployment** | Human-driven deployment | Dynamic AI-driven orchestration |
| **Security Solutions** | Multiple point-based security solutions | End-to-end platform-based security approach |

#### Shift to AI-Agentic DevOps

### The New Challenge: Three Key Pillars

1. **Intelligent Agents**
   - Staying current and being agile to new challenges
   - Developer productivity requirements

2. **Secured & Responsible**
   - Competitive market pressure and advancement of technology
   - Building trustworthy AI systems

3. **Enterprise-Ready**
   - Accuracy, security, compliance and ethical AI
   - Production-grade systems

### Next Gen Developer Experience

#### From Traditional to AI-Native Developer

**Previous Dev Experience:**
1. Translate requirements into code
2. Build and test functionalities
3. Maintain and update applications

**Paradigm Shift →**

**Next Gen Dev Experience:**
1. Define the problem for AI to solve
2. Prepare and clean data for training
3. Monitor and improve AI performance

### What Developers Will Be Expected To Do

- **Be more innovative** - Staying current and being agile to new challenges
- **Build faster** - Competitive market pressure and advancement of technology
- **Deploy Responsible AI** - Accuracy, security, compliance and ethical AI

### How Agentic AI Has Transformed Development

#### Pair Programming → Peer Programming

**Traditional Pair Programming:**
- Guided assistance
- Required human collaboration in real-time

**Agentic Peer Programming:**
- Autonomous Collaboration
- Independently suggesting, validating, and improving code alongside developers

### What Developers Need

Four core capabilities:

1. **Collaborative Platform** - Tools for working with AI agents
2. **Local Prototyping** - Ability to test locally before deployment
3. **Orchestrate & Scale Agents** - Manage multiple agents in production
4. **Build, Test & Automate** - Automated workflows for development
5. **Secure & Govern Development** - Security and governance frameworks
6. **Deploy at Scale Without Friction** - Scalable deployment mechanisms

---

## What Is an AI Agent

### Definition and Core Components

An AI Agent is a micro-service that:

1. **Input** - Takes unstructured messages (system events, user messages, agent messages)
2. **Processing** - Uses LLM + Instructions + Tools to reason and act
3. **Output** - Returns messages and tool results

### Agent Capabilities

Unlike previous tools, AI Agents can:

- **Reason** (Planning) - Create descriptions of the user's issues and needs
- **Act** (Tool Calling) - Fill out and submit forms, take actions on APIs
- **Learn** (Memory) - Assign tasks, save memory, recall prior experiences

### Agentic Components

#### Reasoning (Planning)

- Creates a JSON describing the user issues
- Uses transcript analysis and logs
- Deduces the underlying issue

**Example:** "I'll look at the logs to see what happened"

#### Acting (Tool Calling)

- Fill out and submit forms
- Populate fields with data
- Submit and update records

**Example:** "Name field populated, Issue field populated, Submit form"

#### Learning (Memory)

- Assign technician based on availability
- Update work orders
- Save memory for future reference

**Example:** "Alex is already booked at this same time. Saved memory: Alex is OOF next week"

### Advanced Agent Capabilities

**Beyond transcriptions and slot filling:**
- Agents can deduce the "why" behind requests
- Agents can chain multiple tool calls to complete complex asks
- Agents only make a mistake once - with memory, they recall prior experiences

### AI Agent in Action: Real-World Example

**Scenario:** Customer service for appliance support

**Agent Setup:**
- LLM: GPT-4o
- Instructions: "You're responsible for helping customers with their appliances"
- Tools: Appliance manuals, Check appliance logs, Create workorder, Recall user details

**Conversation Flow:**

```
User: My washer machine is making weird noises
Agent: Recall user washing machine
Tool: User has w100 with sn: 142352
Agent: I'll see what could be causing your w100 issues
Agent: Search manuals
Agent: It looks like there are three common reasons
Agent: I'll check your machine if it has any notices
Agent: Check logs for 142352
Agent: It looks like your machine is due for maintenance and is still under warranty.
Want me to schedule an appointment?
User: Sure! Let's target early next week
Agent: Look for available times
Agent: Would Monday at 1:00pm work?
User: Let's do it!
Agent: Create workorder
Agent: Done! Is there anything else I could help you with?
```

### Threads: Core Agent Infrastructure

At the core of agent platforms are **threads** - they maintain conversation state and context.

**With threads, you can:**

- Secure conversation data
- Observe agent behavior
- Fine-tune agent models

### Types of AI Agents

Agents range from simple to complex based on task complexity and capabilities:

#### Simple Agents

**Chatbots**
- Answer questions for users with retrieval augmented generation (RAG)
- Use Knowledge tools
- Reflex Agent: Acts on rules or past states; reacts quickly to the environment

#### Intermediate Agents

**Copilots**
- Performs actions on-behalf-of a user with human supervision
- Use Knowledge tools + Action tools
- Goal-based Agent: Chooses actions that move it closer to achieving specific goals

#### Advanced Agents

**Automated Agents**
- Automatically complete tasks as background jobs on-behalf-of users
- Use Knowledge tools + Action tools + Triggers
- Utility-based Agent: Evaluates outcomes and picks the action with the highest benefit
- Learning Agent: Improves over time by adapting from experience and feedback

### Benefits of AI Agents

#### Increased Efficiency
- Automate repetitive tasks to accelerate development cycles
- Free up developer time for higher-value work

#### Improved Code Quality
- Provide intelligent recommendations
- Automated reviews to help produce cleaner, more reliable code

#### Enhanced Security
- Proactively detect and mitigate vulnerabilities
- Strengthen software security

#### Scalability and Flexibility
- Adapt to evolving workflows
- Integrate seamlessly with new tools and processes

---

## Agentic DevOps

### Evolution of DevOps

#### Traditional DevOps
"Union of people, process, and technology to enable continuous delivery of value to end users."

#### DevSecOps
"Union of people, process, and technology with security as a shared responsibility to enable continuous delivery of value to end users."

#### Agentic DevOps (NEW)
"AI-powered agents operating as a member of your dev team to automate, optimize, and accelerate every stage of the software development lifecycle."

### Agentic DevOps Definition

**AI-powered agents operating as a member of your dev and ops teams**, automating, optimizing, and accelerating every stage of the software lifecycle.

**Key Capabilities:**

- Autonomous and semi-autonomous agents work together to solve routine and complex tasks
- Bring apps to market faster
- Increase code quality and security
- Remove repetitive development tasks
- Reduce technical debt
- Reframe the economics of operating, maintaining and modernizing apps in production

**Developer Benefits:**

- Developers orchestrate a series of agentic services
- Freedom to focus on higher value creative work

**Operator Benefits:**

- Operators can proactively identify, mitigate and resolve issues in production
- Shift from reactive to proactive management

### The New Command Center: Agentic Layer

The Agentic layer sits above traditional DevOps, orchestrating autonomous agents across all stages:

```
┌─────────────────────────────────────────────┐
│         AGENTIC LAYER                       │
├─────────────────────────────────────────────┤
│  Create      │  Collaborate  │  Operate     │
└─────────────────────────────────────────────┘
```

### Transforming the Entire Software Lifecycle

Agentic DevOps transforms every stage:

#### 1. Plan
- Planning Agent
- Issues
- Spaces

#### 2. Code
- Agent Mode
- Coding Agent
- Spark Workbench

#### 3. Verify
- Autofix
- Code Review
- Pull Requests
- Playwright

#### 4. Deploy
- Actions
- Spark Runtime
- AI Workflows
- Agent Mode

#### 5. Operate
- Metrics
- Models
- SRE Agent

### Microsoft and GitHub: The Platform for AI Innovation

```
Policy & Governance (spans all layers)
│
├── Plan → Code → Verify → Deploy → Operate
│
├── Integrations & MCP
```

**Platform Components:**

- **Plan:** Planning Agent, Issues, Spaces
- **Code:** Agent Mode, Coding Agent, Spark Workbench
- **Verify:** Autofix, Code Review, Pull Requests, Playwright
- **Deploy:** Actions, Spark Runtime, AI Workflows, Agent Mode
- **Operate:** Metrics, Models, SRE Agent

---

## GitHub Agents

### The Next Evolution of GitHub Copilot

GitHub Copilot is evolving to provide new agents that solve real-world problems throughout the software lifecycle.

### Agent Use Cases Throughout the SDLC

#### Specify Phase

**M365 Researcher Agent**
- Use Cases: BRD/FRD Creation
- Prompt: "Create Functional and non-functional specification from teams meeting note/transcript/etc"

#### Plan Phase

**Chat**
- Use Cases: General questions, explore code, refactor
- Prompt: "Explain auth flow and cookie/session handling"

**Agent Mode**
- Use Cases: Fetch external context directly from the IDE
- Prompt: "Get session timeout details from the auth provider's site or MCP server and create a TODO"

**M365 Custom Agent**
- Use Cases: Create GitHub Issues
- Prompt: "Based on the FR# 123, create a Epic and break it down into GitHub Issues / sub-issues and tasks"

**Foundry Agent**
- Use Cases: Create ADO Work Items and Epics
- Prompt: "Based on the FR# 123, create a Epic and break it down into work items in Azure Board"

**VSCode Planner**
- Use Cases: In Agent Mode, Copilot can now create plans that research your codebase
- Prompt: Implicit from IDE context

#### Code Phase

**Agent Mode**
- Use Cases: Complete complex tasks in IDE with synchronous, multi-file edits, and debugging
- Prompt: "Update session middleware to use secure, HTTP Only cookies"

**Coding Agent**
- Use Cases: Async, well-scoped feature work or fixes (e.g., validations, config updates, API protections)
- Prompt: "Defined feature and scope"

**Agent Mode + Coding Agent (Combined)**
- Use Cases: Combine async drafts with interactive refinement
- Prompt: Coding Agent creates draft of initial feature implementation, then clone and refine with Agent Mode in IDE

**Spec-Kit**
- Use Cases: Spec Driven development / writing great spec first

#### Test/Verify Phase

**CLI Agent**
- Use Cases: Bases on the changes in 1 Repo, update another repo either in GitHub or Azure DevOps
- Prompt: "Defined task with issues"

**Code Review**
- Use Cases: Catch common issues (e.g., unused imports, style inconsistencies) before human review

**Autofix**
- Use Cases: Suggest security vulnerability remediations

**Pull Request Summaries**
- Use Cases: Generate concise summaries of pull requests for easier review

**GHAS + Defender**
- Use Cases: Vulnerability remediation

**Browser Automation - Playwright**
- Use Cases: UI Test Agent, API Test Agent

#### Deploy Phase

**Agent Mode**
- Use Cases: Intricate CD workflows needing synchronous, human-in-the-loop validation in the IDE
- Prompt: "Add a rollback step if the deployment fails"

**Coding Agent**
- Use Cases: Asynchronously troubleshoot deployment errors on release branches

#### Operate Phase

**SRE Agent**
- Use Cases: Issues identification and self healing of the issues in Azure
- Prompt: "Defined task with issues"

**SRE Agent + Coding Agent (Combined)**
- Use Cases: Delegate initial investigation of production bugs or performance issues from SRE agent to GitHub Issues → Coding agent

---

## GitHub Copilot Ecosystem

### GitHub Copilot Overview

GitHub Copilot elevates workflows across the entire software development lifecycle:

```
Create (in the IDE)  →  Collaborate (across the SDLC)  →  Operate (in the cloud)
```

### Copilot vs Copilot Chat

| Aspect | Copilot | Copilot Chat |
|--------|---------|--------------|
| **Primary Function** | Direct Code Writing | In-Depth Assistance |
| **Integration** | Seamless IDE Integration | Learning & Teaching |
| **Use Cases** | Solo Development | Collaborative Scenarios |

### Copilot Chat Modes in VS Code

Copilot Chat Modes are a powerful way to customize the behavior of Copilot Chat in VS Code.

**Chat Mode File Example:**
A "Plan" chat mode file can generate an implementation plan without making any code edits.

For community-contributed examples, see the Awesome Copilot repository.

### GitHub Copilot for Azure (Now in Agent Mode)

**Capabilities:**

- Bring Azure context to GitHub Copilot
- Based on Azure Best Practices
- Create Azure-related code and infrastructure as code autonomously
- Deploy, manage and troubleshoot

### GitHub Copilot Code Review

**Feedback without the wait:**

- Iterate faster and get "ready to merge" instantly
- Copilot spots bugs, fixes typos, improves error handling
- All while you wait for a human review

### GitHub Copilot CLI

**Faster, more concise, and prettier**

Copilot CLI brings AI-powered coding support directly to your terminal.

**Benefits:**

- Developers can delegate and complete tasks faster without leaving their workflow
- Reduce tool sprawl and context switching
- Make the CLI a powerful hub for AI assistance—streamlining work and eliminating lost hours
- Support modernization strategy—make advanced AI accessible for every developer, not just those in the IDE
- Unified ecosystem lets you confidently scale agent-driven development, maintain governance, and unlock innovation

### GitHub Copilot Coding Agent

**Autonomous team member for coding tasks**

Delegate coding tasks to an autonomous team member.

#### Prerequisites

1. GitHub Copilot subscription: Available with Copilot Pro, Pro+, Business, or Enterprise plans
2. Write access: You must have write permissions to the repository
3. Enable the agent: Copilot coding agent must be enabled for your account or organization
4. VS Code setup: Install the GitHub Pull Requests extension

Learn more: https://code.visualstudio.com/docs/copilot/copilot-coding-agent#_prerequisites

### Agent Mode vs Coding Agent

| Aspect | Agent Mode | Coding Agent |
|--------|-----------|--------------|
| **Location** | Works inside IDE | Works inside GitHub Platform |
| **Interaction** | Real-time collaborator | Picks up issues assigned |
| **Workflow** | Iterates on codes, run test | Write codes, passes test and open PR |
| **Canvas** | Developer Canvas: VS Code | GitHub.com |

### Coding Agent Capabilities

**Agentic capability in GitHub to enhance team productivity like an AI teammate**

#### Key Features

- Assign issues to GitHub Copilot and get back pull requests, automatically validated with tests and linters
- Stay in control by working with Copilot and iterating through pull request reviews
- Tailor to your needs by customizing its dev environment, adding custom instructions, and MCP servers

#### Use Cases

| Use Case | Description |
|----------|-------------|
| **Adding new features** | Accelerate your Lead Time delegating the code start for a new feature to Agent Mode |
| **Addressing tech debt** | Automate technical debt reduction |
| **Fixing bugs** | Automate bug fixes |
| **Updating configuration** | Delegate configuration changes to agents |

### Introducing /assign Copilot Coding Agent

**Three-step workflow:**

1. **Give Copilot a task** - Assign work to /assign Copilot
2. **Track the agent's progress** - Monitor in real-time
3. **Review the agent's work** - Review pull requests before merge

**Ways to Assign Work:**

- From GitHub.com
- From GitHub Mobile
- From the GitHub CLI
- Ad hoc in Copilot Chat

### Getting the Most Out of / Copilot Coding Agent

**Three key practices:**

1. **Clear and well-scoped issues** - Provide clear context and boundaries
2. **Provide context with Custom instructions** - Guide the agent with AGENTS.md
3. **Customize the dev environment** - Set up tools and dependencies

### The Agent Includes Safeguards

**Access Control:**

- Access limited to read-only, plus pushing to own branch
- Network firewalls with restrictive defaults
- Review agent's work before Actions workflows run
- Assigner cannot approve Copilot-created PRs

**Execution Environment:**

- The agent runs in GitHub Actions
- Validate code outside the developer's environment
- Safe, secure and ephemeral compute environment
- Customizable with your project's dependencies

### Code Generation Scope and Frequency

| Aspect | Completions | Chat/Edits | Agent Mode | Copilot Coding Agent |
|--------|------------|-----------|-----------|---------------------|
| **Scope of Changes** | Next Few Lines | Complete tasks | Entire issues | Entire issues |
| **Frequency of Interaction** | Milliseconds | Seconds | Minutes | Tens of minutes |
| **Inner/Outer Loop** | Inner Loop | Inner Loop | Inner Loop | Outer Loop |
| **Developer Canvas** | VS Code (Editor) | VS Code (Chat) | VS Code (Chat) | GitHub.com |

### Tips for Using Copilot Coding Agent

#### Custom Instructions with AGENTS.md

**AGENTS.md Support:**

With custom instructions, you can guide Copilot on how to:
- Understand your project
- Build, test, and validate changes

**Copilot coding agent now supports AGENTS.md custom instructions.**

**File Structure:**

- Create a single AGENTS.md file in the root of your repository
- Also create nested AGENTS.md files which apply to specific parts of your project
- Alongside AGENTS.md, the agent continues to support GitHub's:
  - .github/copilotinstructions.md
  - .github/instructions/**.instructions.md

**AGENTS.md is now supported in VS Code!**

If you haven't heard of it yet, it's a common format supported by many coding agents to provide agent-specific instructions for working with repos.

This means:
- If you're working on the same repo with multiple collaborators
- Or if you yourself use multiple coding agents
- All your favorite coding agents can consult the same AGENTS.md file

**Supported Agents:** CLAUDE.md and GEMINI.md too

This means more flexibility and more control over how autonomous coding agents collaborate with you.

Learn more: https://msft.it/6048scj3j

#### Configure MCP Servers

**Provide Copilot access to more tools:**

- Store tokens using environment secrets
- See tool calls in the session output

### GitHub CLI Custom Agents

Enable custom agents for the CLI interface.

---

## Model Context Protocol & A2A

### Overview

The Model Context Protocol (MCP) enables agents to:

- Access external context and tools
- Integrate with various platforms and services
- Standardize agent-to-agent (A2A) communication

### MCP Servers

MCP Servers provide:

- Access to additional context and tools
- Security through token management
- Visibility into tool calls

### A2A (Agent-to-Agent) Communication

A2A protocols enable:

- Multiple agents to coordinate
- Sharing of context and results
- Orchestration of complex workflows

---

## App Modernization with AI

### Modernization Approach

**Key Principles:**

- Identify modernization opportunities using AI analysis
- Build out applications in AKS and App Services
- Leverage AI Foundry for managing AI services
- Integrate across Azure services seamlessly

### Developer Workflow

1. **Plan & Analyze** - Use AI to identify modernization paths
2. **Build** - Use GitHub Copilot and agents for accelerated development
3. **Test** - Automated testing with AI agents
4. **Deploy** - AKS and App Services deployment
5. **Monitor** - SRE Agent for production monitoring

---

## Azure SRE Agent

### Purpose

The SRE (Site Reliability Engineering) Agent automates incident response and monitoring, creating GitHub Issues and collaborating with Copilot's coding agent to fix problems.

### Capabilities

**Issues Identification:**
- Identify problems in Azure services
- Self-healing of issues

**Collaboration:**
- Create GitHub Issues for identified problems
- Collaborate with Coding Agent for fixes

**Integration:**
- Works with GitHub ecosystem
- Integrates with Azure monitoring

---

## Spec-Kit & Spec-Driven Development

### Spec-Kit Overview

Spec-Kit is a framework for **Spec-Driven Development (SDD)** - writing great specifications first.

### Spec-Driven Development Process

**Core Concept:** Write the specification before writing the code.

**Benefits:**

- Clear requirements before development
- Better code quality
- Faster development cycles
- Easier collaboration

### Integration with Agents

- Copilot agents use specifications to understand requirements
- Coding agents generate code from specifications
- Automated testing validates against specs

---

## Shift Left Security

### Definition

"Shift Left" security means integrating security practices early in the development lifecycle, rather than as a post-release activity.

### Practices

#### Code-Level Security

- Secure coding suggestions
- Static analysis of code
- Vulnerability detection during development

#### GitHub Advanced Security (GHAS)

- Code scanning
- Dependency scanning
- Secret scanning

#### Defender for Cloud Integration

- Identify vulnerabilities from code-to-cloud context
- Prioritized remediation
- Agentic remediation suggestions

### AI-Powered Security

#### Every Role, Every Process, Every App

**Secure apps with AI:**
- Code security analysis
- Dependency vulnerability scanning
- Secret detection

**Build secure AI apps:**
- Model security
- Data security
- AI threat protection

### AI Threats in LLM Security

#### Common LLM Jailbreaks

**Skeleton Key Attack:**
- Attempts to override safety guardrails
- Uses misleading context

**Crescendo Attack:**
- Gradual prompt manipulation
- Builds toward harmful requests

**Context Compliance Attack:**
- Exploits context windows
- Uses embedded instructions

### Azure AI Content Safety

Drive innovation with built-in safety:

- Content filtering
- Prompt injection detection
- Response safety validation

---

## Three Horizons Platform

### Overview

The Three Horizons model organizes work into three strategic timeframes:

1. **Horizon 1: Core Business** - Maintain current operations
2. **Horizon 2: Emerging Opportunities** - Build new capabilities
3. **Horizon 3: Future Innovation** - Explore new markets

### Platform Integration

Microsoft and GitHub provide:

- Tools for Horizon 1 (operational efficiency)
- Tools for Horizon 2 (innovation acceleration)
- Tools for Horizon 3 (future exploration)

---

## Customer Stories & Use Cases

### GitHub Copilot Use Cases by Persona

#### Software Developer

- **Code Completion & Suggestion** - Autocompletes functions, reducing manual typing
- **Boilerplate Generation** - Writes repetitive code structures like CRUD operations
- **Multi-Language Support** - Assists in various programming languages
- **Code Refactoring** - Suggests improvements for cleaner, more efficient code
- **Debugging Assistance** - Identifies potential bugs and offers fixes
- **API Integration** - Generates code for integrating APIs seamlessly
- **Unit Test Generation** - Writes test cases automatically
- **Documentation Assistance** - Generates comments and documentation

#### Software Tester / QA Engineer

- **Automated Test Case Generation** - Creates unit and integration tests
- **Edge Case Suggestions** - Identifies untested scenarios
- **Test Data Generation** - Produces realistic test data
- **Bug Reproduction Assistance** - Helps replicate issues with generated test scripts
- **Mock Data & Stubbing** - Automates mock object creation
- **Regression Test Writing** - Suggests regression tests based on code changes
- **Code Coverage Improvement** - Highlights untested areas of code
- **Automation Scripting** - Generates Selenium, Cypress, or Playwright test scripts

#### Database Administrator (DBA)

- **SQL Query Optimization** - Suggests more efficient queries
- **Schema Design Assistance** - Helps create optimal table structures
- **Stored Procedure Generation** - Automates stored procedure writing
- **Indexing Recommendations** - Suggests indexes for performance improvement
- **Data Migration Assistance** - Generates scripts for moving data efficiently
- **Backup & Recovery Scripting** - Automates backup and restore scripts
- **Query Debugging & Error Fixing** - Identifies syntax errors and suggests corrections
- **Data Analysis Queries** - Generates queries for data analysis

#### DevOps / IT Ops Engineer

- **Infrastructure as Code (IaC)** - Generates Terraform, Bicep, or CloudFormation scripts
- **CI/CD Pipeline Automation** - Suggests YAML configurations for GitHub Actions or pipelines
- **Log Parsing & Analysis** - Assists in writing log analysis scripts
- **Containerization & Orchestration** - Generates Dockerfiles and Kubernetes manifests
- **System Monitoring** - Automates creation of monitoring scripts
- **Incident Response Automation** - Assists in automating system recovery actions
- **Network & Security Configuration** - Suggests secure configurations for cloud services

#### Security Engineer

- **Secure Coding Suggestions** - Identifies and mitigates security vulnerabilities
- **Threat Modeling Assistance** - Helps define security risks in code
- **Security Policy Enforcement** - Generates security compliance scripts
- **Automated Penetration Testing** - Assists in writing security testing scripts
- **Log Analysis for Threat Detection** - Automates log parsing for security insights
- **IAM & Access Control Configuration** - Generates secure IAM policies
- **Encryption & Hashing Guidance** - Suggests best practices for cryptographic implementations

### Foundational Skills for All Personas

1. **Code Completion** - Speeds up coding by suggesting entire lines or blocks of code based on context
2. **Code Refactoring & Optimization** - Improves existing code for better efficiency, readability, and maintainability
3. **Documentation & Comment Generation** - Automatically generates document files and comments to enhance code clarity
4. **Test Generation** - Writes test cases for code, reducing manual effort in test-driven development
5. **Bug Fixing & Debugging Assistance** - Helps identify and fix errors quickly with AI-driven suggestions
6. **Code Conversion** - Translates code from one programming language to another
7. **Infrastructure as Code & Automation** - Helps automate infrastructure & CI/CD with YAML, Docker, Terraform, and more
8. **Copilot in the CLI** - Generate Bash, Git, or GitHub scripts to automate tasks
9. **SQL Query Optimization** - Assist with writing and improving SQL queries for many DB engines
10. **Learning & Skill Development** - Acts as a mentor, helping developers understand best practices, existing code or concepts

---

## Additional Integrations & Workflows

### Microsoft 365 Integration

**M365 Researcher Agent:**
- Extracts information from Teams meetings
- Creates specifications from transcripts
- Generates BRD/FRD documents

### Azure Foundry Integration

**AI Service Management:**
- Manage AI models and services
- Fine-tune models
- Deploy AI applications at scale

### GitHub + Azure DevOps

**Bidirectional Integration:**
- Sync work items between platforms
- Coordinate builds and releases
- Unified monitoring and reporting

### Broader Ecosystem

**Third-party Integrations:**
- Lambdatest
- HyperExecute
- KaneAI
- Agents for testing and automation

---

## Key Takeaways

### AI-Native Software Development

1. **Agents are game-changers** - AI agents operate as team members, not just tools
2. **Agentic DevOps transforms the lifecycle** - Every stage benefits from intelligent automation
3. **Security must be first-class** - Shift left and build secure AI applications
4. **Developer experience is critical** - AI should enhance creativity, not replace developers
5. **Platform approach wins** - Integrated platforms (GitHub + Azure) provide better outcomes

### Action Items

- **Get started with GitHub Copilot** - Explore code completion and chat modes
- **Learn Agent patterns** - Understand how to design and deploy agents
- **Implement Spec-Driven Development** - Write specifications before code
- **Adopt Agentic DevOps practices** - Integrate agents into your SDLC
- **Secure your AI apps** - Implement Shift Left security principles
- **Leverage the ecosystem** - Use MCP servers and integrations

---

## Contact & Resources

**Presented by:**
- Paula Silva
- Software Engineer, Global Black Belt
- Latam Leader at Microsoft Americas
- @paulanunes85 | @paulasilvatech
- paulasilva@microsoft.com

**Learning Resources:**

- GitHub Copilot Fundamentals Training: aka.ms/GitHubCopilotFundamentals
- VS Code Copilot Documentation: https://code.visualstudio.com/docs/copilot/
- Custom Instructions Guide: https://msft.it/6048scj3j
- Claude Code Issue on AGENTS.md: https://github.com/anthropics/claude-code/issues/6235

---

*End of Document*
