/**
 * Vela Ordo Example 03: Multi-Agent Travel Team
 *
 * Creates a team of 3 specialized agents:
 * - Weather Agent: real-time weather forecasts
 * - Attractions Agent: top sights and activities
 * - Food Agent: restaurant recommendations
 *
 * The team is accessible via ONE MCP endpoint in ChatGPT.
 * Ask once → all 3 agents respond in parallel → complete answer.
 *
 * MCP Server: https://mcp.velaordo.com/mcp
 * Docs: https://www.velaordo.com
 */

const VELA_ORDO_API = 'https://app.velaordo.com/api/v1';
const API_KEY = process.env.VELA_ORDO_API_KEY;

const headers = {
  'Authorization': `Bearer ${API_KEY}`,
  'Content-Type': 'application/json',
};

// ─────────────────────────────────────────────
// Step 1: Define the 3 specialized agents
// ─────────────────────────────────────────────
const agentDefinitions = [
  {
    name: 'WeatherAgent',
    description: 'Real-time weather forecasts for any destination',
    model: 'gpt-4o',
    systemPrompt: `You are a weather specialist. Provide accurate, up-to-date weather
forecasts for any city or region. Include temperature, precipitation,
wind, and packing recommendations.`,
    tools: ['weather_api', 'web_search'],
    isPublished: true,
  },
  {
    name: 'AttractionsAgent',
    description: 'Top sights, activities, and hidden gems at any destination',
    model: 'gpt-4o',
    systemPrompt: `You are a travel expert specializing in attractions and activities.
Recommend must-see sights, local experiences, and hidden gems.
Tailor suggestions to the traveler's interests and trip duration.`,
    tools: ['web_search', 'database_query'],
    isPublished: true,
  },
  {
    name: 'FoodAgent',
    description: 'Restaurant recommendations and local food guides',
    model: 'gpt-4o',
    systemPrompt: `You are a culinary travel guide. Recommend the best restaurants,
street food, local specialties, and food experiences. Include price
range, must-order dishes, and reservation tips.`,
    tools: ['web_search', 'database_query'],
    isPublished: true,
  },
];

// ─────────────────────────────────────────────
// Step 2: Create all 3 agents in parallel
// ─────────────────────────────────────────────
async function createAgent(definition) {
  const response = await fetch(`${VELA_ORDO_API}/agents`, {
    method: 'POST',
    headers,
    body: JSON.stringify(definition),
  });
  const agent = await response.json();
  console.log(`✅ Created: ${agent.name} (${agent.id})`);
  return agent;
}

// ─────────────────────────────────────────────
// Step 3: Assemble the team
// ─────────────────────────────────────────────
async function createTeam(agentIds) {
  const response = await fetch(`${VELA_ORDO_API}/teams`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      name: 'TravelTeam',
      description: 'Complete travel planning: weather, attractions, and food',
      agentIds,
      orchestration: 'parallel', // All 3 respond simultaneously
      isPublished: true,
    }),
  });
  const team = await response.json();
  console.log(`✅ Team created: ${team.name} (${team.id})`);
  return team;
}

// ─────────────────────────────────────────────
// Main
// ─────────────────────────────────────────────
async function main() {
  if (!API_KEY) {
    console.error('❌ Missing VELA_ORDO_API_KEY environment variable');
    process.exit(1);
  }

  console.log('🚀 Creating Travel Team agents...\n');

  // Create all 3 agents in parallel
  const agents = await Promise.all(agentDefinitions.map(createAgent));
  const agentIds = agents.map((a) => a.id);

  // Assemble them into a team
  const team = await createTeam(agentIds);

  console.log('\n📋 Your Travel Team is ready:');
  console.log('──────────────────────────────────────');
  agents.forEach((a) => console.log(`  @${a.name}  →  ${a.description}`));
  console.log('──────────────────────────────────────');
  console.log(`Team MCP Endpoint: https://mcp.velaordo.com/mcp`);
  console.log('\n💬 Try in ChatGPT:');
  console.log('  @TravelTeam Plan my trip to Tokyo next week');
  console.log('\nAll 3 agents respond in parallel with a unified answer! 🌏');
}

main().catch(console.error);
