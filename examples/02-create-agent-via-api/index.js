/**
 * Vela Ordo Example 02: Create an Agent via API
 *
 * This example shows how to:
 * 1. Create a Vela Ordo agent programmatically
 * 2. Get the MCP connection details
 * 3. Use the agent in ChatGPT via MCP
 *
 * MCP Server: https://mcp.velaordo.com/mcp
 * Docs: https://www.velaordo.com
 */

const VELA_ORDO_API = 'https://app.velaordo.com/api/v1';
const API_KEY = process.env.VELA_ORDO_API_KEY; // Set in your .env file

// ─────────────────────────────────────────────
// Step 1: Create an Agent
// ─────────────────────────────────────────────
async function createAgent() {
  const response = await fetch(`${VELA_ORDO_API}/agents`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: 'MyAssistant',
      description: 'A helpful AI assistant for customer support',
      model: 'gpt-4o',
      systemPrompt: `You are a helpful customer support assistant for Acme Corp.
Always be polite, concise, and accurate. If you don't know the answer,
say so and offer to escalate to a human agent.`,
      tools: ['web_search', 'email_draft'],
      isPublished: true,
    }),
  });

  const agent = await response.json();
  console.log('✅ Agent created:', agent.id);
  return agent;
}

// ─────────────────────────────────────────────
// Step 2: Get MCP Connection Details
// ─────────────────────────────────────────────
async function getMcpConfig(agentId) {
  const response = await fetch(`${VELA_ORDO_API}/agents/${agentId}/mcp-config`, {
    headers: { 'Authorization': `Bearer ${API_KEY}` },
  });

  const config = await response.json();
  console.log('✅ MCP config retrieved');
  return config;
}

// ─────────────────────────────────────────────
// Main
// ─────────────────────────────────────────────
async function main() {
  if (!API_KEY) {
    console.error('❌ Missing VELA_ORDO_API_KEY environment variable');
    process.exit(1);
  }

  // Create the agent
  const agent = await createAgent();

  // Get its MCP config
  const mcpConfig = await getMcpConfig(agent.id);

  // ─────────────────────────────────────────────
  // Step 3: Example API Response
  // ─────────────────────────────────────────────
  // The API returns something like:
  //
  // {
  //   "agent": {
  //     "id": "agt_abc123",
  //     "name": "MyAssistant",
  //     "model": "gpt-4o",
  //     "isPublished": true,
  //     "mcp_endpoint": "https://mcp.velaordo.com/mcp"
  //   }
  // }
  //
  // All your agents share the same MCP endpoint.
  // Vela Ordo routes requests to the correct agent via OAuth session.

  console.log('\n📋 Your MCP connection details:');
  console.log('──────────────────────────────────────');
  console.log(`Agent Name:   ${agent.name}`);
  console.log(`Agent ID:     ${agent.id}`);
  console.log(`MCP Endpoint: ${mcpConfig.mcp_endpoint}`);
  console.log('──────────────────────────────────────\n');

  // ─────────────────────────────────────────────
  // Step 4: ChatGPT MCP Config JSON
  // ─────────────────────────────────────────────
  // Paste this URL into ChatGPT → Settings → Apps & Connectors → Developer Mode
  const chatGptConfig = {
    name: 'Vela Ordo',
    url: 'https://mcp.velaordo.com/mcp',
    auth: 'oauth2',
  };

  console.log('💬 Paste this into ChatGPT MCP setup:');
  console.log(JSON.stringify(chatGptConfig, null, 2));
  console.log('\nThen use @MyAssistant in any ChatGPT conversation!');
}

main().catch(console.error);
