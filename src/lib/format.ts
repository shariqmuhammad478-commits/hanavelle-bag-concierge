export const formatPKR = (n: number) => `Rs. ${Math.round(n).toLocaleString("en-US")}`;

export const FREE_SHIPPING_THRESHOLD = 15000;
export const SHIPPING_FEE = 250;
export const WHATSAPP_NUMBER = "923408992313";
export const SITE_URL = "https://hanavelle.lovable.app";

export const shippingFor = (subtotal: number) =>
  subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;

export const waLink = (text: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
