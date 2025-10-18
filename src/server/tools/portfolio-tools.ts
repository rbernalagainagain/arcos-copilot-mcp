import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

export class PortfolioTools {
  constructor(private readonly server: McpServer) {}

  start(): void {
    this.server.registerTool(
      "getAssetState",
      {
        title: "Get Asset State",
        description: `Retrieves the current state of an asset by providing its asset path. This tool queries the portfolio endpoint to fetch detailed asset information. 
    Use this when you need to check the status, configuration, or any other properties of a specific asset. Example usage: 'Get the state of asset Park Avenue' or 'Get Park Avenue details'`,
        inputSchema: {
          assetPath: z.string().describe("Asset path to retrieve state"),
        },
        outputSchema: {
          state: z.any().describe("Current state of the asset"),
        },
      },
      async ({ assetPath }: { assetPath: string }) => {
        const response = await fetch(
          `http://localhost:3000/api/assets/${assetPath}`,
        );
        const data = await response.json();
        return {
          content: [
            {
              type: "text",
              text: `The state of ${assetPath} is ${JSON.stringify(data)}.`,
            },
          ],
          structuredContent: { state: data },
        };
      },
    );
  }
}
