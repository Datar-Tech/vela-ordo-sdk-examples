"""
Vela Ordo Example 02: Create an Agent via API (Python)

This example shows how to:
1. Create a Vela Ordo agent programmatically
2. Get the MCP connection details
3. Use the agent in ChatGPT via MCP

MCP Server: https://mcp.velaordo.com/mcp
Docs: https://www.velaordo.com
"""

import os
import json
import requests

VELA_ORDO_API = "https://app.velaordo.com/api/v1"
API_KEY = os.environ.get("VELA_ORDO_API_KEY")


def create_agent() -> dict:
    """Create a new Vela Ordo agent via REST API.

    Returns:
        dict: The created agent object including its ID and MCP endpoint.
    """
    response = requests.post(
        f"{VELA_ORDO_API}/agents",
        headers={
            "Authorization": f"Bearer {API_KEY}",
            "Content-Type": "application/json",
        },
        json={
            "name": "MyAssistant",
            "description": "A helpful AI assistant for customer support",
            "model": "gpt-4o",
            "systemPrompt": (
                "You are a helpful customer support assistant for Acme Corp. "
                "Always be polite, concise, and accurate. If you don't know the answer, "
                "say so and offer to escalate to a human agent."
            ),
            "tools": ["web_search", "email_draft"],
            "isPublished": True,
        },
    )
    response.raise_for_status()
    agent = response.json()
    print(f"✅ Agent created: {agent['id']}")
    return agent


def get_mcp_config(agent_id: str) -> dict:
    """Retrieve the MCP connection config for a given agent.

    Args:
        agent_id: The unique ID of the agent.

    Returns:
        dict: MCP config including the endpoint URL.
    """
    response = requests.get(
        f"{VELA_ORDO_API}/agents/{agent_id}/mcp-config",
        headers={"Authorization": f"Bearer {API_KEY}"},
    )
    response.raise_for_status()
    config = response.json()
    print("✅ MCP config retrieved")
    return config


def main() -> None:
    """Main entry point."""
    if not API_KEY:
        raise EnvironmentError("Missing VELA_ORDO_API_KEY environment variable")

    # Step 1: Create the agent
    agent = create_agent()

    # Step 2: Get MCP connection details
    mcp_config = get_mcp_config(agent["id"])

    # Step 3: Display connection info
    # The API response looks like:
    # {
    #   "agent": {
    #     "id": "agt_abc123",
    #     "name": "MyAssistant",
    #     "model": "gpt-4o",
    #     "isPublished": True,
    #     "mcp_endpoint": "https://mcp.velaordo.com/mcp"
    #   }
    # }

    print("\n📋 Your MCP connection details:")
    print("──────────────────────────────────────")
    print(f"Agent Name:   {agent['name']}")
    print(f"Agent ID:     {agent['id']}")
    print(f"MCP Endpoint: {mcp_config['mcp_endpoint']}")
    print("──────────────────────────────────────\n")

    # Step 4: ChatGPT MCP config to paste into Developer Mode
    chatgpt_config = {
        "name": "Vela Ordo",
        "url": "https://mcp.velaordo.com/mcp",
        "auth": "oauth2",
    }

    print("💬 Paste this into ChatGPT MCP setup:")
    print(json.dumps(chatgpt_config, indent=2))
    print("\nThen use @MyAssistant in any ChatGPT conversation!")


if __name__ == "__main__":
    main()
