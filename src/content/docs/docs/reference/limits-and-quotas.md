---
title: Limits and quotas
description: Plan tiers, what counts as a request, when the counter resets, and what happens over quota.
---

**Three plans are available: Free (100 requests/month, 1 server), Plus ($3/month or $30/year, unlimited requests), and Pro ($5/month or $50/year, unlimited requests and servers).**

## Plans

| Plan | Price | Requests | Servers |
| --- | --- | --- | --- |
| Free | $0 | 100/month | 1 |
| Plus | $3/month or $30/year | Unlimited | 1 |
| Pro | $5/month or $50/year | Unlimited | Unlimited (fair use) |

Usage on every plan is monitored for fair use and abuse. See [Fair Use and Abuse Monitoring](/terms/#fair-use-and-abuse-monitoring) in the Terms.

## Tunnel limits

These apply to every plan, Free through Pro.

| Limit | Cap | What happens over it |
| --- | --- | --- |
| Concurrent `mcpwarp up` agents | 10 per account | A connection over the limit is closed with code `4014` and `CONNECTION_LIMIT: too many agent connections for this account (limit 10)`. The limit is enforced per tunnel node, so the exact point where it trips can vary. The CLI doesn't exit — it waits a random time of up to 60 seconds, retries, and reconnects once another agent closes. |
| Servers per `mcpwarp up` | 100 | The CLI refuses a config with more than 100 servers: `servers: config has N servers; the limit is 100, remove some` (exit code `2`). If more than 100 reach the tunnel in one register, it answers `TOO_MANY_SERVICES` and none of them register. This is per `mcpwarp up`, not an account-wide total. All of them share one connection. |
| Request body | 4 MiB | `413` `{"error":"request body too large"}`. |
| Request head (request line plus headers) | 64 KiB | `431` `request head too large`. |
| Time to send the request head | 10 seconds | The stream is reset. |
| Messages in flight on the tunnel | 256 per tunnel node | The tunnel answers `OVERLOADED` and drops the message. The CLI re-sends it by itself after 1 s, then 2 s, and so on, capped at 30 s. |
| Time for your local server to start responding | 30 seconds | `504` `local server timed out` if no response headers arrive in time. |
| Stream resumption after a reconnect | none | Requests in flight when the connection drops are lost; the client has to send them again. |
| New connections | rate limited | The tunnel answers `429` or `503` with `Retry-After`. The CLI waits and retries by itself. |

## What counts as a request

One HTTP request an MCP client makes to your public URL counts as one request against your quota.

## Reset

The usage counter resets at the start of each UTC month.

## Over quota

Two different limits can block you, and they show up in different places.

**Monthly requests.** The request quota is a hard block: once your plan's monthly requests (100 on Free) are used up, each request to your public URL gets `429` with a JSON body:

```json
{ "error": "quota_exceeded", "message": "..." }
```

**Servers.** When you register more servers than your plan allows (1 on Free and Plus), the tunnel refuses the register and `mcpwarp up` shows the server as `rejected` with:

```
QUOTA_EXCEEDED ... upgrade your plan at https://web.mcpwarp.io/settings to add more servers
```

See [Troubleshooting](/docs/how-to/troubleshooting/) for both.

Upgrade from Settings > Billing in the dashboard. See [Manage your subscription](/docs/how-to/billing/).

## Downgrading

Downgrading below your current server count doesn't delete servers — it only blocks creating new ones until you're back within your plan's limit. On Free, the 100-requests-per-month cap applies starting from your next request. See [Manage your subscription](/docs/how-to/billing/).

See [Pricing](/pricing/) for plan details.
