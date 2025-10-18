import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
const server = new McpServer({
    name: "Arsos Copilot",
    version: "0.0.1",
    description: "A Copilot for Model Context Protocol",
});
server.registerTool("roll-dice", {
    title: "Roll Dice",
    description: 'Simulates rolling a six-sided die and returns a random number between 1 and 6. Use this tool when you need to generate random numbers for games, decision making, or probabilistic scenarios. Example usage: "Roll a die to determine the next move in the game."',
    outputSchema: { result: z.number() },
}, async () => {
    const result = Math.floor(Math.random() * 6) + 1;
    return {
        content: [{ type: "text", text: `You rolled a ${result}.` }],
        structuredContent: { result },
    };
});
const transport = new StdioServerTransport();
await server.connect(transport);
//# sourceMappingURL=server.js.map