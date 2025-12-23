
export interface ServiceItem {
  name: string;
  price: number;
  note?: string;
  category?: 'passadoria' | 'lavanderia';
}

export interface PackageItem {
  name: string;
  price: number;
  description: string;
  validity: string;
}

export interface WorkingHours {
  day: string;
  hours: string;
}
