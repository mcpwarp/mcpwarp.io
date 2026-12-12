---
title: Desktop app settings
description: MCP Warp Desktop app settings, the Stop all traffic switch, the menu bar and tray menu, what closing the window does, and where the app stores its config.
---

**Open Settings from the app bar, the tray or menu bar menu, or ⌘, on macOS; the switch that stops all traffic is in the window footer.**

## App bar

The bar at the top of the window shows the connection status, like "Connected · you@example.com · 2 of 3 online": your account's email (or your username if there's no email) and how many of your servers are online. Other states are "Signed out", "Starting", "Connecting", "Reconnecting in {n} s", "All traffic stopped", "Not connected", "Too many devices connected on this account" and "This version of mcpwarp is too old". Next to it:

- **Update available: {version}** (or "Update available" / "Update"), when a newer release is out. The app checks 30 seconds after launch and then daily; you can turn the check off in Settings. The tooltip says "mcpwarp {version} is out. Opens its release page; nothing is installed." Clicking it opens the GitHub release page. The app doesn't update itself.
- **Reconnect**, shown when you're signed in and the tunnel is closed.
- **Sign out**, which asks "Sign out of mcpwarp?". See [Sign in](/docs/desktop/sign-in/#sign-out).
- "Staying awake", shown while [Keep this computer awake](#keep-this-computer-awake) is holding the computer awake.
- **Dashboard ↗** and **Docs ↗**, which open [web.mcpwarp.io](https://web.mcpwarp.io) and these docs in your browser.
- **Settings**.

<!-- SCREENSHOT: Desktop sign-out dialog: "Sign out of mcpwarp?" with its confirm and cancel buttons. -->

<!-- SCREENSHOT: Desktop banners and notices: a notice shown above the server list, e.g. "Another copy of mcpwarp on your account took over. Reconnect to bring your servers back here." -->

## General

| Setting | What it does |
| --- | --- |
| **Launch at login** | Starts the app when you log in to your computer. It starts hidden or minimized, following the same rule as [closing the window](#closing-the-window). |
| **Show in menu bar** (macOS) / **Show in system tray** (Windows, Linux) | Shows the app's icon in the menu bar or tray. |
| **Hide from Dock — live in the menu bar** (macOS) / **Hide from taskbar — live in the system tray** (Windows) | Removes the app from the Dock or taskbar so it only lives in the menu bar or tray. Linux can't do this: "This system can't hide mcpwarp from the taskbar." |
| **Quit mcpwarp** | Quits the app. Shown on Linux always, and on Windows when the tray icon is off, since then there's no tray menu to quit from. |
| **Keep this computer awake** | Stops your computer from sleeping, so your servers stay reachable. See below. |

### Keep this computer awake

Turning it on asks "Keep this computer awake?". Click **Keep awake** to turn it on or **Not now** to leave it off. While it's on, the app bar shows "Staying awake".

<!-- SCREENSHOT: Desktop keep-awake confirm: "Keep this computer awake?" with Not now and Keep awake. -->

## Runtimes

Shows the versions of Node.js and uv that came with the app. The app uses them to run [package servers](/docs/desktop/add-a-server/#from-a-package).

## Advanced

Here you can change the **Tunnel**, **Sign-in** and **Dashboard** URLs the app talks to. You don't need these unless you were given different ones. **Save and reconnect** applies your changes. **Reset to defaults** puts the original URLs back.

<!-- SCREENSHOT: Desktop Settings sheet scrolled to show General (Launch at login, Show in menu bar, Hide from Dock — live in the menu bar, Keep this computer awake), Runtimes with Node and uv versions, and Advanced with the Tunnel, Sign-in and Dashboard URL fields, Reset to defaults and Save and reconnect. -->

## Stop all traffic

The **Stop all traffic** button in the window footer cuts off every public address at once. Its hint reads "Your servers go offline for every app right away. You stay signed in, and nothing is deleted." It closes the tunnel immediately and aborts requests in progress. The footer then shows "All traffic stopped" and a **Resume traffic** button. It stays stopped across relaunches until you click **Resume traffic**. The same switch is in the [tray or menu bar menu](#menu-bar-and-tray).

It only stops traffic. The servers the app started for you keep running on your computer.

| | Stop all traffic | Pause / Pause all servers |
| --- | --- | --- |
| Public addresses | Offline | Offline |
| Servers the app started | Keep running | Stopped |
| After a relaunch | Still stopped until **Resume traffic** | Still paused, not started |

**Pause** is on each server's row; **Pause all servers** is in the tray or menu bar menu.

<!-- SCREENSHOT: Desktop window footer after Stop all traffic: "All traffic stopped" with the Resume traffic button. -->

## Menu bar and tray

On macOS the icon sits in the menu bar; on Windows and Linux, in the system tray. On GNOME the tray icon may not appear. The icon is green when you're signed in and connected, and neutral otherwise.

The menu has:

- A status line.
- **Open mcpwarp**
- **Settings…**
- **Dashboard**
- **Docs**
- **Pause all servers** / **Resume all servers**
- **Stop all traffic** / **Resume traffic**
- **Quit mcpwarp**

<!-- SCREENSHOT: Desktop tray / menu bar menu open: status line, Open mcpwarp, Settings…, Dashboard, Docs, Pause all servers, Stop all traffic, Quit mcpwarp, with the green connected icon. -->

### macOS app menu

On macOS the app also has a regular menu bar: the app menu with About, **Settings…** (⌘,), Services, Hide, Hide Others, Show All and Quit; Edit; Window; and Help with "mcpwarp Docs" and "Dashboard". Windows and Linux have no menu bar.

<!-- SCREENSHOT: macOS menu bar with the mcpwarp app menu open: About, Settings… ⌘,, Services, Hide, Hide Others, Show All, Quit. -->

## Closing the window

Closing the window doesn't quit the app. Your servers keep running.

| OS | Closing the window |
| --- | --- |
| macOS | Hides it. Get it back from the Dock or the menu bar icon. |
| Windows | Hides it when the tray icon is on. Minimizes it when the tray icon is off. |
| Linux | Minimizes it. |

To quit, use **Quit mcpwarp** in the tray or menu bar menu, the macOS app menu, or Settings on Linux and on Windows without a tray icon.

## Where the app keeps its settings

The app has its own `config.json` in the operating system's app config folder:

| OS | `config.json` |
| --- | --- |
| macOS | `~/Library/Application Support/io.mcpwarp.desktop/config.json` |
| Windows | `%APPDATA%\io.mcpwarp.desktop\config.json` |
| Linux | `$XDG_CONFIG_HOME/io.mcpwarp.desktop/config.json`, or `~/.config/io.mcpwarp.desktop/config.json` |

The file carries a format version (`"version": 2`) and holds your servers' names, targets and whether they're on, plus the names of their settings. The app reads it once at launch and rewrites it on every save, so edit it only while the app is quit.

Your sign-in and the values of server settings like API keys aren't in it. They're in your system keychain under the service `io.mcpwarp.desktop`: the macOS Keychain, the Windows Credential Manager, or the Linux Secret Service (a provider such as GNOME Keyring must be running).

Log files, one per day, kept for 7 days:

| OS | Logs |
| --- | --- |
| macOS | `~/Library/Logs/io.mcpwarp.desktop/` |
| Windows | `%LOCALAPPDATA%\io.mcpwarp.desktop\logs\` |
| Linux | `~/.local/share/io.mcpwarp.desktop/logs/` |

This is separate from the CLI. The app never reads `~/.mcpwarp`, and the CLI doesn't read the app's file, so servers added in one don't appear in the other.
