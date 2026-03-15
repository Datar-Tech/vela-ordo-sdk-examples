"""
Vela Ordo Example 03: Multi-Agent Travel Team (Python)

Creates a team of 3 specialized agents:
- Weather Agent: real-time weather forecasts
- Attractions Agent: top sights and activities
- Food Agent: restaurant recommendations

The team is accessible via ONE MCP endpoint in ChatGPT.
Ask once → all 3 agents respond in parallel → complete answer.

MCP Server: https://mcp.velaordo.com/mcp
Docs: https://www.velaordo.com
"""

import os
import asyncio
from typing import Any
import httpx

VELA_ORDO_API = "https://app.velaordo.com/api/v1"
API_KEY = os.environ.get("VELA_ORDO_API_KEY")

AGENT_DEFINITIONS: list[dict[str, Any]] = [
    {
        "name": "WeatherAgent",
        "description": "Real-time weather forecasts for any destination",
        "model": "gpt-4o",
        "systemPrompt": (
            "You are a weather specialist. Provide accurate, up-to-date weather "
            "forecasts for any city or region. Include temperature, precipitation, "
            "wind, and packing recommendations."
        ),
        "tools": ["weather_api", "web_search"],
        "isPublished": True,
    },
    {
        "name": "AttractionsAgent",
        "description": "Top sights, activities, and hidden gems at any destination",
        "model": "gpt-4o",
        "systemPrompt": (
            "You are a travel expert specializing in attractions and activities. "
            "Recommend must-see sights, local experiences, and hidden gems. "
            "Tailor suggestions to the traveler's interests and trip duration."
        ),
        "tools": ["web_search", "database_query"],
        "isPublished": True,
    },
    {
        "name": "FoodAgent",
        "description": "Restaurant recommendations and local food guides",
        "model": "gpt-4o",
        "systemPrompt": (
            "You are a culinary travel guide. Recommend the best restaurants, "
            "street food, local specialties, and food experiences. Include price "
            "range, must-order dishes, and reservation tips."
        ),
        "tools": ["web_search", "database_query"],
        "isPublished": True,
    },
]


async def create_agent(client: httpx.AsyncClient, definition: dict[str, Any]) -> dict:
    """Create a single agent via the Vela Ordo API.

    Args:
        client: Shared async HTTP client.
        definition: Agent configuration dict.

    Returns:
        dict: Created agent with ID and metadata.
    """
    response = await client.post(f"{VELA_ORDO_API}/agents", json=definition)
    response.raise_for_status()
    agent = response.json()
    print(f"✅ Created: {agent['name']} ({agent['id']})")
    return agent


async def create_team(client: httpx.AsyncClient, agent_ids: list[str]) -> dict:
    """Assemble multiple agents into a team.

    Args:
        client: Shared async HTTP client.
        agent_ids: List of agent IDs to include in the team.

    Returns:
        dict: Created team with ID and MCP endpoint.
    """
    response = await client.post(
        f"{VELA_ORDO_API}/teams",
        json={
            "name": "TravelTeam",
            "description": "Complete travel planning: weather, attractions, and food",
            "agentIds": agent_ids,
            "orchestration": "parallel",  # All 3 respond simultaneously
            "isPublished": True,
        },
    )
    response.raise_for_status()
    team = response.json()
    print(f"✅ Team created: {team['name']} ({team['id']})")
    return team


async def main() -> None:
    """Main entry point."""
    if not API_KEY:
        raise EnvironmentError("Missing VELA_ORDO_API_KEY environment variable")

    print("🚀 Creating Travel Team agents...\n")

    async with httpx.AsyncClient(
        headers={"Authorization": f"Bearer {API_KEY}"}
    ) as client:
        # Create all 3 agents in parallel
        agents = await asyncio.gather(
            *[create_agent(client, defn) for defn in AGENT_DEFINITIONS]
        )
        agent_ids = [a["id"] for a in agents]

        # Assemble them into a team
        team = await create_team(client, agent_ids)

    print("\n📋 Your Travel Team is ready:")
    print("──────────────────────────────────────")
    for agent in agents:
        print(f"  @{agent['name']}  →  {agent['description']}")
    print("──────────────────────────────────────")
    print("Team MCP Endpoint: https://mcp.velaordo.com/mcp")
    print("\n💬 Try in ChatGPT:")
    print("  @TravelTeam Plan my trip to Tokyo next week")
    print("\nAll 3 agents respond in parallel with a unified answer! 🌏")


if __name__ == "__main__":
    asyncio.run(main())
