# Security Policy

CampaignCue handles Instagram account connections, encrypted access tokens, comment webhook events, private reply delivery, billing state, and campaign logs.

Please report security issues privately through the repository security channel or the owner contact channel. Do not open public issues for vulnerabilities involving authentication, token handling, webhook verification, billing webhooks, workspace isolation, or DM delivery abuse.

## Security priorities

- Encrypt Instagram tokens at rest.
- Verify Meta and Stripe webhooks.
- Prevent duplicate private replies.
- Enforce workspace isolation.
- Enforce monthly DM and automation limits.
- Record failed, skipped, and retried delivery states.
