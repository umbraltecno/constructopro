
export enum AppView {
  ADMIN = 'ADMIN',
  CLIENT = 'CLIENT',
  LOGISTICS = 'LOGISTICS'
}

export interface Product {
  id: string;
  name: string;
  category: string;
  stock: number;
  acopio: number; // Material already sold but stored in warehouse
  price: number;
  unit: string;
  minStock: number;
}

export interface Sale {
  id: string;
  customer: string;
  items: Array<{ productId: string; quantity: number; price: number }>;
  total: number;
  date: string;
  status: 'PENDING' | 'PAID' | 'DELIVERED';
  isAcopio: boolean;
}

export interface Delivery {
  id: string;
  saleId: string;
  customerName: string;
  address: string;
  items: string[];
  status: 'SCHEDULED' | 'IN_TRANSIT' | 'DELIVERED';
  driverId?: string;
}

export interface MaterialCalculationResult {
  materials: Array<{
    name: string;
    quantity: number;
    unit: string;
    reasoning: string;
  }>;
  totalEstimatedPrice?: number;
}
