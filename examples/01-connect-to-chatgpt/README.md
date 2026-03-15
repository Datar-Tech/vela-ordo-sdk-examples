# Example 01: Connect to ChatGPT via MCP

This guide walks you through connecting your Vela Ordo agent to ChatGPT using the MCP Server.

**MCP Server URL:** `https://mcp.velaordo.com/mcp`

---

## Prerequisites

- A Vela Ordo account — [sign up free at app.velaordo.com](https://app.velaordo.com)
- A ChatGPT account (Plus or higher recommended)

---

## Step 1: Create Your Agent

1. Go to [app.velaordo.com](https://app.velaordo.com) and log in
2. Click **New Agent**
3. Give your agent a name (e.g. `MyAssistant`) and description
4. Choose a base model and configure your system prompt
5. Click **Save** — your agent is live

> Screenshot placeholder: `./screenshots/01-create-agent.png`

---

## Step 2: Open ChatGPT Settings

1. Open [chat.openai.com](https://chat.openai.com) and log in
2. Click your profile icon in the top-right corner
3. Select **Settings**

> Screenshot placeholder: `./screenshots/02-chatgpt-settings.png`

---

## Step 3: Navigate to Apps & Connectors

1. In Settings, click **Apps & Connectors**
2. Scroll down to **Advanced Settings**
3. Click to expand the Advanced Settings section

> Screenshot placeholder: `./screenshots/03-apps-connectors.png`

---

## Step 4: Enable Developer Mode

1. Toggle **Developer Mode** to **ON**
2. A new section called **MCP Servers** will appear

> Screenshot placeholder: `./screenshots/04-developer-mode.png`

---

## Step 5: Add the Vela Ordo MCP Server

1. Click **Create** (or **Add MCP Server**)
2. In the URL field, paste:
   ```
   https://mcp.velaordo.com/mcp
   ```
3. Give it a name like `Vela Ordo`
4. Click **Save**

> Screenshot placeholder: `./screenshots/05-add-mcp-url.png`

---

## Step 6: Complete OAuth Authorization

1. ChatGPT will redirect you to the Vela Ordo authorization page
2. Log in with your Vela Ordo credentials
3. Click **Authorize** to grant ChatGPT access to your agents
4. You'll be redirected back to ChatGPT — you should see a green checkmark

> Screenshot placeholder: `./screenshots/06-oauth-authorize.png`

---

## Step 7: Use Your Agent in ChatGPT

In any ChatGPT conversation, type `@` and your agent name will appear:

```
@MyAssistant Can you help me draft a project proposal?
```

Your agent will respond using its configured AI capabilities, tools, and knowledge base.

> Screenshot placeholder: `./screenshots/07-use-agent.png`

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "MCP Server not found" | Verify the URL is exactly `https://mcp.velaordo.com/mcp` (no trailing slash) |
| OAuth fails / redirect error | Make sure you're logged into the correct Vela Ordo account |
| Agent not appearing after `@` | Wait 30 seconds and refresh the ChatGPT page |
| Developer Mode not visible | Ensure you have a ChatGPT Plus subscription or higher |
| Agent returns no response | Check that your agent is published (not in Draft) in app.velaordo.com |
| Connection times out | Check your network; try disabling VPN if active |

---

## Next Steps

- [Example 02: Create an Agent via API](../02-create-agent-via-api/)
- [Example 03: Multi-Agent Team](../03-multi-agent-team/)
- [Full ChatGPT Setup Docs](../../docs/chatgpt-setup.md)
