# NightPass Mobile - Design Document

## Overview
NightPass é um aplicativo mobile para descoberta e compra de ingressos para eventos noturnos, bares e estabelecimentos. O design segue as diretrizes Apple Human Interface Guidelines (HIG) com foco em uso com uma mão e orientação retrato (9:16).

---

## Screen List

### 1. Welcome Screen
- Tela inicial com logo e botão "Começar"
- Transição suave para autenticação

### 2. Auth Screen
- Login com email/senha
- Opção de cadastro
- Login social (Google) - visual apenas, sem backend

### 3. Home/Events Screen (Tab Principal)
- Header com saudação e localização
- Barra de busca
- Filtros horizontais (Categoria, Data, Preço)
- Lista vertical de eventos em cards
- Pull-to-refresh

### 4. Event Detail Screen
- Hero image do evento
- Informações: nome, data, local, descrição
- Seção de ingressos disponíveis
- Botão "Comprar Ingresso"
- Acesso ao cardápio do bar (se disponível)

### 5. Ticket Purchase Sheet
- Bottom sheet modal
- Seleção de quantidade
- Campo de código promocional
- Resumo do pedido
- Botão de confirmação

### 6. Bar Menu Screen
- Categorias horizontais (Bebidas, Drinks, Petiscos)
- Lista de itens com foto, nome, preço
- Botão de adicionar ao carrinho
- Badge de quantidade no ícone do carrinho

### 7. Cart/Bag Screen (Tab)
- Lista de itens no carrinho
- Controles de quantidade (+/-)
- Subtotal e total
- Botão "Finalizar Pedido"

### 8. Order Confirmation Screen
- QR Code do pedido
- Status do pedido (Preparando, Pronto)
- Detalhes do pedido

### 9. Profile Screen (Tab)
- Avatar e nome do usuário
- Meus ingressos
- Histórico de pedidos
- Configurações
- Logout

---

## Primary Content and Functionality

### Home Screen
- **Dados**: Lista de eventos mockados (5-8 eventos)
- **Funcionalidade**: Busca por nome, filtros por categoria/data/preço
- **Interação**: Tap em card → Event Detail

### Event Detail
- **Dados**: Imagem, título, data/hora, local, descrição, tipos de ingresso
- **Funcionalidade**: Visualizar detalhes, iniciar compra, acessar cardápio
- **Interação**: Botão comprar → Purchase Sheet

### Bar Menu
- **Dados**: Itens do cardápio por categoria
- **Funcionalidade**: Navegar categorias, adicionar itens ao carrinho
- **Interação**: Tap em item → adiciona ao carrinho com feedback haptic

### Cart
- **Dados**: Itens adicionados, quantidades, preços
- **Funcionalidade**: Ajustar quantidade, remover itens, finalizar
- **Interação**: Swipe para remover, tap +/- para quantidade

### Profile
- **Dados**: Info do usuário (mockado), lista de ingressos/pedidos
- **Funcionalidade**: Ver ingressos, histórico, logout
- **Interação**: Tap em ingresso → detalhes com QR

---

## Key User Flows

### Flow 1: Descobrir e Comprar Ingresso
1. User abre app → Home Screen
2. Scroll/busca eventos → Tap em evento
3. Event Detail → Tap "Comprar Ingresso"
4. Purchase Sheet → Seleciona quantidade → Confirma
5. Order Confirmation → QR Code exibido

### Flow 2: Pedir no Bar
1. User em Event Detail → Tap "Ver Cardápio"
2. Bar Menu → Navega categorias
3. Tap em itens → Adiciona ao carrinho
4. Tap no ícone Cart (tab) → Cart Screen
5. Ajusta quantidades → "Finalizar Pedido"
6. Order Confirmation → QR Code para retirada

### Flow 3: Ver Meus Ingressos
1. User tap em Profile (tab)
2. Profile Screen → Tap "Meus Ingressos"
3. Lista de ingressos → Tap em ingresso
4. Ticket Detail → QR Code para entrada

---

## Color Choices

### Primary Palette (Dark Theme - Nightlife)
- **Background**: `#0F111A` (Deep charcoal)
- **Surface**: `#1A1D2E` (Elevated dark)
- **Primary/Accent**: `#D4AF37` (Gold - luxury accent)
- **Secondary**: `#8B5CF6` (Purple - nightlife vibe)
- **Foreground**: `#FFFFFF` (White text)
- **Muted**: `#9CA3AF` (Gray text)
- **Success**: `#22C55E` (Green)
- **Error**: `#EF4444` (Red)
- **Border**: `#2D3142` (Subtle borders)

### Rationale
- Tema escuro reflete ambiente noturno
- Dourado transmite exclusividade e premium
- Roxo adiciona energia e vibração de festa
- Alto contraste para legibilidade

---

## Typography

- **Font Family**: System default (San Francisco iOS / Roboto Android)
- **Headings**: Bold, 24-32px
- **Body**: Regular, 16-18px
- **Caption**: Regular, 12-14px
- **Button**: Semibold, 16px

---

## Navigation Structure

```
Tab Navigator
├── Home (Events List)
│   └── Event Detail (Stack)
│       ├── Purchase Sheet (Modal)
│       └── Bar Menu (Stack)
├── Cart/Bag
│   └── Order Confirmation (Stack)
└── Profile
    ├── My Tickets (Stack)
    └── Settings (Stack)
```

---

## Component Patterns

### Event Card
- Aspect ratio 16:9 image
- Gradient overlay for text readability
- Title, date, location, price badge

### Menu Item Card
- Horizontal layout: image left, info right
- Name, description (truncated), price
- Add button with quantity indicator

### Bottom Sheet
- Drag handle indicator
- Snap points: 50%, 90%
- Rounded top corners (16px)

### Buttons
- Primary: Gold background, dark text
- Secondary: Transparent, gold border
- Haptic feedback on press
- Scale animation (0.97)
