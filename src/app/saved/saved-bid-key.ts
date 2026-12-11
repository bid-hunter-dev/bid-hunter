export type SavedBidKey = { bidId: string; order: string | null };

export type PublicBidUpdate = SavedBidKey & {
  title: string | null;
  deadline: string | null;
  noticeType: string | null;
};

export const savedBidBatchSize = 25;

export function readSavedBidKey(value: string): SavedBidKey | null {
  try {
    const key: unknown = JSON.parse(value);
    if (!Array.isArray(key) || key.length !== 2) return null;
    const [id, order] = key;
    if (
      (typeof id !== "string" && !Number.isSafeInteger(id)) ||
      !/^[A-Za-z0-9_-]{1,128}$/.test(String(id)) ||
      (order !== null && (typeof order !== "string" || !/^\d{1,12}$/.test(order)))
    ) return null;

    return { bidId: String(id), order };
  } catch {
    return null;
  }
}
