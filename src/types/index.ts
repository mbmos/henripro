export type ProductCategory = 'marques_propres' | 'marques_internationales';

export type OrderStatus = 'en_attente' | 'confirmee' | 'livree' | 'annulee';

export type ContactType = 'client' | 'distributeur' | 'fournisseur';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: ProductCategory;
  brand: string;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  productId: string;
  product?: Product;
  quantity: number;
  status: OrderStatus;
  createdAt: Date;
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  subject: string;
  type: ContactType;
  message: string;
  read: boolean;
  createdAt: Date;
}

export interface Admin {
  id: string;
  email: string;
}

export interface JWTPayload {
  adminId: string;
  email: string;
}

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  en_attente: 'En attente',
  confirmee: 'Confirmée',
  livree: 'Livrée',
  annulee: 'Annulée',
};

export const ORDER_STATUS_COLORS: Record<OrderStatus, string> = {
  en_attente: 'warning',
  confirmee: 'primary',
  livree: 'success',
  annulee: 'danger',
};

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  marques_propres: 'Marques Propres',
  marques_internationales: 'Marques Internationales',
};

export const CONTACT_TYPE_LABELS: Record<ContactType, string> = {
  client: 'Client',
  distributeur: 'Distributeur',
  fournisseur: 'Fournisseur',
};

export const BRANDS_PROPRES = [
  "Africa's Choice",
  'Texas',
  'Apollo',
  'Diamond',
  'Diva',
  'Simba',
];

export const BRANDS_INTERNATIONALES = [
  'Colgate-Palmolive',
  'SC Johnson',
  'Danone',
  'Johnson & Johnson',
  'Fromageries Bel',
];
