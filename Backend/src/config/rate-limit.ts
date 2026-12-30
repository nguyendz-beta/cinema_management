// Giới hạn tần suất đơn giản, lưu trong bộ nhớ (đủ cho một máy chủ)
export function rateLimit(max: number, windowMs: number, keyOf: (req: any) => string, message: string) {
  const hits = new Map<string, { count: number; reset: number }>();
  return (req: any, res: any, next: () => void) => {
    const now = Date.now();
    const key = keyOf(req);
    let entry = hits.get(key);
    if (!entry || entry.reset <= now) {
      entry = { count: 0, reset: now + windowMs };
      hits.set(key, entry);
    }
    if (++entry.count > max) {
      return res.status(429).json({ success: false, message });
    }
    next();
  };
}
