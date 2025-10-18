import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

export class RandomTools {
  constructor(private readonly server: McpServer) {}

  start(): void {
    this.server.registerTool(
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
  }
}
