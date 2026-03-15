# REST API Reference

**Base URL:** `https://app.velaordo.com/api/v1`

All requests require a Bearer token in the `Authorization` header.

```
Authorization: Bearer YOUR_API_KEY
```

Get your API key from **app.velaordo.com → Settings → API Keys**.

---

## Agents

### POST /agents

Create a new agent.

**Request:**
```json
{
  "name": "MyAssistant",
  "description": "Customer support assistant",
  "model": "gpt-4o",
  "systemPrompt": "You are a helpful assistant...",
  "tools": ["web_search", "email_draft"],
  "isPublished": true
}
```

**Response `201`:**
```json
{
  "id": "agt_abc123",
  "name": "MyAssistant",
  "description": "Customer support assistant",
  "model": "gpt-4o",
  "tools": ["web_search", "email_draft"],
  "isPublished": true,
  "mcp_endpoint": "https://mcp.velaordo.com/mcp",
  "createdAt": "2026-03-15T10:00:00Z"
}
```

---

### GET /agents

List all agents in your account.

**Response `200`:**
```json
{
  "agents": [
    {
      "id": "agt_abc123",
      "name": "MyAssistant",
      "isPublished": true,
      "model": "gpt-4o",
      "createdAt": "2026-03-15T10:00:00Z"
    }
  ],
  "total": 1
}
```

---

### GET /agents/:id

Get a single agent by ID.

**Response `200`:**
```json
{
  "id": "agt_abc123",
  "name": "MyAssistant",
  "description": "Customer support assistant",
  "model": "gpt-4o",
  "systemPrompt": "You are a helpful assistant...",
  "tools": ["web_search", "email_draft"],
  "isPublished": true,
  "mcp_endpoint": "https://mcp.velaordo.com/mcp",
  "createdAt": "2026-03-15T10:00:00Z",
  "updatedAt": "2026-03-15T10:00:00Z"
}
```

---

### PATCH /agents/:id

Update an existing agent.

**Request:**
```json
{
  "systemPrompt": "Updated system prompt...",
  "isPublished": false
}
```

**Response `200`:** Updated agent object (same schema as GET /agents/:id)

---

### DELETE /agents/:id

Delete an agent.

**Response `204`:** No content

---

## Teams

### POST /teams

Create a team of agents.

**Request:**
```json
{
  "name": "TravelTeam",
  "description": "Complete travel planning team",
  "agentIds": ["agt_abc123", "agt_def456", "agt_ghi789"],
  "orchestration": "parallel",
  "isPublished": true
}
```

**Response `201`:**
```json
{
  "id": "team_xyz789",
  "name": "TravelTeam",
  "agentIds": ["agt_abc123", "agt_def456", "agt_ghi789"],
  "orchestration": "parallel",
  "mcp_endpoint": "https://mcp.velaordo.com/mcp",
  "createdAt": "2026-03-15T10:00:00Z"
}
```

---

### GET /teams

List all teams.

**Response `200`:**
```json
{
  "teams": [
    {
      "id": "team_xyz789",
      "name": "TravelTeam",
      "agentCount": 3,
      "isPublished": true
    }
  ],
  "total": 1
}
```

---

## MCP Config

### GET /agents/:id/mcp-config

Get the MCP connection details for an agent.

**Response `200`:**
```json
{
  "agentId": "agt_abc123",
  "agentName": "MyAssistant",
  "mcp_endpoint": "https://mcp.velaordo.com/mcp",
  "auth": "oauth2",
  "chatgpt_config": {
    "name": "Vela Ordo",
    "url": "https://mcp.velaordo.com/mcp"
  }
}
```

---

## Error Responses

All errors follow this format:

```json
{
  "error": {
    "code": "AGENT_NOT_FOUND",
    "message": "Agent with ID agt_abc123 not found",
    "status": 404
  }
}
```

| Status | Code | Meaning |
|--------|------|---------|
| `400` | `INVALID_REQUEST` | Missing or invalid request body |
| `401` | `UNAUTHORIZED` | Missing or invalid API key |
| `403` | `FORBIDDEN` | Insufficient permissions |
| `404` | `NOT_FOUND` | Resource does not exist |
| `429` | `RATE_LIMITED` | Too many requests |
| `500` | `INTERNAL_ERROR` | Server error |
