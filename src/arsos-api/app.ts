import express from "express";
import { fileURLToPath } from "url";
import * as path from "path";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

const transports = {};

function createMcpServer() {
  const server = new McpServer({
    name: "Arsos Copilot",
    version: "0.0.1",
  });
}
