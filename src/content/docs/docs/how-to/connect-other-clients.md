---
title: Connect VS Code and other Streamable HTTP clients
description: Point VS Code or any other Streamable HTTP MCP client at the public URL mcpwarp gives your local MCP server.
---

**Any client that speaks Streamable HTTP MCP can use an MCP Warp URL directly — point it at the URL and let it run the OAuth flow.**

MCP Warp isn't certified by any client vendor — it's built to work with any standard Streamable HTTP MCP client.

## VS Code

Add the server to `.vscode/mcp.json` with `"type": "http"`:

```json title=".vscode/mcp.json"
{
  "servers": {
    "notes": {
      "type": "http",
      "url": "https://notes-anatoly.tunnel.mcpwarp.io/mcp"
    }
  }
}
```

## Any other Streamable HTTP client

Add a remote MCP server pointing at the URL from your `mcpwarp up` table, ending in `/mcp` (any other path returns `404`), and complete the OAuth sign-in when the client prompts for it. The legacy 2024-11-05 HTTP+SSE transport is not involved — mcpwarp URLs speak Streamable HTTP.
