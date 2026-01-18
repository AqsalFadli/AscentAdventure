
import { Activity, NavItem, GalleryItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Aktivitas', href: '#activities' },
  { label: 'Tentang Kami', href: '#about' },
];

export const ACTIVITIES: Activity[] = [
  {
    id: 'rafting',
    title: 'RAFTING',
    price: 'Rp. 150.000',
    priceDetails: '/orang (Min. 5 orang)',
    facilities: ['Perahu', 'Pelampung', 'Helm'],
    includes: ['Guide & Rescue', 'P3K / Safety Equipment', 'Tempat Bilas', 'Asuransi', 'Lokal Transport', 'Instruktur'],
    image: 'https://i.pinimg.com/1200x/bb/e0/6c/bbe06c636949f402859a6b76b9a0bd5f.jpg'
  },
  {
    id: 'atv',
    title: 'FUN ATV',
    price: 'Mulai Rp. 175.000',
    priceDetails: 'Single: 175k | Double: 225k',
    facilities: ['Unit ATV', 'Helm'],
    includes: ['Instruktur', 'P3K / Safety Equipment', 'Asuransi', 'Lokal Transport', 'Tiket Jalur'],
    image: 'https://i.pinimg.com/1200x/ee/af/2a/eeaf2aeb16d70f71533691a38de9c7a2.jpg'
  },
  {
    id: 'offroad',
    title: 'OFFROAD',
    price: 'Rp. 1.500.000',
    priceDetails: '/Unit (Max. 7 Orang)',
    facilities: ['Unit Offroad Land Rover'],
    includes: ['Driver', 'Instruktur', 'P3K / Safety Equipment', 'Asuransi', 'Lokal Transport', 'Tiket Jalur'],
    image: 'https://i.pinimg.com/1200x/8f/a7/ec/8fa7ecba3e488272fc445f16444119cd.jpg'
  },
  {
    id: 'paintball',
    title: 'PAINTBALL',
    price: 'Rp. 75.000',
    priceDetails: '/Orang (Min. 10 Orang)',
    facilities: ['Seragam', 'Rompi Pelindung', 'Masker/Google', 'Marker/Senapan', 'Peluru 30 Butir'],
    includes: ['Instruktur', 'Tiket', 'P3K / Safety Equipment', 'Lokal Transport'],
    image: 'https://i.pinimg.com/1200x/56/37/a6/5637a698008f5d97e9c382e64eb607a6.jpg'
  },
  {
    id: 'flyingfox',
    title: 'FLYING FOX',
    price: 'Rp. 25.000',
    priceDetails: '/Orang',
    facilities: ['Harness Pengaman'],
    includes: ['Instruktur', 'P3K / Safety Equipment', 'Lokal Transport', 'Tiket'],
    image: 'https://i.pinimg.com/1200x/74/3b/c1/743bc196ea1d76fc3e3f70ed301f9b84.jpg'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    title: 'Rafting Seru',
    description: 'Arung Jeram seru di Sungai Palayangan dengan arus yang menantang adrenalin.',
    image: 'https://i.pinimg.com/1200x/bb/e0/6c/bbe06c636949f402859a6b76b9a0bd5f.jpg',
    type: 'image'
  },
  {
    id: 2,
    title: 'ATV Adventure',
    description: 'Menjelajahi keindahan kebun teh Pangalengan dengan armada ATV terbaru.',
    image: 'https://i.pinimg.com/1200x/ee/af/2a/eeaf2aeb16d70f71533691a38de9c7a2.jpg',
    type: 'image'
  },
  {
    id: 3,
    title: 'Land Rover Offroad',
    description: 'Sensasi offroad legendaris menembus hutan dan jalur berlumpur.',
    image: 'https://i.pinimg.com/1200x/8f/a7/ec/8fa7ecba3e488272fc445f16444119cd.jpg',
    type: 'image'
  },
  {
    id: 4,
    title: 'Paintball War',
    description: 'Strategi dan kerja sama tim dalam simulasi pertempuran hutan.',
    image: 'https://i.pinimg.com/1200x/56/37/a6/5637a698008f5d97e9c382e64eb607a6.jpg',
    type: 'image'
  },
  {
    id: 5,
    title: 'Flying Fox',
    description: 'Meluncur di atas ketinggian dengan pemandangan danau dan kebun teh.',
    image: 'https://i.pinimg.com/1200x/74/3b/c1/743bc196ea1d76fc3e3f70ed301f9b84.jpg',
    type: 'image'
  }
];
