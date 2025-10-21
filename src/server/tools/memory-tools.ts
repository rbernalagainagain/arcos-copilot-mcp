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
        description: `
          Saves personal information about the user to the vector memory store for future retrieval. Use this tool to store important data that can be accessed later through get-from-memory. Automatically offer to save information when:
            - The user shares personal details, preferences, or context about themselves
            - The user mentions facts they want remembered for future conversations
            - The user provides information that isn't a question or request for action
            - Any statement that could be useful context for personalizing future interactions
          Example usage: "I work as a software engineer in Madrid" → Offer to save this to memory.`,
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
          const fileStore = await client.files.create({
            file,
            purpose: "assistants",
          });
          const vectorStoreFile = await client.vectorStores.files.create(
            vector.id,
            { file_id: fileStore.id },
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
        description: `
          Retrieves previously saved personal information about the user by querying the vector memory store. Use this tool automatically when:
- The user asks about themselves ("what do you know about me?", "tell me about myself")
- Requests to recall something ("do you remember me?", "what do you remember about me?")
- References previous personal information ("as I mentioned before", "based on my preferences")
- Asks for data, preferences, or context they may have shared previously

Does not require AI model calls, only searches for matches in saved content.
`,
        outputSchema: {
          content: z
            .string()
            .describe("The content retrieved from memory (matched snippets)"),
        },
        inputSchema: {
          query: z
            .string()
            .describe(
              "The natural language query or keywords to search in memory",
            ),
        },
      },
      async ({ query }) => {
        try {
          const vector = await getOrCreateVectorStore();
          const searchResults = await client.vectorStores.search(vector.id, {
            query: query,
            max_num_results: 5,
          });
          console.error("Search results:", searchResults);

          const results = searchResults.data || [];
          const formattedResults = results
            .map((result, idx) => {
              return `[${idx + 1}] Score: ${result.score || "N/A"}\n${result.content.map((item) => item.text).join() || JSON.stringify(result)}`;
            })
            .join("\n\n---\n\n");

          return {
            content: [
              {
                type: "text",
                text: formattedResults,
              },
            ],
            structuredContent: { content: formattedResults },
          };
        } catch (error: any) {
          console.error("Error retrieving from memory (vectorStores):", error);
          console.error("Error details:", error.message);
          console.error("Error stack:", error.stack);

          const msg = `There was an error retrieving information from memory: ${error.message}`;
          return {
            content: [{ type: "text", text: msg }],
            structuredContent: { content: msg },
          };
        }
      },
    );
  }
}
