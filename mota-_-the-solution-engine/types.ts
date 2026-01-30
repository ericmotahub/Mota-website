
export enum PortalType {
  FILMMAKERS = 'filmmakers',
  PARTNERS = 'partners',
  CREW = 'crew'
}

export enum ViewType {
  HOME = 'home',
  FILMMAKERS = 'filmmakers',
  PARTNERS = 'partners',
  CREW = 'crew',
  CONTACT = 'contact',
  LOGIN = 'login'
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export interface StudioRecommendation {
  name: string;
  specialty: string;
  location: string;
  reason: string;
}
