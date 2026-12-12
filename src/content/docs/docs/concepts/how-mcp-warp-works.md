---
title: How MCP Warp works
description: The request path from an LLM client to your local MCP server, end to end.
---

**A request from an LLM client to your public MCP Warp URL passes through the tunnel edge, over a persistent connection, to `mcpwarp up` on your machine, and into your local server — streaming the whole way.**

## Local, remote, or tunneled

A local MCP server runs on your machine, either over stdio or as HTTP on localhost, so only clients running on the same machine, like Claude Desktop or Claude Code, can use it. A remote MCP server runs somewhere public with its own URL and auth: one you deploy and host yourself, or one a vendor hosts for you. A tunneled server, which is what MCP Warp gives you, keeps running on your machine but gets a public URL, so web clients like claude.ai and ChatGPT can reach it too.

## Request path

1. Your MCP client sends an HTTPS request to `https://<name>-<username>.tunnel.mcpwarp.io/mcp`.
2. The MCP Warp edge receives it and verifies the JWT: signature, issuer, expiry, and that the audience matches that specific server's URL.
3. It checks that the token's user is the server's owner, that the account is in good standing, and that the account is within quota.
4. It forwards the request over a persistent WebSocket connection to the machine running `mcpwarp up`.
5. `mcpwarp` forwards the request to the local MCP server — spawned over stdio, or proxied to an HTTP endpoint.
6. The response streams back the same way, edge to client, with backpressure the whole path.

Only `/mcp` is forwarded; any other path returns `404` and never reaches your local server.

```
LLM client
   │  HTTPS, OAuth bearer token
   ▼
MCP Warp edge              verifies JWT, owner, quota
   │  persistent WebSocket
   ▼
mcpwarp up                 on your machine
   │  stdio or local HTTP
   ▼
Your MCP server
```

## What this buys you

- Your local server never needs to be reachable from the internet directly — only the outbound WebSocket from `mcpwarp up` matters.
- Auth is terminated at the edge, not on your machine — see [Security](/docs/concepts/security/).
- The path is fully streaming, so long-running tool calls and large responses work the same as they would locally.

## One connection, many servers

One `mcpwarp up` carries all its servers, up to 100, over a single WebSocket connection. Each server still gets its own public hostname; the edge routes each request by its `Host` header.

Server names are claimed per name. If another `mcpwarp up` on your account registers a name you're already serving, the newer one takes it over: the URL moves there, and the older one shows that server as `taken_over`. Its other servers aren't affected.

## What your local server receives

The agent doesn't interpret MCP. Each request travels as raw HTTP/1.1 on its own stream over the connection. mcpwarp doesn't handle `Mcp-Session-Id` itself; it passes it through untouched. A few headers are added on the way:

| Header | Value |
| --- | --- |
| `X-Mcpwarp-Server-Id` | The server's ID (a UUID). |
| `X-Mcpwarp-Server-Name` | The server's name. |
| `x-forwarded-host` | The public hostname the client used. |
| `x-forwarded-proto` | `https` |
| `accept-encoding` | `identity` |

`stdio` and `http` servers get the same headers: mcpwarp passes them through unchanged (minus hop-by-hop headers), and a stdio server is reached through a local HTTP bridge.

The edge strips any `X-Mcpwarp-Server-Id` or `X-Mcpwarp-Server-Name` the client sent, so your server can trust these two.

## Reconnects

If the connection drops, `mcpwarp up` reconnects and re-registers by itself. This also happens during MCP Warp deploys, when you'll see at most a brief reconnect. Streams aren't resumed after a reconnect: requests that were in flight are lost, and the client has to send them again.

## The dashboard

The web dashboard at [web.mcpwarp.io](https://web.mcpwarp.io) lists every server you've registered, its public URL, and whether it's online.

![The web.mcpwarp.io My servers list with an http and a stdio server, each showing its public URL, Online status, a Copy button and an enable toggle.](../../../../assets/screenshots/dashboard-servers.png)
