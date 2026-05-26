# CampaignCue Landing Source

CampaignCue is an Instagram Campaign OS for creators, brands, and agencies. It turns comments on posts and reels into compliant private replies, tracked links, campaign logs, and client-ready reporting.

This folder contains the adapted landing-page source:

- `apps/landing-page` - TanStack Start/Vite landing app
- `packages/ui` - shared UI primitives used by the landing app

## Run locally

```bash
bun install
bun run dev
```

The landing app runs on `http://localhost:3003`.

## Product positioning

CampaignCue is not positioned as a simple auto-DM toggle. The public story is campaign-first:

- Official Meta API workflow
- Keyword campaigns for reels and posts
- Private replies from comment events
- Tracked links and campaign analytics
- Agency workspaces and shareable reports
- Usage-aware SaaS billing limits

## Launch notes

Before public launch, review upstream source licensing, replace placeholder legal docs with counsel-approved terms, configure production URLs, and connect this landing app to the hosted CampaignCue SaaS entry point.
