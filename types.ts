export interface DietRecommendation {
  suggestionName: string;
  description: string;
  nutritionalBenefits: string[];
  preparationTime: string;
}

export interface PricingPlan {
  title: string;
  price: string;
  duration?: string;
  features: string[];
  isPremium: boolean;
  color: string;
}

export enum AppView {
  HOME = 'HOME',
  SURVEY = 'SURVEY',
  HYDRATION = 'HYDRATION',
  AI_TOOLS = 'AI_TOOLS',
  ABOUT = 'ABOUT'
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface Mentor {
  id: string;
  name: string;
  role: string;
  initials: string;
  rating: string;
  reviews: string;
  specialties: string;
  gradient: string; // Tailwind gradient classes
  iconColor: string; // Tailwind text color class
  whatsappNumber: string;
  meetLink: string;
}