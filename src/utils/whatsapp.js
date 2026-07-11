const DEFAULT_WHATSAPP_PHONE = import.meta.env.VITE_WHATSAPP_NUMBER || "09162629299";

export const buildWhatsAppOrderMessage = (product) => {
  const productName = product?.name || "this product";
  const price = product?.price || "the listed price";
  const productUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/products/${product?.id || ""}`
      : "";

  return `Hello! I would like to order ${productName} for ${price}. Please confirm availability and delivery options.${productUrl ? `\nProduct link: ${productUrl}` : ""}`;
};

export const openWhatsAppOrder = (product, phone = DEFAULT_WHATSAPP_PHONE) => {
  const message = encodeURIComponent(buildWhatsAppOrderMessage(product));
  const url = `https://wa.me/${phone}?text=${message}`;

  window.open(url, "_blank", "noopener,noreferrer");
};
