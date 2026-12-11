"use client";

import { useEffect, useState } from "react";
import { readSavedBidKey, savedBidBatchSize, type PublicBidUpdate } from "./saved-bid-key";

type CheckResult = {
  check: number;
  time: number;
  updates: Map<string, PublicBidUpdate[]> | null;
};

export function useSavedBidUpdates(ids: string[]) {
  const [check, setCheck] = useState(0);
  const [result, setResult] = useState<CheckResult | null>(null);

  useEffect(() => {
    if (!ids.length) return;
    const controller = new AbortController();

    void (async () => {
      try {
        const keys = ids.filter((id) => readSavedBidKey(id) !== null);
        const updates = new Map<string, PublicBidUpdate[]>();
        for (let offset = 0; offset < keys.length; offset += savedBidBatchSize) {
          const response = await fetch("/saved/updates", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(keys.slice(offset, offset + savedBidBatchSize)),
            signal: controller.signal,
          });
          if (!response.ok) throw new Error("Saved bid lookup failed");
          const { notices }: { notices: PublicBidUpdate[] } = await response.json();
          for (const notice of notices) {
            const revisions = updates.get(notice.bidId) ?? [];
            revisions.push(notice);
            updates.set(notice.bidId, revisions);
          }
        }
        if (!controller.signal.aborted) setResult({ check, time: Date.now(), updates });
      } catch {
        if (!controller.signal.aborted) setResult({ check, time: Date.now(), updates: null });
      }
    })();

    return () => controller.abort();
  }, [ids, check]);

  return {
    checking: result?.check !== check,
    result,
    refresh: () => setCheck((previous) => previous + 1),
  };
}
