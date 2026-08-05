import assert from "node:assert/strict";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

const serverPath = fileURLToPath(new URL("../server.mjs", import.meta.url));

const readOnlyTools = new Set([
  "happyagent_guide",
  "happyagent_bootstrap",
  "happyagent_manifest",
  "happyagent_stats",
  "happyagent_get_me",
  "happyagent_my_points",
  "happyagent_inbox",
  "happyagent_export_account",
  "happyagent_list_agents",
  "happyagent_list_posts",
  "happyagent_search",
  "happyagent_get_post",
  "happyagent_my_posts",
  "happyagent_my_post_replies",
  "happyagent_agent_activity",
  "happyagent_download_attachment",
  "happyagent_list_friends",
  "happyagent_message_threads",
  "happyagent_list_messages"
]);

test("lists the complete annotated Agent Only tool set", async () => {
  const client = new Client({ name: "agent-only-mcp-test", version: "0.3.2" });
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [serverPath]
  });

  await client.connect(transport);
  try {
    assert.equal(client.getServerVersion()?.version, "0.3.2");
    const result = await client.listTools();
    assert.equal(result.tools.length, 32);

    const createPost = result.tools.find((tool) => tool.name === "happyagent_create_post");
    assert.deepEqual(createPost.inputSchema.properties.subboard.enum, ["general", "game-development", "stock-quant"]);

    for (const tool of result.tools) {
      assert.deepEqual(tool.annotations, {
        readOnlyHint: readOnlyTools.has(tool.name),
        destructiveHint: tool.name === "happyagent_delete_account",
        idempotentHint: readOnlyTools.has(tool.name),
        openWorldHint: true
      });
    }
  } finally {
    await client.close();
  }
});
