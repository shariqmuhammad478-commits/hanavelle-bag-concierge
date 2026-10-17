export interface FaqEntry { id: string; label: string; keywords: string[]; answer: string }

export const faq: FaqEntry[] = [
  { id: "shipping", label: "Shipping", keywords: ["ship", "deliver", "delivery", "courier", "days", "free"],
    answer: "We deliver across Pakistan within 2 to 4 working days in major cities and 4 to 6 days elsewhere. Delivery is complimentary on orders above Rs. 15,000; below that, a flat Rs. 250 applies." },
  { id: "returns", label: "Returns", keywords: ["return", "exchange", "refund", "swap"],
    answer: "You may exchange any unused piece within 7 days of delivery, with tags and dust bag intact. Simply message us on WhatsApp and we will arrange collection." },
  { id: "payment", label: "Payment", keywords: ["pay", "payment", "cod", "cash", "card", "bank", "transfer"],
    answer: "We accept Cash on Delivery nationwide and direct bank transfer. Card payments are coming shortly." },
  { id: "tracking", label: "Order Tracking", keywords: ["track", "tracking", "order", "where", "status"],
    answer: "Once your order is dispatched, you will receive a tracking number by SMS and email. For an update at any time, share your order number with us on WhatsApp." },
  { id: "care", label: "Product Care", keywords: ["care", "clean", "store", "condition", "maintain"],
    answer: "Store your bag in its dust bag, lightly stuffed, away from sunlight and moisture. Each product page has care notes specific to its material." },
  { id: "authenticity", label: "Authenticity", keywords: ["authentic", "genuine", "real", "original", "fake"],
    answer: "Every Hanavelle piece is sold only through our own channels and arrives with a numbered authenticity card and branded dust bag." },
];

export const quickReplies = faq.filter((f) => f.id !== "authenticity");

export function findAnswer(text: string): FaqEntry | undefined {
  const t = text.toLowerCase();
  return faq.find((f) => f.keywords.some((k) => t.includes(k)));
}
