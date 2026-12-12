---
title: MCP Warp Desktop app
description: The MCP Warp Desktop app gives local MCP servers a public URL from a window and a tray icon, and runs npm or PyPI servers for you. macOS, Windows, Linux.
---

**The Desktop app is the same mcpwarp tunnel as the CLI, in a window with a menu bar or tray icon, and it can install and run npm and PyPI MCP servers for you.**

You sign in, add a server, and the app gives it a public address like `https://notes-anatoly.tunnel.mcpwarp.io/mcp`. Paste that address into Claude, ChatGPT or another AI app. No terminal and no config file to edit.

<!-- SCREENSHOT: Desktop app sign-in hero: the "mcpwarp" title, the Sign in button and the "Use an access token instead" link below it. -->

## What it does

- **Forwards a server that's already running.** If you start an MCP server yourself and it listens on a port, the app forwards it. See [Add a server](/docs/desktop/add-a-server/#running-on-my-computer).
- **Runs a package for you.** Paste the `npx …` or `uvx …` line from a server's instructions, and the app installs the package from npm or PyPI once, starts its program directly, and keeps it running. Node.js 24.21.0 and uv 0.12.19 come bundled on every platform, and packages always use them, never ones on your system. No Python is bundled: for PyPI packages, uv downloads its own Python the first time and never uses a system Python. See [Add a server](/docs/desktop/add-a-server/#from-a-package).
- **Shows each server's public address** with a **Copy** button, and step-by-step help for adding it to an AI app.
- **Lives in the menu bar or system tray**, so it keeps working when the window is closed. See [Settings](/docs/desktop/settings/).

<!-- SCREENSHOT: Desktop app server list: app bar with "Connected · you@example.com · 2 of 2 online" followed by Sign out, then the Dashboard ↗, Docs ↗ and Settings buttons, two server rows each with a public URL pill and Copy button, and the Pause, Logs, Settings and Remove icon buttons on a row. -->

## Platforms

| Platform | Installers |
| --- | --- |
| macOS 13.5 or later, Apple silicon (arm64) | `mcpwarp_aarch64.dmg` |
| Windows x64 | `mcpwarp_x64-setup.exe` |
| Windows arm64 | `mcpwarp_arm64-setup.exe` |
| Linux x64 | `mcpwarp_amd64.deb` (Debian, Ubuntu) and `mcpwarp_amd64.AppImage` (other distributions). Needs glibc 2.35 or newer. |
| Linux arm64 | `mcpwarp_arm64.deb` (Debian, Ubuntu) and `mcpwarp_aarch64.AppImage` (other distributions). Needs glibc 2.35 or newer. |

There is no build for Intel Macs, and no universal macOS build. The `.deb` packages are built on Ubuntu 22.04.

## Install

Download the installer for your system from the [download page](/download/).

### macOS

Open the `.dmg` and drag the app into Applications.

macOS builds are signed and notarized, so the app opens without a Gatekeeper warning.

### Windows

Run the setup installer. The x64 installer also runs on Windows on Arm, but arm64 machines should use `mcpwarp_arm64-setup.exe`.

The installers aren't code-signed yet. On first run, Windows SmartScreen shows "Windows protected your PC": click **More info**, then **Run anyway**. If Smart App Control is turned on, Windows blocks the installer outright.

### Linux

Install the `.deb` with your package manager, or make the AppImage executable and run it:

```sh
sudo apt install ./mcpwarp_amd64.deb
```

```sh
chmod +x ./mcpwarp_amd64.AppImage
./mcpwarp_amd64.AppImage
```

On arm64 machines, use `mcpwarp_arm64.deb` or `mcpwarp_aarch64.AppImage` instead.

On GNOME the tray icon may not show up. The app still works from its window.

## Updates

The app doesn't update itself. When a newer release is out, the app bar shows an **Update available** button that opens the release page; download and install the new version from there. The packages it runs for you don't update by themselves either: each one stays on the version it was added with until you remove it and add it again.

## Running the app and the CLI on one account

The app and the [CLI](/docs/get-started/) use the same account and the same tunnel. You can sign in to both, but each server name can only be served from one place at a time.

- If the CLI starts a server with the same name the app is serving, the newer connection takes that server over. The app shows "Taken over by another copy of mcpwarp" and tells you: "Another copy of mcpwarp on your account took over. Reconnect to bring your servers back here."
- Each account has a limit on how many copies of mcpwarp can be connected at once. Past it, the app shows "Too many devices connected on this account". See [Limits and quotas](/docs/reference/limits-and-quotas/).

Opening the app a second time on the same computer just brings up the window that's already running.

The app keeps its own settings and doesn't read the CLI's `~/.mcpwarp` folder, so servers you set up in one don't show up in the other. See [Where the app keeps its settings](/docs/desktop/settings/#where-the-app-keeps-its-settings).

## Next steps

1. [Sign in](/docs/desktop/sign-in/).
2. [Add a server](/docs/desktop/add-a-server/).
3. Add its public address to [Claude](/docs/how-to/connect-claude/) or [ChatGPT](/docs/how-to/connect-chatgpt/).

If something goes wrong, see [Desktop troubleshooting](/docs/desktop/troubleshooting/).
