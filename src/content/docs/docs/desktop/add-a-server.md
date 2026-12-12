---
title: Add a server in the Desktop app
description: Add a local MCP server to the MCP Warp Desktop app, forward a running one or install it from npm or PyPI, then copy its public URL into Claude or ChatGPT.
---

**Pick "Running on my computer" if your MCP server is already listening on a port, or "From a package" to let the app install and run it from npm or PyPI.**

## Choose where the server comes from

With no servers yet, the window shows "Add your first server" and the choices right away. Otherwise click **Add server**.

| Card | Use it when |
| --- | --- |
| **Running on my computer** | You start the server yourself and it serves MCP over HTTP on a local port. The app only forwards it. |
| **From a package** | "Install a server from npm or PyPI and run it here." The server's instructions give you an `npx …` or `uvx …` line, or a JSON block to paste into a client config. This is the way to run a stdio server in the app. |
| **Custom command** | "Run a program on this computer. For developers." Hidden unless developer mode is on. See [Custom command](#custom-command-developers-only). |

If **From a package** shows "Not in this build", this copy of the app was built without its Node.js and uv tools and can't run packages.

<!-- SCREENSHOT: Desktop empty state: "Add your first server" with the "Running on my computer" and "From a package" source cards. -->

<!-- SCREENSHOT: Desktop "Add server" chooser over an existing server list, showing the source cards. -->

## Running on my computer

1. Click **Add server** → **Running on my computer**.
2. In **Port or address** (placeholder `3000  or  http://localhost:3000/mcp`), type the port your server prints when it starts, like `3000`, or a full address like `http://localhost:3000/mcp`. As the hint says, "The port your server prints when it starts is enough. mcpwarp adds the rest."
3. The app shows "mcpwarp will forward to …" with the full local address, and **Change path**.
    - A port on its own means this computer and becomes `127.0.0.1:<port>`. The note says "A port on its own means this computer. mcpwarp looks for the server at /mcp, then at /."
    - A typed `localhost:3000` stays `localhost`. With no path, the note says "No path given, so mcpwarp looks for the server at /mcp, then at /."

    If your server's MCP endpoint isn't at either, click **Change path** and fill in **Path**.
4. Click **Test connection**. It tries `/mcp` first and moves to `/` only if `/mcp` answered with something that isn't MCP. If it finds the server at `/`, the address is saved ending in `/`; otherwise it's saved with `/mcp`, even if nothing was found.
5. Check **Name**. The app suggests one from the port, like `local-3000`. See [Name rules](#name-and-settings-errors).
6. Click **Add server**, or **Cancel** to go back.

The server gets an address like `https://notes-anatoly.tunnel.mcpwarp.io/mcp`. Your server has to stay running for the address to work; the app doesn't start or stop it.

<!-- SCREENSHOT: Desktop "Running on my computer" form: "Port or address" filled with localhost:3000, "mcpwarp will forward to http://localhost:3000/" with the Change path link, "No path given, so mcpwarp looks for the server at /mcp, then at /.", Test connection with "Found it at http://localhost:3000/", the Name field with its suggested name, and Cancel / Add server. -->

## From a package

The app installs the package once per version and then starts its program directly; it doesn't run it through `npx` or `uvx`. It starts the server when you add it and every time the app launches, even when you're signed out or traffic is stopped, but not while the server is paused. Packages always use the Node.js and uv that come with the app, never ones on your system. No Python is bundled: uv downloads its own Python the first time you add a PyPI package and never uses a system Python.

1. Click **Add server** → **From a package**.
2. In **Package**, paste the setup from the server's instructions: an `npx` or `uvx` line, or the JSON block. The app fills in the package, where it's from, the version and the options. You can also type just a package name. For example:

    ```sh
    npx -y @modelcontextprotocol/server-filesystem ~/Documents
    ```

3. Under **Where it's from**, check it says "npm (JavaScript)" or "PyPI (Python)". Name suggestions only work for npm; PyPI has no search, so type the exact name.
4. **Version** shows `latest` as a placeholder. Once the app recognizes the package, it fills in the registry's latest version, like `2.5.2`, and says so under **Package**, like "Found: mcp-for-blender 2.5.2 on PyPI". The exact version is pinned when you add the server, even if you leave the field empty. It never updates by itself, and the only way to change it later is to remove the server and add it again.
5. **Options for the server** are the server's arguments, one per line.
6. Under **Settings**, click **+ Add setting** for each environment variable the server reads, like `GITHUB_TOKEN`. Each row has a name field, `=`, a hidden value field with **Show**/**Hide**, and **Remove**. There's no bulk paste, so add them one at a time. They're "Kept in your system keychain."
7. Open **More options** only if you need to:
    - **Program to run**: placeholder "the package's own", hint "Only for packages with more than one program." Left empty, the app runs the package's only program or, if it has several, the one named like the package. If none fits, the test says "This package has more than one program." and "Pick one under More options, then test again."
    - **Working folder**: defaults to "mcpwarp's own folder for this server".
    - **How it talks to mcpwarp**: **Direct (stdio)**, or **Web server (HTTP)** for packages that start a web server. With **Web server (HTTP)** you can set **Port** ("mcpwarp picks one") and **Path** ("mcpwarp finds it").
8. Check **Name**. It's filled in from the package name, like `mcp-for-blender`. See [Name rules](#name-and-settings-errors).
9. Read "This runs someone else's code on your computer." and tick **I trust this package**.
10. Click **Add server**. The idle hint reads "mcpwarp installs and tests it before adding it." The server starts as soon as it's added.

The footer buttons:

- **Test only** installs and tests the package without adding it. It needs a package name the app can read and **I trust this package** ticked.
- **Add server** runs the same test, then adds the server.
- While a test or add is running, **Stop** replaces **Cancel**. It cancels the test, which ends as "Stopped".
- **Add anyway** appears only when **Add server** (not **Test only**) ran a test that failed because the server stopped right away, didn't answer like an MCP server, looks like a web server, never opened its port, has no endpoint, or timed out saying hello or listing its tools. It replaces **Test only** and **Add server**, with the hint "mcpwarp will keep trying to start it after you add it.", and saves the server without a passing test. Changing any field makes it go away.

The test panel walks through "Finding the package", "Downloading and installing", "Starting it" and "Saying hello", plus "Adding it" for **Add server**. On success it shows "Works: {n} tool(s)" with up to 8 tool names. On failure it shows "Its last words:" with the server's last 6 output lines, **Show details** / **Hide details** and **Copy details**, and for packages that start a web server, a **Run as web server** button.

If the test fails, see [Package test results](/docs/desktop/troubleshooting/#package-test-results).

<!-- SCREENSHOT: Desktop "From a package" form: Package filled with "npx -y @modelcontextprotocol/server-filesystem ~/Documents", "Found: @modelcontextprotocol/server-filesystem <version> on npm" under Package, Where it's from set to "npm (JavaScript)", Version filled with the found version, Options for the server, one Settings row, I trust this package ticked, and the test panel showing a result, with Test only / Add server in the footer. -->

### What the app won't install

These are refused with a message:

- Docker servers: "Docker servers aren't supported yet."
- Packages with extras: "Packages with extras, like pkg[cli], aren't supported yet."
- Custom registries or extra packages: "Custom registries and extra packages aren't supported."

The app installs only from the public npm and PyPI registries. It doesn't read `~/.npmrc` or `uv.toml`, so private registries don't work.

A server that isn't published to npm or PyPI, like one you run from a cloned repository, can't be added this way. Use the [CLI](/docs/how-to/expose-a-stdio-server/), or the developer-only Custom command below.

## Custom command (developers only)

This card runs any program on your computer as a stdio server. It's hidden unless developer mode is on: start the app with `MCPWARP_DEV=1` (or `true`) set, or, with the app quit, add this to its `config.json` (see [Where the app keeps its settings](/docs/desktop/settings/#where-the-app-keeps-its-settings)):

```json
"dev_custom_command": true
```

Without it, the card simply isn't there. "It starts as soon as you add it, and whenever mcpwarp starts."

The form has:

- **Command**: the whole command line, like `npx -y @modelcontextprotocol/server-everything`. It's split on spaces, and quotes are respected.
- **More arguments**: one per line.
- **Settings**: the same environment variable rows as a package.
- **More options**: **Direct (stdio)** or **Web server (HTTP)**, with **Port** and **Path**.
- **Name**, then **Add server**.

<!-- SCREENSHOT: Desktop "Custom command" form (developer mode): Command, More arguments, Settings rows, More options with Direct (stdio) / Web server (HTTP), Name and Add server. -->

## Use the public address

Each server row shows its public address in a pill on the route line, with **Copy**. It changes to "Copied" when you click it. Until there's an address the row says "public address appears once online", or "paused, no public address" if you paused it.

For step-by-step help, click the round **?** button next to the server's name ("How to add this server to Claude, ChatGPT or another app"). It's shown only while the server has a public address. The "Add this server to an AI app" popover has tabs for **Claude**, **ChatGPT** and **Other**, each with steps, the address and a **Copy** button, and a "Step-by-step guide ↗" link. The full guides are [Connect Claude](/docs/how-to/connect-claude/) and [Connect ChatGPT](/docs/how-to/connect-chatgpt/).

Only the `/mcp` path is forwarded. Any other path at the public address returns `404`.

<!-- SCREENSHOT: Desktop connect popover "Add this server to an AI app" with the Claude tab selected, its steps, the public URL https://notes-anatoly.tunnel.mcpwarp.io/mcp with Copy, and the "Step-by-step guide ↗" link. -->

## Row actions

Each row has icon buttons. Hover for the name.

| Button | What it does |
| --- | --- |
| **Pause** / **Resume** | Pause stops the server's process, if the app started it, and takes its public address offline. It stays paused after a relaunch, and the row shows "Paused" and "paused, no public address". **Resume** brings it back. |
| **Logs** | Opens the logs drawer for this server. |
| **Settings** | Edits a package or custom-command server. Not shown for "Running on my computer" servers: "Only servers that run on this computer have settings." |
| **Remove** | Asks "Remove {name}? Any app using it will lose access." Click **Remove** to confirm or **Keep** to cancel. |

There's no restart button. When a server is in an error state, like "Keeps stopping", "Couldn't start" or "Couldn't install", the row offers **Try again**. To pause or resume every server at once, use the [tray or menu bar menu](/docs/desktop/settings/#menu-bar-and-tray).

<!-- SCREENSHOT: Desktop remove confirm: "Remove notes? Any app using it will lose access." with Remove and Keep. -->

## Logs

**Logs** opens a drawer titled "Logs" with the server's name. It holds the last 500 lines for that server:

- what the app did, like "Added", "Paused", "Resumed", "Starting", "Installed", "Listening on port N" and "Online at {url}";
- one line per public request, like `POST /mcp → 200 (12 ms)`;
- what the server itself printed.

**Clear** empties it, **Copy all** copies everything, and **Esc** closes it. With nothing yet it says "Nothing yet. Requests to this server show up here as they happen." The drawer is kept in memory only and is empty again after a restart; the same lines also go to daily log files, kept for 7 days (see [Where the app keeps its settings](/docs/desktop/settings/#where-the-app-keeps-its-settings)).

<!-- SCREENSHOT: Desktop logs drawer for a server: "Logs" heading with the server name, a few request lines, and the Clear, Copy all and Esc controls. -->

## Change a server's settings later

Click the row's **Settings** icon. The "Settings for {name}" sheet opens with the same fields. Settings you saved before show "saved; type to replace", so you don't see the old value; type a new one to change it. Click **Save**. "Saving restarts the server." The name and the package version can't be changed; remove the server and add it again.

<!-- SCREENSHOT: Desktop "Settings for github" sheet: a settings row with GITHUB_TOKEN and its value showing "saved; type to replace", the note "Saving restarts the server.", and the Save button. -->

## Name and settings errors

A name can use lowercase letters, digits and hyphens, must start and end with a letter or digit, and is at most 30 characters. Local servers get `local-<port>`. Packages get the package name without its scope, lowercased, with other characters turned into hyphens, without a leading `mcp-server-` or `server-` or a trailing `-mcp-server` or `-mcp`, cut to 30 characters. If that name is taken, the app adds `-2`, `-3` and so on. A server can't be renamed: remove it and add it again under the new name, which gives it a new public address.

| Message | Fix |
| --- | --- |
| "You already have a server called “{n}”." | Pick another **Name**. |
| "That name won't work: {e}." | Use lowercase letters, numbers and hyphens. The reason follows the colon. |
| "Every setting needs a name." | Fill in the name of each settings row, or remove the empty row. |
| "“X” can't be a setting name. Use letters, numbers and _." | Rename the setting using only letters, numbers and `_`. |
| "“X” is listed twice." | Remove one of the two rows. |
| "These settings are too long to keep in the system keychain. Shorten them and try again." | Shorten the values. |

The rest are in [Desktop troubleshooting](/docs/desktop/troubleshooting/).
