---
title: Sign in to the Desktop app
description: Sign in to the MCP Warp Desktop app with your browser or a personal access token, where the app keeps your sign-in, and how to sign out.
---

**Sign in with your browser, or paste a personal access token if you'd rather not use one.**

The app uses the same MCP Warp account as the CLI and the dashboard. If you don't have an account yet, sign in at [web.mcpwarp.io](https://web.mcpwarp.io) first and choose a username. Your username is part of every public address.

## Sign in with your browser

1. Open the app. You see the "mcpwarp" title and a **Sign in** button.
2. Click **Sign in**. The button shows "Opening sign-in…" while the app gets a code.
3. The app shows "Approve this computer" and a short code, with the line "Check that your browser shows the same code, then approve it."
4. Click **Open browser** if your browser hasn't opened on the sign-in page. **Copy code** puts the code on your clipboard if you need to type it in.
5. Sign in in the browser, check that the code matches the one in the app, and approve it.
6. While it waits, the app shows "Waiting for you to approve…" and "Code works for m:ss more." with the time left. Click **Cancel** to give up and go back.

Once you approve, the app opens your server list.

<!-- SCREENSHOT: Desktop sign-in hero: "mcpwarp" title, Sign in button, and the "Use an access token instead" link. -->

<!-- SCREENSHOT: Desktop device-code approval screen: "Approve this computer", "Check that your browser shows the same code, then approve it.", the code, Copy code and Open browser buttons, "Waiting for you to approve…", "Code works for m:ss more." and Cancel. -->

## Sign in with an access token

Use this when you can't or don't want to approve in a browser.

1. Create a personal access token on the dashboard at [web.mcpwarp.io](https://web.mcpwarp.io). It's shown only once, so copy it.
2. In the app, click **Use an access token instead** under the **Sign in** button.
3. Paste the token into **Access token**. It starts with `mcpwarp_pat_`. The hint under the field reads "Create one on the dashboard. It stays in your system keychain."
4. Click **Sign in**. **Back** returns to the first screen.

<!-- SCREENSHOT: Desktop access-token form: "Access token" field with the mcpwarp_pat_… placeholder, the hint "Create one on the dashboard. It stays in your system keychain.", and the Sign in and Back buttons. -->

## If sign-in fails

The app shows a screen with what went wrong, plus **Try again** and **Back**. The title is one of "The code expired", "Sign-in was declined", "Can't reach mcpwarp" or "Sign-in didn't finish", with a message from the table below.

<!-- SCREENSHOT: Desktop sign-in failed screen, e.g. title "The code expired" with its message and the Try again and Back buttons. -->

| Message | Meaning | Fix |
| --- | --- | --- |
| "Couldn't reach the mcpwarp sign-in service. Check your internet connection and try again." | The app couldn't talk to the sign-in service. | Check your connection, then **Try again**. |
| "The sign-in code expired. Start again to get a new one." | You didn't approve the code in time. | Click **Try again** for a new code, and approve it before the timer runs out. |
| "The code expired before it was approved. Start again for a new one." | Same as above. | Click **Try again** for a new code. |
| "Sign-in was declined in the browser." | Someone declined the request in the browser. | Click **Try again** and approve it this time. |
| "That sign-in is no longer valid. Please start again." | The sign-in the app was waiting on can't be used any more. | Click **Try again**. |
| "The sign-in service sent an unexpected answer. Try again in a moment." | The sign-in service replied with something the app didn't expect. | Wait a moment, then **Try again**. |
| "That doesn't look like an mcpwarp access token. It should start with mcpwarp_pat_." | What you pasted isn't an access token. | Copy the whole token from the dashboard, starting with `mcpwarp_pat_`. |
| "Couldn't use the system keychain to store your sign-in." | The app signed you in but couldn't save it to your system keychain. | Make sure your system keychain is unlocked, then try again. |

More messages are in [Desktop troubleshooting](/docs/desktop/troubleshooting/).

## Where your sign-in is kept

The app keeps your sign-in in your operating system's keychain, under the service name `io.mcpwarp.desktop`. The settings you give your servers, like API keys, go there too, not into the app's config file.

The app doesn't share a sign-in with the CLI. The CLI keeps its own under `~/.mcpwarp/credentials/`, so you sign in to each one separately.

## Sign out

Click **Sign out** in the app bar at the top of the window. The dialog asks "Sign out of mcpwarp?" with "Your servers stop being public until you sign in again." Click **Sign out**, or **Cancel** to stay signed in.

Signing out:

- closes the tunnel, so your public addresses go away;
- deletes your sign-in from the system keychain;
- shows the sign-in screen.

It keeps:

- servers the app started, which keep running on your computer (they stop only when you pause or remove them or quit the app);
- your server list in `config.json`;
- your servers' setting values in the keychain (removed only when you remove the server);
- installed packages, caches and logs.

See [Settings](/docs/desktop/settings/#app-bar) for the rest of the app bar.
