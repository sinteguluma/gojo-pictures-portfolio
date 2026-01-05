
export interface PricingTier {
  name: string;
  price: string;
  features: string[];
  recommended?: boolean;
}

export interface PortfolioItem {
  id: number;
  url: string;
  category: string;
  title: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
