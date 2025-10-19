import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { PortfolioTools } from "./tools/portfolio-tools.js";
import { RandomTools } from "./tools/random-tools.js";
import { startExpressApp, stopExpressApp } from "../utils/utils.js";

const server = new McpServer({
  name: "Arsos Copilot",
  version: "0.0.1",
  description: "A Copilot for Model Context Protocol",
});

startExpressApp();

fetch("http://localhost:3000/").catch((error) => {
  console.error("Error fetching portfolio:", error);
});

process.on("SIGINT", () => {
  console.error("[MCP Server] Received SIGINT, shutting down...");
  stopExpressApp();
  process.exit(0);
});

process.on("SIGTERM", () => {
  console.error("[MCP Server] Received SIGTERM, shutting down...");
  stopExpressApp();
  process.exit(0);
});

RandomTools.start(server);
PortfolioTools.start(server);

await server.connect(new StdioServerTransport());
