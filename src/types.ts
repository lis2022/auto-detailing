export interface ServicePackage {
  id: string;
  number: string;
  category: string;
  title: string;
  bullets: string[];
  price: string;
  description?: string;
  features?: string[];
  priceTier?: {
    small: string;
    suv: string;
    largeSuv: string;
  };
}

export interface EnhancementItem {
  name: string;
  description: string;
  price: string;
}

export interface InquiryFormData {
  name: string;
  email: string;
  phone: string;
  selectedPackage: string;
}
