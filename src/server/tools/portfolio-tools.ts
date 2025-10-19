import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

export class PortfolioTools {
  static start(server: McpServer): void {
    server.registerTool(
      "getAssetState",
      {
        title: "Get Asset State",
        description: `Retrieves the current state of an asset by providing its asset path. This tool queries the portfolio endpoint to fetch detailed asset information. 
    Use this when you need to check the status, configuration, or any other properties of a specific asset. Example usage: 'Get the state of asset Park Avenue' or 'Get Park Avenue details'`,
        inputSchema: {
          assetPath: z.string().describe("Asset path to retrieve state"),
          withChildren: z
            .boolean()
            .optional()
            .describe("Boolean that indicates if children should be included"),
        },
        outputSchema: {
          state: z.any().describe("Current state of the asset"),
        },
      },
      async ({
        assetPath,
        withChildren,
      }: {
        assetPath: string;
        withChildren?: boolean | undefined;
      }) => {
        const response = await fetch(
          `http://localhost:3000/api/portfolio/${assetPath}?withChildren=${withChildren || false}`,
        );
        const data = await response.json();
        return {
          content: [
            {
              type: "text",
              text: `The state of ${assetPath} is ${JSON.stringify(data, null, 2)}.`,
            },
          ],
          structuredContent: { state: data },
        };
      },
    );
  }
}
