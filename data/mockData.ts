// Mock data for NightPass app

export interface Event {
  id: string;
  name: string;
  description: string;
  date: string;
  time: string;
  location: string;
  address: string;
  imageUrl: string;
  category: string;
  price: number;
  ticketTypes: TicketType[];
  hasBar: boolean;
}

export interface TicketType {
  id: string;
  name: string;
  price: number;
  description: string;
  available: number;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface Ticket {
  id: string;
  eventId: string;
  eventName: string;
  eventDate: string;
  ticketType: string;
  qrCode: string;
  status: 'active' | 'used' | 'expired';
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
}

// Mock Events
export const mockEvents: Event[] = [
  {
    id: '1',
    name: 'Noite Eletrônica',
    description: 'A melhor noite de música eletrônica da cidade com DJs internacionais. Prepare-se para uma experiência única com som de alta qualidade e efeitos visuais impressionantes.',
    date: '2025-01-15',
    time: '23:00',
    location: 'Club Neon',
    address: 'Rua Augusta, 1500 - São Paulo',
    imageUrl: 'https://images.unsplash.com/photo-1571266028243-e4733b0f0bb0?w=800',
    category: 'Eletrônica',
    price: 80,
    ticketTypes: [
      { id: 't1', name: 'Pista', price: 80, description: 'Acesso à pista principal', available: 200 },
      { id: 't2', name: 'VIP', price: 150, description: 'Área VIP com open bar', available: 50 },
      { id: 't3', name: 'Camarote', price: 300, description: 'Camarote exclusivo', available: 20 },
    ],
    hasBar: true,
  },
  {
    id: '2',
    name: 'Sertanejo Premium',
    description: 'Uma noite especial com os maiores sucessos do sertanejo universitário. Ambiente climatizado e estrutura completa para você curtir com os amigos.',
    date: '2025-01-18',
    time: '22:00',
    location: 'Villa Country',
    address: 'Av. Francisco Matarazzo, 774 - São Paulo',
    imageUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800',
    category: 'Sertanejo',
    price: 60,
    ticketTypes: [
      { id: 't4', name: 'Pista', price: 60, description: 'Acesso geral', available: 500 },
      { id: 't5', name: 'Área Premium', price: 120, description: 'Área com vista privilegiada', available: 100 },
    ],
    hasBar: true,
  },
  {
    id: '3',
    name: 'Rock in Bar',
    description: 'Bandas covers dos maiores clássicos do rock nacional e internacional. Cervejas artesanais e petiscos especiais.',
    date: '2025-01-20',
    time: '20:00',
    location: 'Rock House Bar',
    address: 'Rua Consolação, 2500 - São Paulo',
    imageUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800',
    category: 'Rock',
    price: 40,
    ticketTypes: [
      { id: 't6', name: 'Entrada', price: 40, description: 'Entrada individual', available: 150 },
    ],
    hasBar: true,
  },
  {
    id: '4',
    name: 'Funk Bass Night',
    description: 'Os melhores DJs de funk e bass da cena underground. Som potente e muita energia para agitar sua noite.',
    date: '2025-01-22',
    time: '23:30',
    location: 'Bass Club',
    address: 'Rua Barra Funda, 800 - São Paulo',
    imageUrl: 'https://images.unsplash.com/photo-1574391884720-bbc3740c59d1?w=800',
    category: 'Funk',
    price: 50,
    ticketTypes: [
      { id: 't7', name: 'Pista', price: 50, description: 'Acesso à pista', available: 300 },
      { id: 't8', name: 'Front Stage', price: 100, description: 'Área próxima ao palco', available: 80 },
    ],
    hasBar: true,
  },
  {
    id: '5',
    name: 'Jazz & Wine',
    description: 'Uma noite sofisticada com jazz ao vivo e degustação de vinhos selecionados. Ambiente intimista e aconchegante.',
    date: '2025-01-25',
    time: '19:00',
    location: 'Blue Note SP',
    address: 'Av. Paulista, 2073 - São Paulo',
    imageUrl: 'https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=800',
    category: 'Jazz',
    price: 120,
    ticketTypes: [
      { id: 't9', name: 'Mesa Individual', price: 120, description: 'Mesa para 1 pessoa', available: 40 },
      { id: 't10', name: 'Mesa Dupla', price: 200, description: 'Mesa para 2 pessoas', available: 30 },
    ],
    hasBar: true,
  },
];

// Mock Menu Items
export const mockMenuItems: MenuItem[] = [
  // Bebidas
  { id: 'm1', name: 'Cerveja Heineken', description: 'Long neck 330ml', price: 15, category: 'Bebidas', imageUrl: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=400' },
  { id: 'm2', name: 'Cerveja Corona', description: 'Long neck 330ml', price: 18, category: 'Bebidas', imageUrl: 'https://images.unsplash.com/photo-1613063029567-4a4b1e0b4a5e?w=400' },
  { id: 'm3', name: 'Red Bull', description: 'Lata 250ml', price: 20, category: 'Bebidas', imageUrl: 'https://images.unsplash.com/photo-1527960471264-932f39eb5846?w=400' },
  { id: 'm4', name: 'Água Mineral', description: 'Garrafa 500ml', price: 8, category: 'Bebidas', imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400' },
  
  // Drinks
  { id: 'm5', name: 'Caipirinha', description: 'Limão, cachaça e açúcar', price: 25, category: 'Drinks', imageUrl: 'https://images.unsplash.com/photo-1541546006121-5c3bc5e8c7b9?w=400' },
  { id: 'm6', name: 'Mojito', description: 'Rum, hortelã, limão e água com gás', price: 28, category: 'Drinks', imageUrl: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400' },
  { id: 'm7', name: 'Gin Tônica', description: 'Gin, água tônica e especiarias', price: 32, category: 'Drinks', imageUrl: 'https://images.unsplash.com/photo-1551751299-1b51cab2694c?w=400' },
  { id: 'm8', name: 'Whisky Sour', description: 'Whisky, limão e clara de ovo', price: 35, category: 'Drinks', imageUrl: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=400' },
  
  // Petiscos
  { id: 'm9', name: 'Porção de Batata Frita', description: 'Batatas fritas crocantes com molho especial', price: 35, category: 'Petiscos', imageUrl: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400' },
  { id: 'm10', name: 'Chicken Wings', description: '8 unidades com molho buffalo', price: 45, category: 'Petiscos', imageUrl: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400' },
  { id: 'm11', name: 'Nachos Supreme', description: 'Nachos com queijo, guacamole e jalapeño', price: 40, category: 'Petiscos', imageUrl: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=400' },
  { id: 'm12', name: 'Bruschetta', description: '4 unidades com tomate e manjericão', price: 28, category: 'Petiscos', imageUrl: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=400' },
];

// Mock User
export const mockUser: User = {
  id: 'u1',
  name: 'João Silva',
  email: 'joao.silva@email.com',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200',
};

// Mock Tickets
export const mockTickets: Ticket[] = [
  {
    id: 'tk1',
    eventId: '1',
    eventName: 'Noite Eletrônica',
    eventDate: '2025-01-15',
    ticketType: 'VIP',
    qrCode: 'NIGHTPASS-TK1-VIP-2025',
    status: 'active',
  },
  {
    id: 'tk2',
    eventId: '3',
    eventName: 'Rock in Bar',
    eventDate: '2025-01-20',
    ticketType: 'Entrada',
    qrCode: 'NIGHTPASS-TK2-ENT-2025',
    status: 'active',
  },
];

// Categories for filtering
export const eventCategories = ['Todos', 'Eletrônica', 'Sertanejo', 'Rock', 'Funk', 'Jazz'];

// Menu categories
export const menuCategories = ['Bebidas', 'Drinks', 'Petiscos'];

// Promo code for testing
export const promoCodes: Record<string, number> = {
  'vip2024': 100, // 100% discount (free)
  'night20': 20,  // 20% discount
  'first10': 10,  // 10% discount
};
