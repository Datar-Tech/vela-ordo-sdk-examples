# ChatGPT Integration Guide

This guide covers everything you need to connect Vela Ordo to ChatGPT.

**MCP Server URL:** `https://mcp.velaordo.com/mcp`

---

## Requirements

- ChatGPT account (Plus or higher for MCP/Developer Mode)
- A Vela Ordo account with at least one published agent

---

## Setup Steps

### 1. Open ChatGPT Settings

Log in at [chat.openai.com](https://chat.openai.com), click your **profile icon** (top-right), then **Settings**.

### 2. Go to Apps & Connectors

In the left sidebar of Settings, click **Apps & Connectors**.

### 3. Enable Developer Mode

Scroll to **Advanced Settings** and toggle **Developer Mode** ON. A new **MCP Servers** section will appear.

### 4. Add the MCP Server

Click **Create** and fill in:

| Field | Value |
|-------|-------|
| Name | `Vela Ordo` (or any name you like) |
| URL | `https://mcp.velaordo.com/mcp` |

Click **Save**.

### 5. Complete OAuth

ChatGPT will redirect you to Vela Ordo's authorization page. Log in and click **Authorize**. You'll return to ChatGPT with a green connected status.

---

## Using Your Agents

In any ChatGPT conversation, type `@` to see available agents:

```
@MyAssistant Summarize the latest news on AI agents
```

```
@TravelTeam Plan a 5-day trip to Kyoto in April
```

```
@HR-Agent What is the company policy on remote work?
```

ChatGPT will call your agent via MCP and stream the response inline.

---

## Tips for Effective Prompting

- **Be specific with `@`**: Mention the agent at the start of your message so ChatGPT routes correctly
- **Chain agents**: You can use multiple agents in one conversation thread
- **Provide context**: Your agents remember conversation context within a session
- **Use natural language**: No special syntax needed — just talk to your agent

---

## Disconnecting

To remove the MCP connection:

1. Go to **Settings → Apps & Connectors**
2. Find `Vela Ordo` in your MCP Servers list
3. Click the **three-dot menu** → **Delete**

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Developer Mode not visible | Requires ChatGPT Plus or higher |
| Agent not appearing with `@` | Refresh the page; wait 30 seconds after setup |
| OAuth redirect fails | Ensure pop-ups are not blocked in your browser |
| "Unauthorized" error | Re-connect the MCP server (token may have expired) |
| Agent gives wrong answers | Review and update your agent's system prompt in app.velaordo.com |
