export type ServiceCategory =
  | 'Cortes & Acabamento'
  | 'Barba'
  | 'Combos'
  | 'Tratamentos & Química'
  | 'Depilação (Cera)';

export interface ServiceItem {
  id: string;
  name: string;
  category: ServiceCategory;
  durationLabel: string;
  durationMinutes: number;
  priceCents: number;
  priceLabel: string;
  description?: string;
  featured?: boolean;
  mostPopular?: boolean;
}

export interface BarberProfile {
  id: string;
  name: string;
  shortName: string;
  role: string;
  bio: string;
  specialties: string[];
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  dateLabel: string;
  text: string;
  barberMentioned?: string;
}

export const BARBERSHOP_INFO = {
  name: 'Barbearia Marc',
  legalName: 'Barbearia Marc LTDA',
  foundedYear: 2017,
  tagline: 'Clássico no ofício. Urbano no estilo.',
  description:
    'A Barbearia Marc é o lugar ideal para quem valoriza estilo, qualidade e cuidado com os detalhes. Com uma proposta que une o clássico ao urbano, oferecemos serviços de corte de cabelo e barba, prezando pelo atendimento personalizado, conforto e satisfação de cada cliente.',
  address: {
    street: 'Av. Heitor Villa Lobos, 1586',
    neighborhood: 'Vila Ema',
    city: 'São José dos Campos',
    state: 'SP',
    zip: '12245-280',
    full: 'Av. Heitor Villa Lobos, 1586 - Vila Ema, São José dos Campos - SP, 12245-280',
    plusCode: 'Q4W5+75 Vila Ema, São José dos Campos - SP',
    mapsUrl:
      'https://www.google.com/maps/place/Barbearia+Marc/data=!4m2!3m1!1s0x0:0x2926142d76200598?hl=pt-BR',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Av.+Heitor+Villa+Lobos,+1586+-+Vila+Ema,+S%C3%A3o+Jos%C3%A9+dos+Campos+-+SP,+12245-280',
    embedUrl:
      'https://maps.google.com/maps?q=Barbearia+Marc+Av+Heitor+Villa+Lobos+1586+Vila+Ema+Sao+Jose+dos+Campos&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },
  phone: '(12) 98149-2748',
  whatsappUrl: 'https://wa.me/5512981492748?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio%20na%20Barbearia%20Marc.',
  whatsappShortUrl: 'https://wa.me/message/2S52YHJHOZDZF1',
  instagramHandle: '@barbearia_marc',
  instagramUrl: 'https://www.instagram.com/barbearia_marc',
  barberProUrl: 'https://barbeariamarc.barberpro.net.br/agendar',
  googleRating: 5.0,
  googleReviewCount: 103,
  hours: [
    { day: 'Segunda a Sexta', time: '09:00 – 19:00', isOpen: true },
    { day: 'Sábado', time: '09:00 – 16:00', isOpen: true },
    { day: 'Domingo', time: 'Fechado', isOpen: false },
  ],
  amenities: [
    { label: 'Ambiente 100% Climatizado', detail: 'Conforto térmico em todas as estações' },
    { label: 'Playlist Selecionada', detail: 'Som ambiente pensado para desacelerar' },
    { label: 'Café & Cortesia', detail: 'Recepção acolhedora antes da cadeira' },
    { label: 'Acessibilidade', detail: 'Banheiro adaptado para cadeirantes' },
  ],
};

export const BARBERS: BarberProfile[] = [
  {
    id: 'joao-paulo',
    name: 'João Paulo Caetano',
    shortName: 'João Paulo',
    role: 'Barbeiro Sênior & Visagismo',
    bio: 'Especialista em cortes na tesoura, degradês limpos e alinhamento de barba com toalha quente. Precisão técnica com leitura natural do formato do rosto.',
    specialties: ['Degradê & Tesoura', 'Barba com Toalha Quente', 'Visagismo'],
  },
  {
    id: 'pedro',
    name: 'Pedro',
    shortName: 'Pedro',
    role: 'Barbeiro & Especialista em Estilo Urbano',
    bio: 'Referência em transições suaves, acabamentos na navalha e tratamentos capilares. Atendimento pontual e atento a cada detalhe do corte.',
    specialties: ['Fade & Navalha', 'Pigmentação Natural', 'Tratamentos Capilares'],
  },
];

export const SERVICES: ServiceItem[] = [
  // Featured 3
  {
    id: 'cabelo',
    name: 'Cabelo',
    category: 'Cortes & Acabamento',
    durationLabel: '50 min',
    durationMinutes: 50,
    priceCents: 5000,
    priceLabel: 'R$ 50,00',
    description: 'Corte personalizado na tesoura ou máquina, lavagem e finalização profissional.',
    featured: true,
  },
  {
    id: 'barba-toalha-quente',
    name: 'Barba com toalha quente',
    category: 'Barba',
    durationLabel: '50 min',
    durationMinutes: 50,
    priceCents: 4500,
    priceLabel: 'R$ 45,00',
    description: 'Ritual tradicional com vapor de toalha quente, espuma, navalha e pós-barba.',
    featured: true,
  },
  {
    id: 'cabelo-barba',
    name: 'Cabelo + Barba',
    category: 'Combos',
    durationLabel: '50 min',
    durationMinutes: 50,
    priceCents: 7000,
    priceLabel: 'R$ 70,00',
    description: 'Nosso combo assinatura: corte completo aliado ao ritual de barba alinhada.',
    featured: true,
    mostPopular: true,
  },

  // Cortes & Acabamento
  {
    id: 'corte-1-pente',
    name: 'Corte (1 pente ou raspado)',
    category: 'Cortes & Acabamento',
    durationLabel: '30 min',
    durationMinutes: 30,
    priceCents: 3500,
    priceLabel: 'R$ 35,00',
  },
  {
    id: 'pezinho',
    name: 'Pezinho',
    category: 'Cortes & Acabamento',
    durationLabel: '15 min',
    durationMinutes: 15,
    priceCents: 2000,
    priceLabel: 'R$ 20,00',
  },
  {
    id: 'sobrancelha',
    name: 'Sobrancelha',
    category: 'Cortes & Acabamento',
    durationLabel: '15 min',
    durationMinutes: 15,
    priceCents: 1500,
    priceLabel: 'R$ 15,00',
  },

  // Barba
  {
    id: 'barba-zerada',
    name: 'Barba zerada (simples)',
    category: 'Barba',
    durationLabel: '30 min',
    durationMinutes: 30,
    priceCents: 3500,
    priceLabel: 'R$ 35,00',
    description: 'Máquina zero sem uso de navalha.',
  },
  {
    id: 'barba-pezinho',
    name: 'Barba e pezinho',
    category: 'Barba',
    durationLabel: '40 min',
    durationMinutes: 40,
    priceCents: 5500,
    priceLabel: 'R$ 55,00',
  },
  {
    id: 'barba-pigmentacao',
    name: 'Barba + pigmentação',
    category: 'Barba',
    durationLabel: '45 min',
    durationMinutes: 45,
    priceCents: 6000,
    priceLabel: 'R$ 60,00',
  },

  // Combos
  {
    id: 'cabelo-raspado-barba',
    name: 'Cabelo raspado + Barba',
    category: 'Combos',
    durationLabel: '1h',
    durationMinutes: 60,
    priceCents: 6000,
    priceLabel: 'R$ 60,00',
  },
  {
    id: 'cabelo-sobrancelha',
    name: 'Cabelo + sobrancelha',
    category: 'Combos',
    durationLabel: '50 min',
    durationMinutes: 50,
    priceCents: 6000,
    priceLabel: 'R$ 60,00',
  },
  {
    id: 'cabelo-barba-sobrancelha',
    name: 'Cabelo + Barba + Sobrancelha',
    category: 'Combos',
    durationLabel: '50 min',
    durationMinutes: 50,
    priceCents: 8000,
    priceLabel: 'R$ 80,00',
  },
  {
    id: 'cabelo-barba-pigmentacao',
    name: 'Cabelo + Barba + Pigmentação',
    category: 'Combos',
    durationLabel: '50 min',
    durationMinutes: 50,
    priceCents: 8000,
    priceLabel: 'R$ 80,00',
  },
  {
    id: 'cabelo-barba-botox',
    name: 'Cabelo + Barba + Botox',
    category: 'Combos',
    durationLabel: '1h',
    durationMinutes: 60,
    priceCents: 14500,
    priceLabel: 'R$ 145,00',
  },
  {
    id: 'cabelo-barba-progressiva',
    name: 'Cabelo + Barba + Progressiva',
    category: 'Combos',
    durationLabel: '1h',
    durationMinutes: 60,
    priceCents: 17500,
    priceLabel: 'R$ 175,00',
  },

  // Tratamentos & Química
  {
    id: 'relaxamento-capilar',
    name: 'Relaxamento capilar',
    category: 'Tratamentos & Química',
    durationLabel: '30 min',
    durationMinutes: 30,
    priceCents: 2500,
    priceLabel: 'R$ 25,00',
  },
  {
    id: 'pigmentacao',
    name: 'Pigmentação',
    category: 'Tratamentos & Química',
    durationLabel: '30 min',
    durationMinutes: 30,
    priceCents: 3000,
    priceLabel: 'R$ 30,00',
    description: 'Somente a aplicação da tintura.',
  },
  {
    id: 'corte-pigmentacao',
    name: 'Corte + pigmentação',
    category: 'Tratamentos & Química',
    durationLabel: '50 min',
    durationMinutes: 50,
    priceCents: 6000,
    priceLabel: 'R$ 60,00',
  },
  {
    id: 'corte-relaxamento',
    name: 'Corte + Relaxamento',
    category: 'Tratamentos & Química',
    durationLabel: '1h',
    durationMinutes: 60,
    priceCents: 6500,
    priceLabel: 'R$ 65,00',
  },
  {
    id: 'botox-capilar',
    name: 'Botox capilar',
    category: 'Tratamentos & Química',
    durationLabel: '40 min',
    durationMinutes: 40,
    priceCents: 8000,
    priceLabel: 'R$ 80,00',
  },
  {
    id: 'botox-corte',
    name: 'Botox + corte',
    category: 'Tratamentos & Química',
    durationLabel: '1h',
    durationMinutes: 60,
    priceCents: 12000,
    priceLabel: 'R$ 120,00',
  },
  {
    id: 'progressiva',
    name: 'Progressiva',
    category: 'Tratamentos & Química',
    durationLabel: '45 min',
    durationMinutes: 45,
    priceCents: 11000,
    priceLabel: 'R$ 110,00',
    description: 'Fórmula sem formol.',
  },
  {
    id: 'progressiva-corte',
    name: 'Progressiva + corte',
    category: 'Tratamentos & Química',
    durationLabel: '1h',
    durationMinutes: 60,
    priceCents: 15000,
    priceLabel: 'R$ 150,00',
  },
  {
    id: 'luzes',
    name: 'Luzes (a partir)',
    category: 'Tratamentos & Química',
    durationLabel: '2h',
    durationMinutes: 120,
    priceCents: 10000,
    priceLabel: 'R$ 100,00',
  },
  {
    id: 'luzes-corte',
    name: 'Luzes + corte',
    category: 'Tratamentos & Química',
    durationLabel: '2h 30min',
    durationMinutes: 150,
    priceCents: 15000,
    priceLabel: 'R$ 150,00',
  },
  {
    id: 'platinado',
    name: 'Platinado (a partir)',
    category: 'Tratamentos & Química',
    durationLabel: '2h',
    durationMinutes: 120,
    priceCents: 18000,
    priceLabel: 'R$ 180,00',
  },
  {
    id: 'platinado-corte',
    name: 'Platinado + corte',
    category: 'Tratamentos & Química',
    durationLabel: '2h 30min',
    durationMinutes: 150,
    priceCents: 23000,
    priceLabel: 'R$ 230,00',
  },

  // Depilação (Cera)
  {
    id: 'depilacao-nariz',
    name: 'Depilação de nariz (cera)',
    category: 'Depilação (Cera)',
    durationLabel: '30 min',
    durationMinutes: 30,
    priceCents: 1500,
    priceLabel: 'R$ 15,00',
  },
  {
    id: 'depilacao-orelha',
    name: 'Depilação de orelha (cera)',
    category: 'Depilação (Cera)',
    durationLabel: '30 min',
    durationMinutes: 30,
    priceCents: 1500,
    priceLabel: 'R$ 15,00',
  },
  {
    id: 'depilacao-facial',
    name: 'Depilação facial completa (cera)',
    category: 'Depilação (Cera)',
    durationLabel: '30 min',
    durationMinutes: 30,
    priceCents: 3000,
    priceLabel: 'R$ 30,00',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Lucas Henrique',
    rating: 5,
    dateLabel: 'Google • Cliente Vila Ema',
    text: 'Espaço recém-renovado, super limpo, climatizado e com playlist excelente. Corte sempre impecável e pontualidade nota 10.',
    barberMentioned: 'João Paulo',
  },
  {
    id: 'rev-2',
    author: 'Rafael Mendes',
    rating: 5,
    dateLabel: 'Google • Cliente Recorrente',
    text: 'Atendimento diferenciado na Vila Ema. Barba na toalha quente e degradê muito bem feito, com preço justo pela qualidade entregue.',
    barberMentioned: 'Pedro',
  },
  {
    id: 'rev-3',
    author: 'Matheus Oliveira',
    rating: 5,
    dateLabel: 'Google • Avaliação 5.0',
    text: 'Ambiente masculino de respeito, sem pressa e com atenção real aos detalhes. Desde 2017 mantendo o padrão alto em São José dos Campos.',
  },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'Cortes & Acabamento',
  'Barba',
  'Combos',
  'Tratamentos & Química',
  'Depilação (Cera)',
];
