#!/usr/bin/env python3
"""Build a transparent Beyblade X meta snapshot from verified event records."""
import json
from collections import defaultdict
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "meta-data"
WEB_META = ROOT / "www" / "meta-data" / "meta.json"
POINTS = {"1": 10, "2": 7, "3": 5, "top_cut": 2}

def load_json(path):
    with path.open("r", encoding="utf-8") as handle:
        return json.load(handle)

def main():
    source_doc = load_json(DATA / "sources.json")
    event_doc = load_json(DATA / "events.json")
    snapshot_path = DATA / "source-snapshots.json"
    snapshot_doc = load_json(snapshot_path) if snapshot_path.exists() else {"snapshots": []}
    allowed_sources = {
        item["id"] for item in source_doc.get("sources", [])
        if item.get("collection") not in ("blocked", "disabled")
    }

    totals = defaultdict(lambda: {
        "points": 0, "first": 0, "second": 0, "third": 0,
        "topCut": 0, "events": set(), "evidence": []
    })
    valid_events = 0

    for event in event_doc.get("events", []):
        event_id = str(event.get("id", "")).strip()
        source_id = str(event.get("sourceId", "")).strip()
        source_url = str(event.get("sourceUrl", "")).strip()
        if not event_id or source_id not in allowed_sources or not source_url:
            continue
        valid_events += 1
        for result in event.get("results", []):
            combo = str(result.get("combo", "")).strip()
            placement = str(result.get("placement", "")).lower().strip()
            if not combo or placement not in POINTS:
                continue
            row = totals[combo]
            row["points"] += POINTS[placement]
            row["events"].add(event_id)
            if placement == "1":
                row["first"] += 1
            elif placement == "2":
                row["second"] += 1
            elif placement == "3":
                row["third"] += 1
            else:
                row["topCut"] += 1
            evidence = {
                "eventId": event_id,
                "eventName": event.get("name", event_id),
                "date": event.get("date"),
                "placement": placement,
                "sourceId": source_id,
                "sourceUrl": source_url,
                "evidenceUrl": result.get("evidenceUrl") or source_url
            }
            if evidence not in row["evidence"]:
                row["evidence"].append(evidence)

    combos = []
    for name, row in totals.items():
        combos.append({
            "combo": name, "score": row["points"],
            "first": row["first"], "second": row["second"],
            "third": row["third"], "topCut": row["topCut"],
            "eventCount": len(row["events"]), "evidence": row["evidence"]
        })
    combos.sort(key=lambda item: (-item["score"], -item["first"], item["combo"].casefold()))

    out = {
        "schemaVersion": 1,
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "methodology": "Deterministic points from verified placements only; not a win-rate estimate.",
        "scoring": {"first": 10, "second": 7, "third": 5, "topCut": 2},
        "combos": combos,
        "sourceCount": len({e["sourceId"] for c in combos for e in c["evidence"]}),
        "eventCount": valid_events,
        "sourceSnapshots": snapshot_doc.get("snapshots", []),
        "dataStatus": "Verified tournament records available." if combos else "No verified event records imported yet."
    }
    payload = json.dumps(out, ensure_ascii=False, indent=2) + "\n"
    (DATA / "meta.json").write_text(payload, encoding="utf-8")
    WEB_META.parent.mkdir(parents=True, exist_ok=True)
    WEB_META.write_text(payload, encoding="utf-8")
    print(f"Meta snapshot generated: {len(combos)} combos from {valid_events} events.")

if __name__ == "__main__":
    main()
