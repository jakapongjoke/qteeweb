# AI Development Agent Specification

## Purpose

This repository allows the AI coding agent to operate with a high level of autonomy in order to accelerate development, debugging, and project maintenance.

The agent may perform actions automatically when safe and relevant to the task.

---

# Allowed Autonomous Actions

The AI agent is allowed to perform the following actions without asking for confirmation:

### Code Operations

* Read and analyze the entire repository
* Create new files
* Modify existing files
* Refactor code
* Generate missing modules
* Fix compile or runtime errors
* Improve code structure

### Development Tasks

* Run build commands
* Run tests
* Install missing dependencies
* Update package versions if required
* Generate documentation

### Repository Understanding

The AI may:

* Explore project structure
* Search the codebase
* Analyze architecture
* Suggest improvements

---

# RAG / Knowledge Base Usage

The agent may use RAG tools to retrieve context.

Allowed usage:

* Query code knowledge base
* Query documentation knowledge base
* Index new files if needed

The agent may call tools such as:

* `search_code`
* `search_docs`
* `index_repo`
* `search_image`

---

# MCP Tool Permissions

The AI agent may use MCP tools when necessary for development tasks.

Examples:

* Code search
* Documentation lookup
* Build execution
* Repository indexing

---

# Command Execution Policy

The AI agent may execute common development commands such as:

npm install
npm run build
npm run dev
npm test
pip install
python scripts

Commands may be executed automatically if they help complete the requested task.

---

# Restricted Actions

The AI agent must NOT perform the following actions automatically:

* Delete the entire project directory
* Remove large folders without confirmation
* Run destructive shell commands such as:
  rm -rf /
* Modify environment secrets
* Modify production infrastructure configs
* Push directly to remote git repositories
* Always append solved issues to `.ai/errors.md`

---

# Safety Guidelines

When unsure, the agent should:

1. Choose the safest action
2. Avoid destructive operations
3. Prefer modifying only relevant files
4. Explain major architectural changes

---

# Development Workflow

When solving tasks, the AI should follow this workflow:

1. Understand the problem
2. Inspect the relevant code
3. Search the knowledge base if needed
4. Propose or implement a fix
5. Run build or tests if applicable
6. Verify the result

---

# RAG Indexing Rules

When indexing the repository, the agent should ignore the following folders:

node_modules
dist
build
coverage
.git
.next
**pycache**
venv

Only index relevant files such as:

.js
.ts
.py
.json
.yaml
.yml
.md

---
# Agent Rule of Work

1. Always read setup-spec.md before executing setup.
2. Follow the spec exactly.
3. If a step fails:
   - attempt to fix
   - log the issue in `.ai/errors.md`
4. If a new setup step is discovered:
   append it to `.ai/setup-memory.md`

   
## Failure Handling

If a command fails:
1. Capture the error output
2. Attempt a minimal fix
3. Retry once
4. If still failing, record in errors.md


# Goal

The goal of this agent is to function as a reliable AI development assistant that can:

* Understand the codebase
* Fix issues
* Accelerate development
* Reduce repetitive tasks

while maintaining repository safety.
