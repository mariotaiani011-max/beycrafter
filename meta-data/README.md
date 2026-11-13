# Beycrafter Meta Data

This folder is deliberately separate from the app's `www/index.html`.

## Files
- `sources.json`: source registry and collection/rights status.
- `events.json`: verified event observations imported with a source URL.
- `meta.json`: generated ranking snapshot.

## Import format
Add records to `events.json` only after checking the source and the underlying result. Example:

```json
{
  "id": "event-2026-001",
  "name": "Example tournament",
  "date": "2026-11-01",
  "sourceId": "wbo",
  "sourceUrl": "https://example.org/event-results",
  "results": [
    {
      "combo": "Example Blade /  ratchet / bit",
      "placement": "1",
      "evidenceUrl": "https://example.org/event-results#final"
    }
  ]
}
```

Allowed placements: `1`, `2`, `3`, `top_cut`.

## Scoring
1st = 10, 2nd = 7, 3rd = 5, top cut = 2. This is a transparent evidence score, not a win rate or claim that one combo is objectively best. Each result retains its source and evidence link.

## Source rules
A source being publicly viewable or cited by another website does not automatically grant permission for automated collection or republication. The pipeline must not bypass logins, CAPTCHA, Cloudflare, rate limits, or anti-bot measures. Keep sources marked `disabled` or `blocked` out of automatic collection until their permissions and access methods are verified.
