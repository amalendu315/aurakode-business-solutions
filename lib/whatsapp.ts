const businessNumber = "7001276283";

export const WHATSAPP_NUMBER = `91${businessNumber}`;
export const BUSINESS_PHONE = `+${WHATSAPP_NUMBER}`;
export const BUSINESS_PHONE_DISPLAY = `+91 ${businessNumber.slice(0, 5)} ${businessNumber.slice(5)}`;
export const BUSINESS_PHONE_HREF = `tel:${BUSINESS_PHONE}`;

export function whatsappUrl(
  message = "Hi AuraKode, I'd like to discuss a project.",
) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
