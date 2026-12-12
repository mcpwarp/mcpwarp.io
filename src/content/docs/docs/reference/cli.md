---
title: CLI reference
description: Every mcpwarp command, its flags, and exit codes.
---

**Reference for every `mcpwarp` command, its flags, and what its exit codes mean.**

## Commands

### `mcpwarp login`

Opens the browser for a device-flow login against the MCP Warp auth server. Stores credentials under `~/.mcpwarp/credentials/` (mode `0600`).

- `--no-browser` — print the URL and code instead of opening a browser.

### `mcpwarp logout`

Removes stored credentials.

### `mcpwarp whoami`

Prints the logged-in user, the issuer, and the token expiry. With `MCPWARP_TOKEN` set it prints `auth: using MCPWARP_TOKEN (personal access token)`.

- `--refresh` — force a token refresh before printing.

### `mcpwarp status`

Validates your config and shows what mcpwarp sees, without starting the tunnel.

### `mcpwarp up`

Connects, registers every configured server, prints a table of names, kinds, and public URLs, and stays in the foreground until you press Ctrl+C. Re-registers automatically after a reconnect. If the auth server can't be reached when the session token needs a refresh, it keeps retrying with backoff instead of exiting — see [Troubleshooting](/docs/how-to/troubleshooting/).

You can run `mcpwarp up` on several machines under one account as long as each machine uses different server names. Run a given server name from one machine at a time. If two machines register the same name, the newer registration wins: the URL moves to it, and the older `mcpwarp up` shows that server as `taken_over` (take-over is per name, so its other servers stay up). The older one doesn't take the name back by itself. Your account can have up to 10 `mcpwarp up` agents connected at once; the limit is enforced per tunnel node, so the exact point where it trips can vary — see [Limits and quotas](/docs/reference/limits-and-quotas/). One `mcpwarp up` carries all its servers (up to 100) over a single connection.

```
NAME     KIND   URL
blender  stdio  https://blender-anatoly.tunnel.mcpwarp.io/mcp
notes    http   https://notes-anatoly.tunnel.mcpwarp.io/mcp
```

Only `/mcp` is forwarded (since v0.3.0). Any other path on the public URL — `/`, `/mcp/`, `/MCP`, `/sse`, `/messages` — returns `404` `{"error":"not_found"}`, and an unknown hostname returns `503` `{"error":"service unavailable"}`. The first time a client hits another path, `mcpwarp up` logs `request refused: only /mcp is forwarded since mcpwarp v0.3.0; point the MCP client at the service's /mcp URL`.

Temporary register errors (for example `INTERNAL`, `TIMEOUT`, `UNAVAILABLE`, or an `OVERLOADED` tunnel) are retried by themselves, starting at 1 second and doubling up to 30 seconds. `up` exits with code 1 and `No service could be registered.` only when nothing was ever registered on this run and every server ended in a refusal that isn't temporary and isn't `DISABLED`.

On an interactive terminal (stdin and stdout both a TTY), `up` runs a full-screen TUI. Otherwise — or with `--no-tui` — it prints plain lines, which is what you want in scripts, services, or CI.

- `--no-tui` — force the plain-line renderer even on a TTY.

On a TTY it looks like this:

<!-- SCREENSHOT: stale (shows v0.2.4). Recapture `mcpwarp up` v0.3.0 TUI with one stdio and one http server both `active`, log pane open with the stdio server's startup output; header `mcpwarp up  <STATE>  session=…  latency=Nms  streams=N  bytes=N`; footer `q quit  ? help  ↑↓/jk select  l logs  c copy URL  r restart  d disable  e enable`. -->
![The mcpwarp up TUI showing a stdio server and an http server both active with public URLs, and the log pane open with the stdio server's startup output.](../../../../assets/screenshots/tui-up-logs.png)

Quit with `q` or Ctrl-C; shutdown is graceful, bounded at 5 seconds, and a second Ctrl-C forces it. On quit, `up` waits up to 2 seconds for the tunnel to confirm it unregistered your servers.

The header reads `mcpwarp up  <STATE[ (reason)]>  session=…  latency=Nms  streams=N  bytes=N`. When the connection drops, the reason in parentheses says why (see [Disconnect reasons](#disconnect-reasons)). Server rows update live.

The TUI also writes its log to `~/.mcpwarp/mcpwarp-up.log`. In the log pane, lines read `[server/level] text`.

#### TUI keys

| Key | Action |
| --- | --- |
| `q` / `ctrl+c` | Quit |
| `?` | Help |
| `j`/`k` or arrows | Select a server |
| `l` | Toggle the log pane |
| `pgup`/`pgdn` or `ctrl+u`/`ctrl+d` | Scroll logs |
| `c` | Copy the selected server's full public URL |
| `r` | Restart the selected server (stdio only) |
| `d` | Disable the selected server (stops the child, unregisters it) |
| `e` | Enable the selected server |

The footer shows `q quit  ? help  ↑↓/jk select  l logs  c copy URL  r restart  d disable  e enable`. The `?` help lists `c` as "copy selected server's public URL".

`c` confirms with a short notice:

| Notice | Meaning |
| --- | --- |
| `copied <url> to clipboard` | Copied with the native clipboard tool. |
| `copied <url> via OSC 52 (terminal clipboard)` | No native clipboard tool was found, so the URL went only through OSC 52. |
| `sent <url> via OSC 52 only (<err>)` | A clipboard tool was found but failed; the error is in the parentheses. |
| `nothing to copy: <name> has no public URL yet` | The server hasn't registered yet. |
| `nothing to copy: <name> has no public URL right now` | The server has no URL at the moment. |

For example: `copied https://notes-anatoly.tunnel.mcpwarp.io/mcp to clipboard`. It uses the native clipboard tool (`pbcopy` on macOS, `clip.exe` on Windows, `wl-copy` on Wayland, `xclip` or `xsel` on X11) and also sends OSC 52, which is what works over SSH. Inside tmux, OSC 52 needs `set -g set-clipboard on` in your tmux config.

Columns: NAME, KIND, STATE, RESTARTS, URL. A URL too wide for the terminal moves to its own line under the row instead of being cut off. A locally disabled server shows as absent — not paused — in the dashboard.

#### STATE

| State | Meaning |
| --- | --- |
| `pending` | Sent to the tunnel, waiting for it to confirm the registration. |
| `active` | Registered and has a public URL. |
| `rejected` | The tunnel refused the registration (`QUOTA_EXCEEDED`, `CONFLICT`, `INVALID_NAME`, `USERNAME_REQUIRED`, ...). Shown in red, with no URL; the `last error` line above the table shows the reason and a hint (unless a later error has replaced it). |
| `disabled` | Disabled locally with `d`, or in the dashboard. A dashboard disable shows the code `DISABLED`. |
| `taken_over` | Another `mcpwarp up` on your account registered the same name, so the URL moved there. Shown in red, with the hint `another mcpwarp up on this account now serves it; stop that one or rename this server, then press e (or restart this mcpwarp up)`. |
| `restarting`, `failed`, `stopped` | stdio only: the local process's state. |

http servers have no local process, so they only ever show the first five. A stdio server shows its process state while that's unhealthy; once the process is healthy it shows its registration state instead. Fixing the cause of a `rejected` row alone (e.g. raising the quota) doesn't re-register it: press `e` on the row, restart `mcpwarp up`, or wait for a reconnect. An error that refuses a whole register also marks its servers `rejected`. For when `up` exits instead, see the `No service could be registered.` rule above.

The most recent error shows above the table as `last error: [CODE] name: message`, with the hint on the next line in grey.

If a request reaches a stdio server whose child is down, mcpwarp waits up to 5 seconds for it to respawn, then answers `502` `{"error":"local server is not running"}`. When mcpwarp won't respawn a child, it logs `<name>: <why>; not respawning`, where `<why>` is `disabled locally`, `disabled until its register is answered`, `disabled in the dashboard`, or `taken over by another mcpwarp session`.

Pressing `r` on a stdio row restarts the child process and increments RESTARTS:

<!-- SCREENSHOT: stale (shows v0.2.4). Recapture `mcpwarp up` v0.3.0 TUI right after pressing `r` on the stdio row: RESTARTS showing a non-zero count, both servers `active`, header `mcpwarp up  <STATE>  session=…  latency=Nms  streams=N  bytes=N`, footer `q quit  ? help  ↑↓/jk select  l logs  c copy URL  r restart  d disable  e enable`. -->
![mcpwarp up TUI after restarting the stdio server with r, showing 4 restarts and both servers active](../../../../assets/screenshots/tui-up-restart.png)

#### Plain output (`--no-tui`)

Each line starts with a glyph: `✓` active, `✗` rejected or taken over, `·` pending or disabled.

On a server line, `!` is the fallback for a state the renderer doesn't know; it shouldn't appear in v0.3.0. On an error line, `!` marks a warning-level error.

| Line | Format |
| --- | --- |
| Server | `<✓\|✗\|·\|!> name: state[ URL][ (CODE)][: message][ · hint]` |
| Connection | `<glyph> connection <state> session=<s>[ reason=<text>]` |
| Error | `✗ CODE: message[ service=name][ · hint]` |

For example:

```
✓ notes: active https://notes-anatoly.tunnel.mcpwarp.io/mcp
```

#### Disconnect reasons

The TUI header and the plain `reason=` field use these: `not logged in`, `session expired`, `tunnel URL not found`, `connection failed`, `connection limit`, `token refresh failed`, `HTTP <n>`, `closed by the tunnel`, `network error`, or the lowercased name of a protocol error.

#### Update notice

Once a newer release exists, `mcpwarp` prints:

```
A new release of mcpwarp is available: <current> → <latest>
To upgrade, run: <command>
```

In the TUI it shows in the log pane as `[update/warn]`. The upgrade command depends on how you installed:

| Installed with | Upgrade command |
| --- | --- |
| Homebrew | `brew update && brew upgrade --cask mcpwarp` |
| Scoop | `scoop update; scoop update mcpwarp` |
| deb/rpm/apk (binary in `/usr/bin`) | `use your package manager (apt/dnf/apk) or download from https://github.com/mcpwarp/cli/releases/latest` |
| Anything else | `download from https://github.com/mcpwarp/cli/releases/latest` |

The check is skipped when `CI` or `MCPWARP_NO_UPDATE_NOTIFIER` is set, or when stderr isn't a terminal. The result is cached for 24 hours. There's no `update` command.

### `mcpwarp dashboard`

Prints the dashboard URL, then opens it in your browser.

## Global flags

- `--config <path>` — path to config.json (default: `~/.mcpwarp/config.json`).
- `--issuer <url>` — auth server URL, overrides `MCPWARP_AUTH_URL` (default: `https://auth.mcpwarp.io`).
- `--connect-url <url>` — tunnel WebSocket URL, overrides `MCPWARP_CONNECT_URL` (default: `wss://connect.mcpwarp.io`).
- `--verbose` — print debug-level logs to stderr (never includes tokens).
- `--version` — print the CLI version.

## Exit codes

- `0` — clean exit.
- `1` — runtime failure.
- `2` — bad usage or invalid config.
- `130` — interrupted (SIGINT).
- `143` — terminated (SIGTERM).

## Releases

Current release: [v0.3.0](https://github.com/mcpwarp/cli/releases/tag/v0.3.0).

- **v0.3.0** — Breaking: only `/mcp` is forwarded (other paths `404`, odd request targets `400`, unknown host `503`). Rows update live, the header shows the disconnect reason, new `taken_over` state, per-server plain lines with `reason=`, whole-register errors mark servers `rejected`, `DISABLED` code, `OVERLOADED` and temporary errors re-sent automatically (1 s to 30 s), narrower `No service could be registered.` rule, quit waits up to 2 s for unregister, stdio requests wait up to 5 s for a respawn.
- **v0.2.7** — `up` keeps running when the first reply mixes disabled and refused servers.
- **v0.2.6** — Messages from a replaced connection are ignored.
- **v0.2.5** — Take-overs are respected; configs with more than 100 servers are refused.
- **v0.2.4** — Upgrade hints refresh the tap/bucket first.
- **v0.2.3** — Default dashboard URL is `https://web.mcpwarp.io`.
- **v0.2.2** — `rejected` state shown; `c` copies the URL; long URLs move to their own line.
- **v0.2.1** — Other commands wait for an in-flight update check.

See [Environment variables](/docs/reference/environment-variables/) for the env var equivalents of `--issuer` and `--connect-url`, and [Troubleshooting](/docs/how-to/troubleshooting/) for what error messages mean.
