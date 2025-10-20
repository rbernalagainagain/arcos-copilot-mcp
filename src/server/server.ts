#!/usr/bin/env node

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { RandomTools } from "./tools/random-tools.js";
import { OpenAI } from "openai";
import { MemoryTools } from "./tools/memory-tools.js";

const client = new OpenAI();

export async function getOrCreateVectorStore() {
  const vectorStore = await client.vectorStores.list();
  for (const store of vectorStore.data) {
    if (store.name === "arsos-copilot") {
      return store;
    }
  }

  return client.vectorStores.create({ name: "arsos-copilot" });
}

const server = new McpServer({
  name: "Arsos Copilot",
  version: "0.0.2",
  description: "A Copilot for Model Context Protocol",
});

RandomTools.start(server);
MemoryTools.start(server);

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
