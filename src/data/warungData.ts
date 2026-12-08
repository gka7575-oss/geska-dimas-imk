import { CartItem, DeliveryZone, MenuItem, TrackedOrder } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_mie_ayam_bakso_1796734055166.jpg';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'mie-ayam-bakso-urat',
    name: 'Mie Ayam Bakso Urat',
    category: 'mie',
    categoryLabel: 'Mie Ayam',
    description: 'Mie kenyal racikan sendiri dengan bakso urat sapi asli dan pangsit.',
    price: 16000,
    image: '/src/assets/images/menu_mie_ayam_urat_1796734055923.jpg',
    prepMinutes: 10,
  },
  {
    id: 'bakso-telur-komplit',
    name: 'Bakso Telur Komplit',
    category: 'bakso',
    categoryLabel: 'Bakso',
    description: 'Bakso isi telur utuh, mie kuning, bihun, tahu bakso, dan kuah kaldu.',
    price: 15000,
    image: '/src/assets/images/menu_bakso_telur_1796734056933.jpg',
    prepMinutes: 8,
  },
  {
    id: 'mie-ayam-ceker-empuk',
    name: 'Mie Ayam Ceker Empuk',
    category: 'mie',
    categoryLabel: 'Mie Ayam',
    description: 'Topping ayam kecap gurih ditambah 3 ceker bacem empuk.',
    price: 13000,
    image: '/src/assets/images/menu_mie_ayam_ceker_1796734057525.jpg',
    prepMinutes: 9,
  },
  {
    id: 'es-teh-manis-jumbo',
    name: 'Es Teh Manis Jumbo',
    category: 'minum',
    categoryLabel: 'Minuman',
    description: 'Seduhan teh melati khas Bantul dengan gula batu asli.',
    price: 4000,
    image: '/src/assets/images/menu_es_teh_jumbo_1796734058832.jpg',
    isDrink: true,
    prepMinutes: 3,
  },
];

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: 'ngestiharjo',
    label: 'Ongkir Lokal Ngestiharjo, Kasihan',
    fee: 3000,
    eta: '15 – 20 Menit',
  },
  {
    id: 'umy-tamantirto',
    label: 'Area UMY & Tamantirto',
    fee: 4000,
    eta: '20 – 25 Menit',
  },
  {
    id: 'ringroad-selatan',
    label: 'Ringroad Selatan & Tirtonirmolo',
    fee: 5000,
    eta: '20 – 30 Menit',
  },
  {
    id: 'ambil-sendiri',
    label: 'Ambil Langsung di Warung',
    fee: 0,
    eta: '10 – 12 Menit',
  },
];

export const INITIAL_CART: CartItem[] = [
  {
    cartItemId: 'mie-ayam-bakso-urat__Pedas__Kuah Pisah',
    menuItemId: 'mie-ayam-bakso-urat',
    name: 'Mie Ayam Bakso Urat',
    price: 16000,
    quantity: 1,
    spiceLevel: 'Pedas',
    brothOption: 'Kuah Pisah',
  },
  {
    cartItemId: 'es-teh-manis-jumbo__default',
    menuItemId: 'es-teh-manis-jumbo',
    name: 'Es Teh Manis Jumbo',
    price: 4000,
    quantity: 1,
  },
];

export const INITIAL_TRACKED_ORDER: TrackedOrder = {
  orderNumber: 'MLN-042',
  customerName: 'Geska',
  address: 'Kost Putra Sonosewu No. 14, Ngestiharjo (Kuah pisah)',
  paymentMethod: 'QRIS',
  itemsSummary: [
    '1x Mie Ayam Bakso Urat (Pedas, Kuah Pisah)',
    '1x Es Teh Manis Jumbo',
  ],
  total: 23000,
  etaLabel: '~12 mnt',
  currentStage: 1,
  stageTimestamps: ['12.14 WIB', '12.16 WIB', '', ''],
  courierName: 'Mas Raka',
};

export const ORDER_STAGE_TEMPLATES = [
  {
    title: 'Pesanan Diterima Warung',
    detailPrefix: 'Pembayaran terkonfirmasi',
    icon: 'check',
    etaLabel: '~18 mnt',
  },
  {
    title: 'Sedang Dimasak di Dapur',
    detailPrefix: 'Mie & kuah bakso sedang disiapkan',
    icon: 'soup_kitchen',
    etaLabel: '~12 mnt',
  },
  {
    title: 'Kurir Menuju Ngestiharjo',
    detailPrefix: 'Pesanan sedang dalam perjalanan',
    icon: 'two_wheeler',
    etaLabel: '~5 mnt',
  },
  {
    title: 'Pesanan Tiba',
    detailPrefix: 'Selamat menikmati hidangan hangat',
    icon: 'home',
    etaLabel: 'Tiba',
  },
];
