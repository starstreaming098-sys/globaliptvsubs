const WHATSAPP_NUMBER = "923060598082";

export const getWhatsAppUrl = (message: string) => {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
};

export const openWhatsApp = (serviceName: string) => {
  const message = `Hi, I want to buy ${serviceName} subscription`;
  window.open(getWhatsAppUrl(message), "_blank");
};
