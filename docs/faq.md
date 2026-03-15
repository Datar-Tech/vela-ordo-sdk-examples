# Frequently Asked Questions

---

**Q: What is the MCP Server URL?**

A: `https://mcp.velaordo.com/mcp` — this is the URL you paste into ChatGPT (or any MCP client) to connect your Vela Ordo agents.

---

**Q: Which AI platforms support MCP?**

A: Any platform that implements the Model Context Protocol. Current compatible clients include:
- ChatGPT (Plus and above)
- Claude Desktop
- Cursor
- Windsurf
- Continue.dev
- Any custom client using the MCP SDK

---

**Q: Do I need to write any code?**

A: No. You can create and publish agents entirely through the visual interface at [app.velaordo.com](https://app.velaordo.com). The code examples in this repo are for developers who want to automate agent creation via the REST API.

---

**Q: How many agents can I create?**

A: It depends on your plan:
- **Free:** 1 agent
- **Pro ($5/mo):** 10 agents
- **Enterprise:** Unlimited

---

**Q: Is my data secure?**

A: Yes. Vela Ordo is designed for enterprise security:
- SOC 2 Type II certified
- ISO 27001 compliant
- End-to-end encryption for all data in transit and at rest
- No training on your data — your prompts and agent conversations are private
- EU/US data residency options available on Enterprise

---

**Q: What is the difference between an agent and a team?**

A: An **agent** is a single AI with its own system prompt, model, and tools. A **team** is a group of agents that work together — when you query a team, all agents respond in parallel and their answers are combined into one unified response.

---

**Q: Can I use my own OpenAI API key?**

A: Enterprise plans support BYOK (Bring Your Own Key), letting you connect your own OpenAI or Anthropic API keys for billing and data control purposes.

---

**Q: How does OAuth work with MCP?**

A: When you add `https://mcp.velaordo.com/mcp` to ChatGPT, ChatGPT initiates an OAuth 2.0 flow. You log in to Vela Ordo and authorize ChatGPT to access your agents. ChatGPT stores the token and uses it for all subsequent MCP requests — you don't need to re-authenticate unless the token expires.

---

**Q: Can multiple people in my team use the same agents?**

A: Yes. On Pro and Enterprise plans, you can share agents within a workspace. Team members connect using their own Vela Ordo accounts and see the shared agents via `@mention`.

---

**Q: What tools are available for agents?**

A: Current built-in tools include:
- `web_search` — live internet search
- `weather_api` — real-time weather data
- `calendar` — read/write calendar events
- `email_draft` — compose and send emails
- `database_query` — query connected databases

Enterprise plans support custom tool integrations via webhook.

---

**Q: What AI models are supported?**

A: Vela Ordo supports:
- OpenAI: `gpt-4o`, `gpt-4o-mini`, `gpt-4-turbo`
- Anthropic: `claude-sonnet-4-6`, `claude-haiku-4-5`
- More models added regularly

---

**Q: What happens if my agent is in "Draft" status?**

A: Draft agents are not accessible via MCP. You must publish an agent (toggle it to Published in the app) before it can be called from ChatGPT or any MCP client.

---

**Q: Is there a rate limit on the MCP Server?**

A: Yes. Limits by plan:
- **Free:** 100 calls/day
- **Pro:** 10,000 calls/day
- **Enterprise:** Custom (contact sales)

---

**Q: How do I get support?**

A:
- **Documentation:** [velaordo.com/docs](https://www.velaordo.com/docs)
- **Email:** support@velaordo.com
- **Enterprise SLA:** Available on Enterprise plan

---

**Q: Where can I report a bug or request a feature?**

A: Open an issue on [GitHub](https://github.com/Datar-Tech/vela-ordo-sdk-examples/issues) or email support@velaordo.com.
