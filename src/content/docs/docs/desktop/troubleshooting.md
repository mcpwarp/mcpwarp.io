---
title: Desktop app troubleshooting
description: What MCP Warp Desktop app messages mean and how to fix them, from sign-in and port errors to package test failures and tunnel rejections.
---

**Look up the message the Desktop app shows to find out what it means and how to fix it.**

`{n}`, `{command}`, `{pkg}` and similar stand for the port, program or package name the app fills in. For errors at the public URL or in your AI app, see the main [Troubleshooting](/docs/how-to/troubleshooting/) page.

## Sign-in

Failure screens are titled "The code expired", "Sign-in was declined", "Can't reach mcpwarp" or "Sign-in didn't finish". See [Sign in](/docs/desktop/sign-in/).

| Message | Meaning | Fix |
| --- | --- | --- |
| "Couldn't reach the mcpwarp sign-in service. Check your internet connection and try again." | The app couldn't talk to the sign-in service. | Check your internet connection, then **Try again**. If you changed the Sign-in URL under [Advanced](/docs/desktop/settings/#advanced), check it or **Reset to defaults**. |
| "The sign-in code expired. Start again to get a new one." | The code ran out before you approved it. | **Try again** for a new code and approve it before the timer ends. |
| "The code expired before it was approved. Start again for a new one." | Same as above. | **Try again** for a new code. |
| "Sign-in was declined in the browser." | The request was declined in the browser. | **Try again** and approve it. |
| "That sign-in is no longer valid. Please start again." | The pending sign-in can't be used any more. | **Try again**. |
| "The sign-in service sent an unexpected answer. Try again in a moment." | The sign-in service replied with something the app didn't expect. | Wait a moment, then **Try again**. |
| "That doesn't look like an mcpwarp access token. It should start with mcpwarp_pat_." | What you pasted into **Access token** isn't a personal access token. | Paste the whole token from the dashboard, starting with `mcpwarp_pat_`. |
| "Couldn't use the system keychain to store your sign-in." | The app couldn't save your sign-in to the system keychain. | Make sure your system keychain is unlocked, then try again. |

## Running servers

These show up on a server's row. The row states are "Keeps stopping", "Couldn't start" and "Couldn't install"; each offers **Try again**. Open **Logs** on the row to see what the server printed.

| Message | Meaning | Fix |
| --- | --- | --- |
| "This copy of mcpwarp is missing its Node.js/Python tools. Reinstall mcpwarp." | The Node.js or uv tools that come with the app are missing. | Reinstall the app. |
| "Couldn't find the program “{command}” on this computer." | The program the server runs doesn't exist on this computer. | Check **Program to run** under **More options**, or the **Command** of a custom command. |
| "This computer doesn't allow running “{command}”." | The operating system refused to start the program (permission denied). The row shows "Couldn't start". | Make sure your system lets that program run, then click **Try again**. The app doesn't retry it by itself. |
| "Couldn't start “{command}”: {e}." | The program failed to start. The reason follows the colon. | Fix what the reason says, then **Try again**. |
| "Keeps stopping" | The server starts, then exits, again and again. | Open **Logs** to see why. Check the server's **Options** and **Settings**. |
| "Couldn't start" | The server didn't start. | Open **Logs**, fix the cause, then **Try again**. |
| "Couldn't install" | The package didn't install. | Check the package name and **Version**, then **Try again**. |

## Ports

| Message | Meaning | Fix |
| --- | --- | --- |
| "Port {n} is in use by another program. Close it, or set another port under More options." | A package that runs as a web server wanted a port that's already taken. | Close the other program, or set a different **Port** under **More options**. |
| "Port {n} is taken" | Shown in the test results. Same as above. | Same as above. |
| "Another program on this computer is using port {n}…" | Shown in the test results. Same as above. | Same as above. |

## Package test results

What the test behind **Test only** and **Add server** on the [From a package](/docs/desktop/add-a-server/#from-a-package) form can report. For some failures **Add server** offers **Add anyway**; see [the footer buttons](/docs/desktop/add-a-server/#from-a-package).

| Message | Meaning | Fix |
| --- | --- | --- |
| "No {registry} package called “{pkg}”." | npm or PyPI has no package with that name. | Check the spelling, and that **Where it's from** is the right registry. PyPI has no name suggestions, so the name must be exact. |
| "Can't check {registry} right now (offline?)." | The app couldn't reach npm or PyPI. | Check your internet connection and try again. |
| "Couldn't find it" | The package couldn't be found. | Check the package name and **Where it's from**. |
| "Couldn't install" | The package didn't install, or the system refused to run its installer. | As the panel says, "Check the package name and your internet connection." Also check **Version**. |
| "It stopped right away" | The server exited as soon as it started. | Check **Options for the server** and **Settings**. |
| "It started, but didn't answer like an MCP server" | Something ran, but it didn't speak MCP. | Check that the package is an MCP server, and its **Options for the server**. |
| "It took too long to answer" | One of three fixed time limits ran out, which you can't change: "The install didn't finish in 10 minutes. Check your internet connection.", "It didn't say hello within 25 seconds." or "It didn't list its tools within 30 seconds." | For the install, check your internet connection and try again. For PyPI packages the hello message adds "A first Python run can be slow; try again." For hello or listing timeouts in **Add server**, you can click **Add anyway**. |
| "This one runs as a web server" | The package starts a web server instead of talking over stdio. | Under **More options**, set **How it talks to mcpwarp** to **Web server (HTTP)**. |
| "Its web address never opened" | It's set to run as a web server, but nothing started listening. | Check **Port** and **Path** under **More options**. |

## Tunnel and account

These show in the app bar or on server rows. Each "Rejected" and "Taken over" row has **Try again**, which is disabled while the app is offline ("Available once mcpwarp is back online").

| Message | Meaning | Fix |
| --- | --- | --- |
| "Not connected" | The app isn't connected to the tunnel. | Check your internet connection and click **Reconnect**. |
| "This version of mcpwarp is too old" | The tunnel no longer accepts this version of the app. | Install the latest version from the [download page](/download/). The app doesn't update itself. |
| "Too many devices connected on this account" | Your account already has the most copies of mcpwarp connected that it's allowed. | Close the app or `mcpwarp up` on another computer. See [Limits and quotas](/docs/reference/limits-and-quotas/). |
| "Taken over by another copy of mcpwarp" | Another copy of mcpwarp on your account, like the CLI on another computer, started a server with the same name, and it took over. | Stop the other copy, then click **Try again** or **Reconnect**. |
| "Another copy of mcpwarp on your account took over. Reconnect to bring your servers back here." | Same as above. | Click **Reconnect**. |
| "Rejected: name not allowed" | The tunnel refused the server's name. | Remove the server and add it again under a name with lowercase letters, numbers and hyphens, up to 30 characters. |
| "Rejected: choose a username first" | Your account has no username yet. | Click **Choose a username**, or sign in at [web.mcpwarp.io](https://web.mcpwarp.io) and choose one, then **Try again**. |
| "Rejected: server limit reached" | "Your plan's server limit is reached. Upgrade, or pause or remove another server, then try again." | Click **Upgrade**, or pause or remove another server, then **Try again**. See [Limits and quotas](/docs/reference/limits-and-quotas/) and [Manage your subscription](/docs/how-to/billing/). |
| "Rejected: name already in use" | "Another server on your account already uses this name. Remove this one and add it under a new name." | Remove the server and add it again under a new name. |
| "Paused from dashboard" | The server was turned off in the dashboard. | Turn it back on in the [dashboard](https://web.mcpwarp.io). |

## Config and settings

| Message | Meaning | Fix |
| --- | --- | --- |
| "You already have a server called “{n}”." | Another server has this name. | Pick a different **Name**. |
| "That name won't work: {e}." | The name breaks the naming rules. The reason follows the colon. | Use lowercase letters, numbers and hyphens. |
| "The command is empty." | The **Command** field of a custom command is blank. | Fill in the command line. |
| "Couldn't save your {what}: {e}." | The app couldn't write its `config.json`. `{what}` is "servers" or "settings", the reason follows the colon, and a last sentence says what was kept, like "“{name}” was not added." | Make sure the [config file](/docs/desktop/settings/#where-the-app-keeps-its-settings) and its folder are writable, then do it again. |
| "These settings are too long to keep in the system keychain. Shorten them and try again." | The server's settings are too big for the system keychain. | Shorten them and try again. |
| "Every setting needs a name." | A settings row has a value but no name. | Name it, or remove the row. |
| "“X” can't be a setting name. Use letters, numbers and _." | The setting name has characters that aren't allowed. | Use only letters, numbers and `_`. |
| "“X” is listed twice." | Two settings rows have the same name. | Remove one. |

## Still stuck?

See [Get help](/docs/get-help/).
