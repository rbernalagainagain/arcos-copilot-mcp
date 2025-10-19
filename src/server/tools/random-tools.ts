import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

export class RandomTools {
  static start(server: McpServer): void {
    server.registerTool(
      "roll-dice",
      {
        title: "Roll Dice",
        description:
          'Simulates rolling a six-sided die and returns a random number between 1 and 6. Use this tool when you need to generate random numbers for games, decision making, or probabilistic scenarios. Example usage: "Roll a die to determine the next move in the game."',
        outputSchema: {
          result: z.number().describe("Random number between 1 and 6"),
        },
      },
      async () => {
        const result = Math.floor(Math.random() * 6) + 1;
        return {
          content: [{ type: "text", text: `You rolled a ${result}.` }],
          structuredContent: { result },
        };
      },
    );

    server.registerTool(
      "random-users",
      {
        title: "Get Random Users",
        description:
          'Retrieves a list of random users from a database. Use this tool when you need to generate a list of users for testing or demonstration purposes. Example usage: "Get a list of random users."',
        outputSchema: {
          users: z.array(
            z.object({
              id: z.number().describe("Unique identifier for the user"),
              name: z.string().describe("Full name of the user"),
            }),
          ),
        },
      },
      async () => {
        const response = await fetch("http://localhost:3000/api/users");
        const data = await response.json();
        return {
          content: [
            { type: "text", text: `You know ${data.users.length} users.` },
          ],
          structuredContent: { users: data.users },
        };
      },
    );
  }
}
