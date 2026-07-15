const WHATSAPP_NUMBER = "5562994660696";

export function buildWhatsAppUrl({ projectType, status, name, phone }) {
  const message = [
    `Olá, Anderson! Vim pelo site e gostaria de solicitar um projeto.`,
    ``,
    `Tipo de projeto: ${projectType}`,
    `Situação: ${status}`,
    `Nome: ${name}`,
    `Meu WhatsApp: ${phone}`,
  ].join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
