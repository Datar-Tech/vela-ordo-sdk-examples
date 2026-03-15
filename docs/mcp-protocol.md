# MCP Protocol — Deep Dive

## What is MCP?

**Model Context Protocol (MCP)** is an open standard that enables AI models (like ChatGPT or Claude) to connect to external tools, data sources, and services in a standardized way.

Think of MCP as the "USB standard" for AI integrations: instead of each AI platform building custom connectors to every tool, MCP defines a universal interface so any MCP-compatible AI client can connect to any MCP server.

MCP was introduced by Anthropic and has been adopted by OpenAI (ChatGPT), Cursor, and other major AI platforms.

---

## How Vela Ordo Implements MCP

Vela Ordo runs a fully managed MCP Server that exposes all your agents as callable tools:

```
ChatGPT / Claude / Cursor
        │
        │  MCP (HTTP + SSE)
        ▼
https://mcp.velaordo.com/mcp
        │
        │  Routes to your agent
        ▼
  Your Vela Ordo Agent
  (gpt-4o + your tools + your prompt)
```

When you type `@MyAgent` in ChatGPT, ChatGPT calls the MCP server, which routes the request to your agent, executes it with the configured tools, and returns the response.

---

## MCP Server URL

| Property | Value |
|----------|-------|
| **URL** | `https://mcp.velaordo.com/mcp` |
| **Protocol** | HTTP with Server-Sent Events (SSE) |
| **Transport** | Streamable HTTP (MCP 2025-03 spec) |
| **Auth** | OAuth 2.0 |

---

## Authentication Flow

Vela Ordo uses **OAuth 2.0** for MCP authentication:

```
1. User adds https://mcp.velaordo.com/mcp to ChatGPT
2. ChatGPT redirects to Vela Ordo OAuth page
3. User logs in and clicks "Authorize"
4. OAuth token issued — stored by ChatGPT
5. All subsequent MCP requests include the token
6. Vela Ordo identifies the user and serves their agents
```

The token is scoped to your Vela Ordo account, so ChatGPT can only access your own agents.

---

## Compatible MCP Clients

| Client | Support | Notes |
|--------|---------|-------|
| **ChatGPT** | Full | Settings → Apps & Connectors → Developer Mode |
| **Claude Desktop** | Full | Add to `claude_desktop_config.json` |
| **Cursor** | Full | Settings → MCP → Add Server |
| **Windsurf** | Full | MCP panel in settings |
| **Continue.dev** | Full | `config.json` mcpServers section |
| **Custom client** | Full | Any client implementing MCP spec |

---

## Testing Your MCP Connection

### Using curl

```bash
# Check server is reachable
curl -I https://mcp.velaordo.com/mcp

# List available tools (requires auth token)
curl https://mcp.velaordo.com/mcp \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","method":"tools/list","id":1}'
```

### Using the MCP Inspector

```bash
npx @modelcontextprotocol/inspector https://mcp.velaordo.com/mcp
```

This opens a browser UI to browse and test all your agent tools.

---

## Adding to Claude Desktop

Add to `~/Library/Application Support/Claude/claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "vela-ordo": {
      "url": "https://mcp.velaordo.com/mcp",
      "transport": "http"
    }
  }
}
```

---

## Troubleshooting

| Issue | Cause | Fix |
|-------|-------|-----|
| `403 Forbidden` | Token expired or invalid | Re-authorize in ChatGPT settings |
| `404 Not Found` | Wrong URL | Use exactly `https://mcp.velaordo.com/mcp` |
| `502 Bad Gateway` | Agent not published | Set agent to Published in app.velaordo.com |
| Connection timeout | Network/firewall | Check that port 443 is open to `mcp.velaordo.com` |
| No tools returned | No agents published | Publish at least one agent first |
