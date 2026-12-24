const WHATSAPP_NUMBER = '19545103073'

/** Link that opens a WhatsApp chat with Frothy with the message already typed. */
export function whatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
