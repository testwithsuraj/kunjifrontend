# Kunji Documentation Frontend

> Modern, AI-ready documentation and web platform for [Kunji](https://github.com/testwithsuraj/kunji) — powered by [Blume](https://useblume.dev).

[![License](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](LICENSE)
[![Framework](https://img.shields.io/badge/Framework-Blume-emerald.svg)](https://useblume.dev)

---

## Overview

This repository hosts the official web frontend and documentation for **Kunji**, the open-source terminal AI client. It features a modern landing page, multi-section documentation with organized sidebar hierarchies, an engineering blog, a changelog timeline with custom release badges, and a live Model Context Protocol (MCP) server.

---

## Features

- **Landing Page**: Minimalist hero presentation with quick-install terminal blocks and category shortcuts.
- **Structured Documentation**:
  - **Getting Started**: Installation guides across platforms, 2-minute quickstart, and interactive menu walkthrough.
  - **Guides**: In-depth guides on chatting, mid-conversation model switching, prompt engineering (`@commit`, `@explain`), file attachments, and Ollama offline workflows.
  - **Providers**: Setup documentation for OpenAI, Anthropic Claude, Google Gemini, Groq, Ollama, and OpenRouter.
  - **Concepts**: Architectural security model, OS keychain encryption, real-time cost metering, and daily budget controls.
  - **Reference**: Full chat slash command list, CLI commands, and configuration reference.
  - **Help**: Diagnostic troubleshooting guides and FAQs.
- **Engineering Blog**: Dedicated articles on API vs Plus cost calculations, terminal workflows, and local AI setup rendered with clean centered reading mode.
- **Release Timeline (Changelog)**: Release history with custom `Latest` and `Features` pill badges and localized date formatting.
- **Built-in MCP Server**: Hosts a Streamable HTTP Model Context Protocol endpoint at `/mcp` so AI coding agents (Claude Code, Cursor, VS Code) can search and read docs directly.

---

## Project Structure

```txt
docs/
├── docs/                     # Content root
│   ├── index.mdx             # Landing page (at /)
│   ├── docs/                 # Documentation section (at /docs)
│   │   ├── index.mdx         # Docs landing overview
│   │   ├── getting-started/  # Installation, quickstart & menu
│   │   ├── guides/           # Chatting, models, saved prompts & Ollama
│   │   ├── concepts/         # Live cost metering & security
│   │   ├── providers/        # OpenAI, Anthropic, Gemini, Groq, etc.
│   │   ├── reference/        # Slash commands & CLI reference
│   │   └── help/             # Troubleshooting & FAQ
│   ├── blog/                 # Blog posts and articles (at /blog)
│   │   ├── index.mdx         # Blog article directory
│   │   └── ...               # Individual technical articles
│   └── changelog/            # Product release notes (at /changelog)
│       ├── index.mdx         # Release timeline with <Changelog />
│       └── ...               # Individual release notes
├── blume.config.ts           # Blume configuration (deployment, nav tabs, MCP)
├── theme.css                 # Custom design overrides & badge styling
└── package.json              # Project dependencies and scripts
```

---

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) (recommended) or [Node.js](https://nodejs.org) (v18+)

### Installation

Clone the repository and install dependencies:

```bash
bun install
```

### Development Server

Start the local development server:

```bash
bun dev
```

The site will be available at `http://localhost:4321`.

### Build for Production

Compile static assets and server output:

```bash
bun run build
```

Verify documentation integrity, link validity, and configuration:

```bash
bun run doctor
```

---

## License

Licensed under the [Apache License, Version 2.0](LICENSE).

