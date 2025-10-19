#!/usr/bin/env node


import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { RandomTools } from "./tools/random-tools.js";

const server = new McpServer({
  name: "Arsos Copilot",
  version: "0.0.1",
  description: "A Copilot for Model Context Protocol",
});

RandomTools.start(server);

await server.connect(new StdioServerTransport());


// "ARSOS Copilot": {
//   "command": "/Users/rbernalber/.volta/bin/npx",
//     "args": [
//     "tsx",
//     "/Users/rbernalber/Workspaces/arsos-copilot-mcp/src/server/server.ts"
//   ],
//     "env": {
//     "NODE_OPTIONS": "--no-deprecation"
//   }
// },  