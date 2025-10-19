import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { PortfolioTools } from "./tools/portfolio-tools";
import { RandomTools } from "./tools/random-tools";
import { startExpressApp } from "../utils/utils";

const server = new McpServer({
  name: "Arsos Copilot",
  version: "0.0.1",
  description: "A Copilot for Model Context Protocol",
});

startExpressApp();

RandomTools.start(server);
new PortfolioTools(server).start();

const transport = new StdioServerTransport();
await server.connect(transport);
