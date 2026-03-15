/**
 * Vela Ordo Example 05: Enterprise Multi-Department Setup
 *
 * Deploy AI agents across your entire organization:
 * @HR-Agent       → answers HR policy questions
 * @Finance-Agent  → handles expense reports and budgets
 * @IT-Support     → troubleshoots technical issues
 * @Legal-Agent    → reviews contracts and compliance
 *
 * All connected via: https://mcp.velaordo.com/mcp
 *
 * Docs: https://www.velaordo.com
 */

const VELA_ORDO_API = 'https://app.velaordo.com/api/v1';
const API_KEY = process.env.VELA_ORDO_API_KEY;

const headers = {
  'Authorization': `Bearer ${API_KEY}`,
  'Content-Type': 'application/json',
};

// ─────────────────────────────────────────────
// Department agent definitions
// ─────────────────────────────────────────────
const departmentAgents = [
  {
    name: 'HR-Agent',
    department: 'Human Resources',
    systemPrompt: `You are the HR AI assistant for Acme Corp. Answer questions about:
- Employee policies and handbook
- Benefits, PTO, and leave requests
- Onboarding and offboarding procedures
- Performance review processes
Always maintain confidentiality and refer complex HR issues to hr@acme.com.`,
    tools: ['database_query', 'email_draft'],
  },
  {
    name: 'Finance-Agent',
    department: 'Finance',
    systemPrompt: `You are the Finance AI assistant for Acme Corp. Help employees with:
- Expense report submission and approval status
- Budget inquiries by department
- Invoice processing questions
- Reimbursement policy
For approvals over $10,000, always route to finance@acme.com.`,
    tools: ['database_query', 'email_draft'],
  },
  {
    name: 'IT-Support',
    department: 'IT',
    systemPrompt: `You are the IT Support AI for Acme Corp. Help employees with:
- Password resets and account access
- Software installation requests
- VPN and remote work setup
- Hardware issues and ticket escalation
For critical outages, immediately escalate to it-oncall@acme.com.`,
    tools: ['database_query', 'email_draft', 'web_search'],
  },
  {
    name: 'Legal-Agent',
    department: 'Legal',
    systemPrompt: `You are the Legal AI assistant for Acme Corp. Assist with:
- Standard contract review checklists
- Compliance policy questions (GDPR, SOC2)
- NDA and vendor agreement FAQs
- Regulatory filing deadlines
IMPORTANT: Always remind users that this is for informational purposes only
and complex matters require review by legal@acme.com.`,
    tools: ['web_search', 'database_query'],
  },
];

// ─────────────────────────────────────────────
// Step 1: Create all department agents
// ─────────────────────────────────────────────
async function createAgent(definition) {
  const response = await fetch(`${VELA_ORDO_API}/agents`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      name: definition.name,
      description: `${definition.department} AI assistant`,
      model: 'gpt-4o',
      systemPrompt: definition.systemPrompt,
      tools: definition.tools,
      isPublished: true,
      metadata: { department: definition.department },
    }),
  });
  const agent = await response.json();
  console.log(`✅ Created @${agent.name} (${definition.department})`);
  return agent;
}

// ─────────────────────────────────────────────
// Step 2: Create a company workspace
// ─────────────────────────────────────────────
async function createWorkspace(agentIds) {
  const response = await fetch(`${VELA_ORDO_API}/workspaces`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      name: 'Acme Corp',
      description: 'Enterprise AI workspace for all departments',
      agentIds,
      settings: {
        requireSso: true,          // Enforce SSO login
        auditLogging: true,        // Log all agent interactions
        dataRetentionDays: 90,     // Keep logs for 90 days
      },
    }),
  });
  const workspace = await response.json();
  console.log(`✅ Workspace created: ${workspace.name}`);
  return workspace;
}

// ─────────────────────────────────────────────
// Step 3: Configure SSO / SAML
// ─────────────────────────────────────────────
async function configureSso(workspaceId) {
  const response = await fetch(`${VELA_ORDO_API}/workspaces/${workspaceId}/sso`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      provider: 'saml',
      // Replace these with values from your Identity Provider (Okta, Azure AD, etc.)
      entityId: 'https://sso.acme.com/saml/metadata',
      ssoUrl: 'https://sso.acme.com/saml/login',
      certificate: '-----BEGIN CERTIFICATE-----\n<YOUR_IDP_CERT>\n-----END CERTIFICATE-----',
      attributeMapping: {
        email: 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress',
        name: 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name',
        department: 'http://schemas.acme.com/claims/department',
      },
    }),
  });
  const sso = await response.json();
  console.log(`✅ SSO configured (${sso.provider.toUpperCase()})`);
  return sso;
}

// ─────────────────────────────────────────────
// Main
// ─────────────────────────────────────────────
async function main() {
  if (!API_KEY) {
    console.error('❌ Missing VELA_ORDO_API_KEY environment variable');
    process.exit(1);
  }

  console.log('🏢 Setting up Acme Corp enterprise workspace...\n');

  // Create all department agents in parallel
  const agents = await Promise.all(departmentAgents.map(createAgent));
  const agentIds = agents.map((a) => a.id);

  // Create company workspace
  const workspace = await createWorkspace(agentIds);

  // Configure SSO
  await configureSso(workspace.id);

  console.log('\n📋 Enterprise setup complete!');
  console.log('──────────────────────────────────────────────────');
  console.log('\n Agents available via MCP:');
  agents.forEach((a) => {
    const dept = departmentAgents.find((d) => d.name === a.name);
    console.log(`   @${a.name.padEnd(16)} — ${dept.department}`);
  });
  console.log('\n MCP Server URL (share with your team):');
  console.log('   https://mcp.velaordo.com/mcp');
  console.log('\n Employees connect via SSO — no separate credentials needed.');
  console.log('\n💬 Example usage in ChatGPT:');
  console.log('   @HR-Agent      How many PTO days do I have left?');
  console.log('   @Finance-Agent What is the approval process for a $5,000 expense?');
  console.log('   @IT-Support    My VPN stopped working after the macOS update');
  console.log('   @Legal-Agent   What GDPR obligations apply to our new EU customers?');
}

main().catch(console.error);
