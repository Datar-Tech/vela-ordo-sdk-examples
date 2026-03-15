# Vela Ordo — SDK Examples

![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)
![MCP Compatible](https://img.shields.io/badge/MCP-Compatible-green)
![ChatGPT](https://img.shields.io/badge/ChatGPT-Integration-74aa9c)

> **Connect your AI agents to ChatGPT in 60 seconds via MCP**

---

## What is Vela Ordo?

[Vela Ordo](https://www.velaordo.com) is an **Enterprise AI Agent Orchestration Platform** that lets you build, deploy, and manage AI agents — no code required.

Agents are connected to ChatGPT (and other AI clients) via the **Model Context Protocol (MCP)**, an open standard for linking AI models to external tools and data sources. Once connected, you summon your agents directly inside ChatGPT using `@AgentName`.

**Built by [DataR Technology Co., Ltd.](https://www.velaordo.com) — Taipei, Taiwan**

---

## Quick Connect Guide

Get your first agent running in ChatGPT in 5 steps:

| Step | Action |
|------|--------|
| **1** | Create your agent at [app.velaordo.com](https://app.velaordo.com) — 30 seconds, no code |
| **2** | In ChatGPT: go to **Settings → Apps & Connectors → Advanced Settings** |
| **3** | Enable **Developer Mode** |
| **4** | Click **Create** → paste the MCP Server URL: `https://mcp.velaordo.com/mcp` |
| **5** | Complete OAuth → use `@YourAgent` in any ChatGPT conversation |

---

## MCP Server Details

| Field | Value |
|-------|-------|
| **MCP Server URL** | `https://mcp.velaordo.com/mcp` |
| **Protocol** | Model Context Protocol (MCP) |
| **Authentication** | OAuth 2.0 |
| **Compatible with** | ChatGPT, Claude Desktop, Cursor, any MCP client |

---

## Examples

| # | Example | Description |
|---|---------|-------------|
| 01 | [Connect to ChatGPT](./examples/01-connect-to-chatgpt/) | Step-by-step guide with screenshots placeholders |
| 02 | [Create Agent via API](./examples/02-create-agent-via-api/) | Programmatically create agents (JS + Python) |
| 03 | [Multi-Agent Team](./examples/03-multi-agent-team/) | Build a team of 3 coordinated agents (JS + Python) |
| 04 | [Custom MCP Tools](./examples/04-custom-mcp-tools/) | Configure agents with specific tool sets |
| 05 | [Enterprise Integration](./examples/05-enterprise-integration/) | Multi-department org setup with SSO |

---

## Pricing

| Plan | Price | Agents | Features |
|------|-------|--------|----------|
| **Free** | $0/mo | 1 agent | Basic tools, MCP access, community support |
| **Pro** | $5/mo | 10 agents | All tools, team sharing, priority support |
| **Enterprise** | Custom | Unlimited | SSO/SAML, audit logs, SLA, dedicated support |

---

## Documentation

- [MCP Protocol Deep-Dive](./docs/mcp-protocol.md)
- [ChatGPT Setup Guide](./docs/chatgpt-setup.md)
- [REST API Reference](./docs/api-reference.md)
- [FAQ](./docs/faq.md)

---

## Links

[Website](https://www.velaordo.com) · [App](https://app.velaordo.com) · [GitHub Org](https://github.com/Datar-Tech) · [Hugging Face Space](https://huggingface.co/spaces/DataR-Tech/vela-ordo)

---

## License

MIT © 2026 [DataR Technology Co., Ltd.](https://www.velaordo.com)
