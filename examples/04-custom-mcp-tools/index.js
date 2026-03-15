/**
 * Vela Ordo Example 04: Custom MCP Tools
 *
 * Shows how to configure agents with specific tool combinations.
 * Different tool sets create entirely different agent capabilities —
 * all accessible via the same MCP Server URL.
 *
 * Available tools:
 *   web_search      — live web search
 *   weather_api     — real-time weather data
 *   calendar        — read/write calendar events
 *   email_draft     — compose and send emails
 *   database_query  — query connected databases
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
// Tool combinations and what they unlock
// ─────────────────────────────────────────────

const agentProfiles = [
  {
    name: 'ResearchAgent',
    description: 'Deep web research and summarization',
    tools: ['web_search'],
    // With web_search: can browse the internet, find articles,
    // summarize findings, check facts, and provide citations.
    example: '@ResearchAgent What are the latest AI agent frameworks in 2026?',
  },
  {
    name: 'TravelPlannerAgent',
    description: 'Complete travel planning with weather and calendar',
    tools: ['web_search', 'weather_api', 'calendar'],
    // With web_search + weather_api + calendar: can research destinations,
    // check forecast for travel dates, and block calendar events.
    example: '@TravelPlannerAgent Book a 3-day Tokyo trip next month on my calendar',
  },
  {
    name: 'ExecutiveAssistantAgent',
    description: 'Email drafting, scheduling, and data lookup',
    tools: ['email_draft', 'calendar', 'database_query'],
    // With email_draft + calendar + database_query: can compose emails,
    // schedule meetings, and pull CRM/internal data to personalize messages.
    example: '@ExecutiveAssistantAgent Draft a follow-up email to our Q1 leads',
  },
  {
    name: 'AnalyticsAgent',
    description: 'Data analysis and reporting from connected databases',
    tools: ['database_query', 'web_search'],
    // With database_query + web_search: can run SQL-like queries on
    // connected data sources and enrich results with external context.
    example: '@AnalyticsAgent Show me last month revenue broken down by region',
  },
  {
    name: 'OmnibotAgent',
    description: 'Full-stack assistant with all tools enabled',
    tools: ['web_search', 'weather_api', 'calendar', 'email_draft', 'database_query'],
    // All tools: the most capable configuration. Good for power users
    // who want one agent that can handle anything.
    example: '@OmnibotAgent Research competitors, draft a report, and email it to the team',
  },
];

// ─────────────────────────────────────────────
// Create all agent profiles
// ─────────────────────────────────────────────
async function createAgentWithTools(profile) {
  const response = await fetch(`${VELA_ORDO_API}/agents`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      name: profile.name,
      description: profile.description,
      model: 'gpt-4o',
      systemPrompt: `You are ${profile.name}. ${profile.description}.
Use your available tools effectively to provide accurate, helpful responses.`,
      tools: profile.tools,
      isPublished: true,
    }),
  });

  const agent = await response.json();
  return { ...agent, example: profile.example };
}

// ─────────────────────────────────────────────
// Main
// ─────────────────────────────────────────────
async function main() {
  if (!API_KEY) {
    console.error('❌ Missing VELA_ORDO_API_KEY environment variable');
    process.exit(1);
  }

  console.log('🔧 Creating agents with custom tool configurations...\n');

  const agents = await Promise.all(agentProfiles.map(createAgentWithTools));

  console.log('\n📋 Agents created — all reachable via one MCP URL:');
  console.log('──────────────────────────────────────────────────────────');
  agents.forEach((agent) => {
    const profile = agentProfiles.find((p) => p.name === agent.name);
    console.log(`\n  ${agent.name}`);
    console.log(`    Tools:   ${profile.tools.join(', ')}`);
    console.log(`    Try:     ${agent.example}`);
  });

  console.log('\n──────────────────────────────────────────────────────────');
  console.log('All agents share the same MCP endpoint:');
  console.log('  https://mcp.velaordo.com/mcp');
  console.log('\nVela Ordo routes each @mention to the correct agent automatically.');
}

main().catch(console.error);
