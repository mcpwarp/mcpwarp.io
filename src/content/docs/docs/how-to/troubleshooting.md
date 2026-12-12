---
title: Troubleshooting
description: What mcpwarp's error messages mean and how to fix them.
---

**Look up the message you're seeing to find out what it means and how to fix it.**

The tables below are split by where you see the message: at your public URL (what your MCP
client sees) versus in the terminal (what `mcpwarp up` itself prints). The same underlying event
can look different in each place — for example, a server disabled in the dashboard returns
`503` `service disabled` to your MCP client, but shows as `disabled` with the code `DISABLED` in the `mcpwarp up` terminal.

### At the public URL (your MCP client sees this)

Only `/mcp` is forwarded (since mcpwarp v0.3.0). Error bodies are JSON, for example `{"error":"not_found"}`.

| HTTP status | Meaning | Fix |
| --- | --- | --- |
| `404` `not_found` | The request went to a path other than `/mcp`. The match is exact and case-sensitive, so `/`, `/mcp/`, `/MCP`, `/sse` and `/messages` all get `404`. A query string on `/mcp` is fine. | Point the client at the URL exactly as `mcpwarp up` prints it, ending in `/mcp`. |
| `400` `unsupported request target form` | The request line used a target form other than a plain path. | Use the public URL as printed; check the client or proxy in front of it. |
| `400` `bad request` | The request head was malformed. | Run `mcpwarp up --verbose` for details. |
| `400` `request cannot be represented as a web Request` | The request used `CONNECT`, `TRACE` or `TRACK`, or had a NUL byte in a header. | Check the client or proxy in front of the public URL. |
| `413` `request body too large` | The request body is over 4 MiB. | Send smaller requests. See [Limits and quotas](/docs/reference/limits-and-quotas/). |
| `429` `{"error":"quota_exceeded",...}` | Your plan's per-request quota is used up for this period. | Upgrade your plan, or wait for the reset. See [Limits and quotas](/docs/reference/limits-and-quotas/) and [Manage your subscription](/docs/how-to/billing/). |
| `431` `request head too large` | The request head (request line plus headers) is over 64 KiB. | Send fewer or smaller headers. |
| `500` `handler error` | Your local server answered with a status code outside 200–599. | Fix the status code your local server returns. |
| `502` `local server not configured` | The `mcpwarp up` serving this name has no local server set up for it. | Check the server's entry in your config and restart `mcpwarp up`. |
| `502` `local server unreachable` | mcpwarp couldn't connect to your local server. The body ends with an error code in parentheses. | Make sure the local server is running and its `url` in the config is right. |
| `502` `local server is not running` | stdio only: the child process isn't running, and it didn't come back within 5 seconds. | See `local server is not running` in the terminal table below. |
| `502` `connection reset` | The connection to your local server dropped mid-request. | Check the local server's logs; retry the request. |
| `502` `bad gateway` | Something else went wrong between mcpwarp and your local server. | Run `mcpwarp up --verbose` to see the underlying error. |
| `503` `service unavailable` | No `mcpwarp up` is serving this hostname right now: the agent is offline, the server isn't registered, or the URL is mistyped. | Make sure `mcpwarp up` is running and shows the server as `active`, and check the URL. |
| `503` `service disabled` | The server is disabled (dashboard toggle-off, or a backend policy decision). | Re-enable it in the dashboard; it resumes without a restart. |
| `503` `service closing` | The server was going away when the request arrived. | Retry. If it keeps happening, check that `mcpwarp up` is still running. |
| `504` `local server timed out` | Your local server didn't send response headers within 30 seconds. | Make the server answer sooner, for example by starting a streamed response early. |

### From `mcpwarp` in your terminal

| Message | Meaning | Fix |
| --- | --- | --- |
| `Not logged in. Run mcpwarp login.` or `not logged in, run mcpwarp login` | No stored credentials. | Run `mcpwarp login`. |
| `could not reach <url> — check --connect-url / MCPWARP_CONNECT_URL` | `mcpwarp up` couldn't reach the tunnel at that URL. | Check your network, and check `--connect-url` or `MCPWARP_CONNECT_URL` if you set either. See [Environment variables](/docs/reference/environment-variables/). |
| `tunnel connection failed: <err>` | The tunnel connection failed; the underlying error follows. | Run `mcpwarp up --verbose` to see more, then retry. |
| HTTP `401` while connecting, or WebSocket close code `4011` | The tunnel rejected your token. | Run `mcpwarp login` again. If you use `MCPWARP_TOKEN`, check the token. |
| `session expired, run mcpwarp login` | The refresh token was rejected (revoked, expired, or already used), or the tunnel rejected your session. The stored session is dead, so `mcpwarp up` exits. | Run `mcpwarp login` again, then rerun `mcpwarp up`. |
| `could not refresh the session token; retrying` | The session token needed a refresh, but the auth server couldn't be reached — for example, your laptop woke from sleep before the network was back, or the auth server is down. The underlying error follows on the same line. The CLI doesn't exit — it keeps retrying with randomized backoff (each wait is a random time up to 1s, then up to 2s, 4s, and so on, capped at 30s) until the auth server answers. | Nothing to fix; it reconnects on its own. Press Ctrl-C to stop it. |
| `could not acquire the refresh lock ...` (as the error in the `retrying` warning above) | Another `mcpwarp` process on this machine holds the lock on your credentials file while it refreshes the token, and it's slow or crashed mid-refresh. The message names the lock file, which sits next to your credentials file under `~/.mcpwarp/credentials/` with a `.lock` suffix, and the holder (`pid N`, or `another process`). The CLI keeps retrying with the same backoff. | Wait for the other process to finish. If it's gone, delete the `.lock` file named in the message; the next retry picks it up. |
| `protocol mismatch — upgrade mcpwarp` | The tunnel rejected your envelope version. | Update to the latest `mcpwarp`. |
| `local server is not running` (502) | A request reached a stdio server whose child isn't running. mcpwarp waits up to 5 seconds for it to respawn before answering `502`. The child stays down when it crashed past the restart cap (10 consecutive crashes without a 60s healthy run) or when mcpwarp decided not to respawn it (next row). | Check `mcpwarp up --verbose`, fix the underlying server, restart. |
| `<name>: <why>; not respawning` | mcpwarp won't respawn this stdio child. `<why>` is `disabled locally`, `disabled until its register is answered`, `disabled in the dashboard`, or `taken over by another mcpwarp session`. `<name>: not started yet; not respawning` means it was never started. | Re-enable the server (`e` in the TUI, or the dashboard toggle), or deal with the take-over (see `taken_over` below). |
| `request refused: only /mcp is forwarded since mcpwarp v0.3.0; point the MCP client at the service's /mcp URL` | Logged the first time a client hits a path other than `/mcp`. The client got `404`. The error code is `PATH_REFUSED` (`request for <path> refused: only /mcp is forwarded`), with the hint `point the MCP client at <publicURL>`. | Change the URL in your MCP client to the one ending in `/mcp`. Clients still using `/sse`, `/messages` or a custom path have to move to `/mcp`. |
| `rejected` in the TUI's STATE column | The tunnel refused to register this server, so it has no public URL. The `last error` line above the table shows the reason (`QUOTA_EXCEEDED`, `CONFLICT`, `INVALID_NAME`, `USERNAME_REQUIRED`, or an error that refused the whole register such as `TOO_MANY_SERVICES`; see below) and a hint, unless a later error has replaced it. | Fixing the cause alone (e.g. raising the quota) doesn't re-register it: press `e` on the row, restart `mcpwarp up`, or wait for a reconnect. |
| `QUOTA_EXCEEDED ... upgrade your plan at https://web.mcpwarp.io/settings to add more servers` | Your plan's server limit is reached (this is a `register` rejection, not the per-request quota above). | Upgrade to Pro, or remove a server. See [Limits and quotas](/docs/reference/limits-and-quotas/) and [Manage your subscription](/docs/how-to/billing/). |
| `CONFLICT` | A server with the same name is already registered under a different kind. | Rename the server, or fix the `kind` in your config. |
| `DISABLED` ... `this server was disabled in the dashboard — waiting, toggle it on to resume` | The server is disabled in the dashboard (the tunnel's `SERVER_DISABLED`, shown as `DISABLED` since v0.3.0). | The CLI waits for you to re-enable it in the dashboard. |
| `taken_over` in the TUI's STATE column, with `another mcpwarp up on this account now serves it; stop that one or rename this server, then press e (or restart this mcpwarp up)` | Another `mcpwarp up` on your account registered the same server name, so the public URL moved to it. Take-over is per name: your other servers on this machine stay up. This `mcpwarp up` doesn't take the name back by itself. | Stop the other `mcpwarp up`, or rename this server. Then press `e` on the row, or restart this `mcpwarp up`. |
| `OVERLOADED` ... `tunnel busy; re-sending automatically` | The tunnel had too many messages in flight and dropped this one. | Nothing to fix. The CLI re-sends it after 1 s, then 2 s, and so on, capped at 30 s. |
| `No service could be registered.` (exit code 1) | Nothing ever registered on this run, and every server ended in a refusal that won't fix itself (anything other than `DISABLED` or a temporary error). | Fix the reasons shown for each server (name, username, quota, conflict) and rerun `mcpwarp up`. |
| `INVALID_NAME` | The server's `name` doesn't match the naming rules. | Fix the slug — see [Config reference](/docs/reference/config/). |
| `USERNAME_REQUIRED` | Your account doesn't have a username yet. | Sign in once at [web.mcpwarp.io](https://web.mcpwarp.io) to choose a username, then rerun `mcpwarp up`. |
| `UNSUPPORTED_VERSION` ... `this mcpwarp CLI speaks a protocol version the tunnel no longer supports; upgrade mcpwarp` (exit code 1) | Your `mcpwarp` build is too old for the tunnel. | Upgrade `mcpwarp`. |
| `CONNECTION_LIMIT ... (limit 10)`, or `too many mcpwarp agents connected for this account; ...` with the hint `close another mcpwarp up and this one will reconnect` | Too many `mcpwarp up` agents are connected on your account (limit 10), so the tunnel closed this one (WebSocket close code `4014`). The limit is enforced per tunnel node, so the exact point where it trips can vary. The CLI doesn't exit — it keeps retrying and reconnects on its own once a slot frees up. The header's disconnect reason reads `connection limit`. | Close another `mcpwarp up`; this one reconnects on its next retry. See [Limits and quotas](/docs/reference/limits-and-quotas/). |
| `HTTP 429` or `HTTP 503` while connecting | The tunnel is rate-limiting new connections and sent a `Retry-After`. | Nothing to fix. The CLI waits and retries by itself; it doesn't exit. |
| `TOO_MANY_SERVICES` ... `the tunnel refused this many servers in one register; remove some from the config` | The tunnel got more than 100 servers in one register. Since v0.2.5 the CLI refuses a config with more than 100 servers before connecting, so you'd normally see the config error instead. This is the per-config cap, not your plan's server limit. | Trim the config to 100 or fewer servers and restart. See [Limits and quotas](/docs/reference/limits-and-quotas/). |
| `servers: config has N servers; the limit is 100, remove some` (exit code 2) | Your config lists more than 100 servers. | Remove servers until there are 100 or fewer. |
| Config validation error (exit code 2) | Your config file has a problem. | Fix the listed paths, then run `mcpwarp status --config <path>` to re-check. |
| `new public URL assigned to <name>` | Informational — first registration, or the server was renamed. | Nothing to fix. |
| Warning about a name reusing a different id | The same `name` was previously used for a different server identity. | Investigate before assuming it's the server you expect. |
| `copied <url> via OSC 52 (terminal clipboard)` after pressing `c`, but the clipboard is empty | No native clipboard tool was found (the usual case over SSH), so the URL went only through OSC 52, which your terminal or tmux ignored. `sent <url> via OSC 52 only (...)` means a clipboard tool was found but failed; the error is in the parentheses. | Use a terminal that supports OSC 52 (inside tmux, add `set -g set-clipboard on` to your tmux config), or fix/remove the clipboard tool named in a `sent ... via OSC 52 only` message. |

## Errors your MCP client shows

Some errors come from the client itself, before or after it talks to mcpwarp.

### "Couldn't reach the MCP server" (claude.ai)

Claude couldn't get a response from the URL you added. Check that you pasted the public `https://...tunnel.mcpwarp.io/mcp` URL, not a localhost one, and that `mcpwarp up` is running and shows the server as `active`. If the URL itself returns `404`, `502` or `503`, see the [public URL table](#at-the-public-url-your-mcp-client-sees-this) above.

### "Failed to add connector" with a localhost URL (Claude Desktop)

The dialog only says "Failed to add connector". Claude Desktop's log files have the reason: "Localhost URLs cannot be used because our servers cannot reach your local machine." Custom connectors are called from Anthropic's servers, which can't reach your machine. Run `mcpwarp up` and use the public URL it prints instead. See [Connect Claude](/docs/how-to/connect-claude/).

### "Unsafe URL" (ChatGPT)

ChatGPT rejects `http://localhost` and other local URLs for the same reason. Use the public URL from `mcpwarp up`. See [Connect ChatGPT](/docs/how-to/connect-chatgpt/).

### "Authorization with the MCP server failed" (claude.ai)

The OAuth sign-in didn't complete. Remove and re-add the connector, and finish the sign-in with the MCP Warp account that runs `mcpwarp up`.

## Exit codes

- `0` — clean exit.
- `1` — runtime or auth failure.
- `2` — bad usage or invalid config.
- `130` — interrupted (SIGINT).
- `143` — terminated (SIGTERM).

## Still stuck?

See [Get help](/docs/get-help/).
