// Todos los datos marcados [DATO PENDIENTE] se editan solo aquí.
export const site = {
  name: 'Terafísica',
  city: 'Tu ciudad', // [DATO PENDIENTE]
  whatsapp: '520000000000', // [DATO PENDIENTE] solo dígitos, con código de país
  phoneDisplay: '+52 000 000 0000', // [DATO PENDIENTE]
  email: 'hola@terafisica.example', // [DATO PENDIENTE]
  address: 'Calle Ejemplo 123, Colonia Centro', // [DATO PENDIENTE]
  hours: 'Lunes a viernes 8:00–20:00 · Sábados 9:00–14:00', // [DATO PENDIENTE]
  instagram: 'https://instagram.com/', // [DATO PENDIENTE]
  responseTime: 'menos de 2 horas en horario de atención', // [DATO PENDIENTE]
  ctaText: 'Agenda tu cita por WhatsApp',
  waMessage: 'Hola, quiero agendar una cita de fisioterapia en Terafísica.',
};
export const waLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.waMessage)}`;
