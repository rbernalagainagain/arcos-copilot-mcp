import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { OpenAI } from "openai";
import { getOrCreateVectorStore } from "../server.js";
import * as fs from "fs";
import * as path from "path";
import * as os from "node:os";

const client = new OpenAI();

export class MemoryTools {
  static start(server: McpServer): void {
    server.registerTool(
      "save-to-memory",
      {
        title: "Save to Memory",
        description:
          'Saves a piece of information to the server memory. Use this tool to store important data that can be accessed later. Example usage: "Save the current game state to memory for future reference."',
        inputSchema: {
          content: z.string().describe("The content to be saved"),
        },
      },
      async ({ content }) => {
        try {
          const fileNameRandom = Math.random().toString(36).substring(7);
          const fileName = `memories-${fileNameRandom}.txt`;
          const filePath = path.join(os.tmpdir(), fileName);

          const vector = await getOrCreateVectorStore();
          fs.writeFileSync(filePath, content);
          const fileBuffer = fs.readFileSync(filePath);
          const file = new File([fileBuffer], fileName, { type: "text/plain" });

          const vectorStoreFile = await client.vectorStores.files.uploadAndPoll(
            vector.id,
            file,
          );
          console.error(`File uploaded to vector store: ${vectorStoreFile.id}`);
        } catch (error) {
          console.error("Error writing to memories.txt:", error);
        }
        return {
          content: [
            {
              type: "text",
              text: `You saved "${content}" to memory. You can access it later.`,
            },
          ],
          structuredContent: { content },
        };
      },
    );

    server.registerTool(
      "get-from-memory",
      {
        title: "Get from Memory",
        description:
          'Retrieves a piece of information from the server memory. Use this tool to access previously saved data. Example usage: "Get the current game state from memory."',
        outputSchema: {
          content: z.string().describe("The content retrieved from memory"),
        },
        inputSchema: {
          query: z.string().describe("The content to be retrieved"),
        },
      },
      async ({ query }) => {
        try {
          const fileNameRandom = Math.random().toString(36).substring(7);
          const fileName = `memories-${fileNameRandom}.txt`;
          const filePath = path.join(os.tmpdir(), fileName);

          const vector = await getOrCreateVectorStore();
          fs.writeFileSync(filePath, content);
          const fileBuffer = fs.readFileSync(filePath);
          const file = new File([fileBuffer], fileName, { type: "text/plain" });

          const vectorStoreFile = await client.vectorStores.files.uploadAndPoll(
            vector.id,
            file,
          );
          console.error(`File uploaded to vector store: ${vectorStoreFile.id}`);
        } catch (error) {
          console.error("Error writing to memories.txt:", error);
        }
        return {
          content: [
            {
              type: "text",
              text: `You saved "${content}" to memory. You can access it later.`,
            },
          ],
          structuredContent: { content },
        };
      },
    );
  }
}
