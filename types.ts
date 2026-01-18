
export interface Activity {
  id: string;
  title: string;
  price: string;
  priceDetails?: string;
  facilities: string[];
  includes: string[];
  image: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface GalleryItem {
  id: number;
  title: string;
  description: string;
  image: string;
  type: 'image' | 'video';
  videoThumbnail?: string;
}
