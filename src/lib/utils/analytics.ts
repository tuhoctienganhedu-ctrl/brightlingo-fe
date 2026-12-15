export interface TrackPurchasePayload {
  transactionId: string;
  value: number;
  itemId: string;
  itemName: string;
  itemCategory?: string;
}

interface AnalyticsWindow extends Window {
  gtag?: (
    command: string,
    eventName: string,
    params: Record<string, unknown>,
  ) => void;
  dataLayer?: Array<Record<string, unknown>>;
  fbq?: (
    command: string,
    eventName: string,
    params: Record<string, unknown>,
  ) => void;
}

const SENT_PREFIX = "engnest_purchase_tracked:";

/**
 * Gửi sự kiện GA4 / GTM / Facebook Pixel `purchase` với cơ chế chống bắn trùng lặp theo transactionId.
 */
export function trackPurchaseEventOnce(payload: TrackPurchasePayload): boolean {
  if (typeof window === "undefined") return false;
  const txId = (payload.transactionId || "").trim();
  if (!txId) return false;

  const storageKey = `${SENT_PREFIX}${txId}`;
  try {
    if (window.sessionStorage.getItem(storageKey) === "1") {
      return false;
    }
    window.sessionStorage.setItem(storageKey, "1");
  } catch {
    // Bỏ qua nếu trình duyệt chặn sessionStorage (chế độ riêng tư nghiêm ngặt)
  }

  const w = window as unknown as AnalyticsWindow;
  const normalizedValue = Number.isFinite(payload.value) ? payload.value : 0;
  const item = {
    item_id: payload.itemId || txId,
    item_name: payload.itemName || "Khóa học / Ebook EngNest",
    item_category: payload.itemCategory || "Ebook & Khóa học",
    price: normalizedValue,
    quantity: 1,
  };

  if (typeof w.gtag === "function") {
    w.gtag("event", "purchase", {
      transaction_id: txId,
      value: normalizedValue,
      currency: "VND",
      items: [item],
    });
  }

  if (Array.isArray(w.dataLayer)) {
    w.dataLayer.push({
      event: "purchase",
      ecommerce: {
        transaction_id: txId,
        value: normalizedValue,
        currency: "VND",
        items: [item],
      },
    });
  }

  if (typeof w.fbq === "function") {
    w.fbq("track", "Purchase", {
      value: normalizedValue,
      currency: "VND",
      content_ids: [item.item_id],
      content_name: item.item_name,
      content_type: "product",
    });
  }

  return true;
}
