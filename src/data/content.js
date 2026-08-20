// Contenido ficticio de Bella Hair Studio.
// Reemplazar imágenes, precios y datos de contacto por los reales antes de publicar.

export const IMG = {
  hero: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1400&auto=format&fit=crop',
  intro: 'https://images.unsplash.com/photo-1522336572468-97b06e8ef143?q=80&w=1000&auto=format&fit=crop',
  salonInterior: 'https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?q=80&w=1200&auto=format&fit=crop',
  team1: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop',
  team2: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=800&auto=format&fit=crop',
  team3: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop',
  gallery: [
    'https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1595475884562-073c30d45670?q=80&w=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?q=80&w=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=900&auto=format&fit=crop',
  ],
  beforeAfter: [
    {
      before: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=700&auto=format&fit=crop',
      after: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=700&auto=format&fit=crop',
      label: 'BALAYAGE + GLOSS',
    },
    {
      before: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=700&auto=format&fit=crop',
      after: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=700&auto=format&fit=crop',
      label: 'CORTE + BRUSHING',
    },
    {
      before: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=700&auto=format&fit=crop',
      after: 'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?q=80&w=700&auto=format&fit=crop',
      label: 'CORRECCIÓN DE COLOR',
    },
  ],
  instagram: [
    'https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=500&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=500&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=500&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1595475884562-073c30d45670?q=80&w=500&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=500&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=500&auto=format&fit=crop',
  ],
}

export const FEATURED_SERVICES = [
  {
    id: 'corte',
    name: 'Corte',
    description: 'Cortes personalizados adaptados a tu rostro, estilo y rutina diaria.',
    price: 'Desde $900',
    duration: '45 min',
  },
  {
    id: 'color',
    name: 'Color',
    description: 'Coloración profesional y tonos personalizados, de raíz a puntas.',
    price: 'Desde $1.800',
    duration: '2 h',
  },
  {
    id: 'balayage',
    name: 'Balayage',
    description: 'Iluminación natural y dimensional diseñada para cada cabello.',
    price: 'Desde $2.600',
    duration: '2 h 30 min',
  },
  {
    id: 'tratamientos',
    name: 'Tratamientos',
    description: 'Hidratación, nutrición y reparación profunda para cabello sano.',
    price: 'Desde $1.100',
    duration: '40 min',
  },
  {
    id: 'peinados',
    name: 'Peinados',
    description: 'Looks especiales para eventos, fiestas y ocasiones importantes.',
    price: 'Desde $1.400',
    duration: '1 h',
  },
  {
    id: 'brushing',
    name: 'Brushing',
    description: 'Terminaciones profesionales para un cabello impecable todos los días.',
    price: 'Desde $700',
    duration: '30 min',
  },
]

export const SERVICE_CATEGORIES = [
  {
    id: 'corte',
    title: 'Corte',
    items: [
      { name: 'Corte femenino', description: 'Corte a medida según forma de rostro y textura.', price: 'Desde $900', duration: '45 min' },
      { name: 'Corte + brushing', description: 'Corte con secado y peinado profesional incluido.', price: 'Desde $1.300', duration: '1 h 15 min' },
      { name: 'Corte de puntas', description: 'Mantenimiento de largo sin modificar el estilo.', price: 'Desde $600', duration: '30 min' },
      { name: 'Flequillo', description: 'Diseño o retoque de flequillo a medida.', price: 'Desde $400', duration: '20 min' },
    ],
  },
  {
    id: 'color',
    title: 'Color',
    items: [
      { name: 'Coloración', description: 'Color uniforme de raíz a puntas.', price: 'Desde $1.800', duration: '2 h' },
      { name: 'Balayage', description: 'Técnica de iluminación pintada a mano, efecto natural.', price: 'Desde $2.600', duration: '2 h 30 min' },
      { name: 'Highlights', description: 'Mechas clásicas con papel o gorra, look luminoso.', price: 'Desde $2.200', duration: '2 h' },
      { name: 'Babylights', description: 'Mechas finas de efecto sutil y muy natural.', price: 'Desde $2.400', duration: '2 h 15 min' },
      { name: 'Corrección de color', description: 'Diagnóstico y corrección de color no deseado.', price: 'Desde $3.200', duration: '3 h+' },
    ],
  },
  {
    id: 'tratamientos',
    title: 'Tratamientos',
    items: [
      { name: 'Hidratación profunda', description: 'Recupera brillo y suavidad en una sesión.', price: 'Desde $900', duration: '40 min' },
      { name: 'Nutrición', description: 'Aporta lípidos y densidad a cabellos resecos.', price: 'Desde $1.000', duration: '40 min' },
      { name: 'Reparación', description: 'Reconstrucción de fibra capilar dañada.', price: 'Desde $1.200', duration: '50 min' },
      { name: 'Tratamiento premium', description: 'Protocolo completo con activos de alta gama.', price: 'Desde $1.800', duration: '1 h 10 min' },
    ],
  },
  {
    id: 'styling',
    title: 'Styling',
    items: [
      { name: 'Brushing', description: 'Secado profesional con cepillo, look impecable.', price: 'Desde $700', duration: '30 min' },
      { name: 'Peinado', description: 'Peinado de ocasión, texturizado o recogido.', price: 'Desde $1.200', duration: '50 min' },
      { name: 'Peinado para eventos', description: 'Prueba y realización para bodas y fiestas.', price: 'Desde $2.000', duration: '1 h 30 min' },
    ],
  },
]

export const TEAM = [
  {
    name: 'Sofía',
    role: 'Founder & Hair Stylist',
    photo: IMG.team1,
    bio: 'Más de 12 años de trayectoria formando el criterio artístico del estudio.',
  },
  {
    name: 'Martina',
    role: 'Colorist',
    photo: IMG.team2,
    bio: 'Especialista en color, balayage y corrección, formada en técnicas europeas.',
  },
  {
    name: 'Valentina',
    role: 'Stylist & Bridal Hair',
    photo: IMG.team3,
    bio: 'Peinados de novia y eventos, con foco en looks que duran toda la noche.',
  },
]

export const VALUES = [
  { title: 'Atención personalizada', description: 'Cada cita empieza escuchando lo que realmente querés.' },
  { title: 'Técnica profesional', description: 'Formación continua en las últimas técnicas de corte y color.' },
  { title: 'Productos de calidad', description: 'Trabajamos solo con líneas profesionales certificadas.' },
  { title: 'Asesoramiento honesto', description: 'Te decimos qué funciona para vos, no lo que está de moda.' },
  { title: 'Resultados naturales', description: 'Buscamos que el cambio se vea siempre como vos, mejorada.' },
  { title: 'Experiencia relajada', description: 'Un espacio pensado para desconectar durante tu visita.' },
]

export const TESTIMONIALS = [
  {
    name: 'Camila R.',
    detail: 'Balayage + gloss',
    rating: 5,
    quote: 'Salí sintiendo que tenía exactamente el color que estaba buscando. Me encantó el resultado.',
  },
  {
    name: 'Lucía F.',
    detail: 'Corte + brushing',
    rating: 5,
    quote: 'Primera vez que un corte me queda perfecto sin tener que arreglarlo yo en casa después.',
  },
  {
    name: 'Agustina P.',
    detail: 'Corrección de color',
    rating: 5,
    quote: 'Llegué con un color arruinado de otro salón y Martina lo resolvió con una paciencia enorme.',
  },
  {
    name: 'Valeria M.',
    detail: 'Peinado para evento',
    rating: 5,
    quote: 'El peinado duró impecable toda la fiesta. Un ambiente hermoso y muy prolijo.',
  },
]

export const CONTACT = {
  address1: 'Av. Principal 1234',
  address2: 'Montevideo, Uruguay',
  phone: '+598 99 123 456',
  whatsappNumber: '59899123456',
  email: 'hola@bellahairstudio.com',
  instagram: '@bellahairstudio',
  hours: [
    { days: 'Lunes — Viernes', time: '09:00 — 19:00' },
    { days: 'Sábado', time: '09:00 — 15:00' },
    { days: 'Domingo', time: 'Cerrado' },
  ],
}

export const TIME_SLOTS = ['09:00', '10:00', '11:00', '12:30', '14:00', '15:30', '16:30', '18:00']
