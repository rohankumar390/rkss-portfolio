export const PHONE = "(+91) 9289860204";
export const PHONE_HREF = "tel:+919289860204";
export const EMAIL = "rkssconsultantsindia@gmail.com";
export const ADDRESS = ["42, GF, WTC, Babar Rd,", "New Delhi 110 001"];

const WHATSAPP_NUMBER = "919958455662";

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
