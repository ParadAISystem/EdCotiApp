export type EventType = 'boda' | 'bautizo' | 'xv' | 'cumple';

export interface QuoteState {
  step: number;
  eventType: EventType | null;
  clientName: string;
  eventDate: string;
  eventTime: string;
  guests: number | '';
  duration: number | ''; // hours
  
  // Services
  hasDj: boolean;
  djType: 'fixed' | 'hourly';
  
  hasAudio: boolean;
  hasLighting: boolean;
  hasDanceFloor: boolean;
  hasGenerator: boolean;
  
  sparklersFrom: number; // Quantity
  
  hasPaperRain: boolean;
  hasDrinksBar: boolean;
  hasBack: boolean;
  hasDjBooth: boolean;

  // Modifiers
  discount: number;
  travelExpenses: number;
  extras: number;
}

export const INITIAL_STATE: QuoteState = {
  step: 1,
  eventType: null,
  clientName: '',
  eventDate: '',
  eventTime: '',
  guests: '',
  duration: '',
  
  hasDj: false,
  djType: 'fixed',
  
  hasAudio: false,
  hasLighting: false,
  hasDanceFloor: false,
  hasGenerator: false,
  
  sparklersFrom: 0,
  
  hasPaperRain: false,
  hasDrinksBar: false,
  hasBack: false,
  hasDjBooth: false,

  discount: 0,
  travelExpenses: 0,
  extras: 0
};
