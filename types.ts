
export interface User {
  id: string;
  name: string;
  email: string;
  profilePic?: string;
  scansCount: number;
}

export interface FruitAnalysis {
  name: string;
  scientificName: string;
  confidence: number;
  healthBenefits: string[];
  nutritionalFacts: {
    calories: string;
    vitaminC: string;
    fiber: string;
    potassium: string;
  };
  culinaryUses: string[];
  funFact: string;
}

export type AuthMode = 'login' | 'signup';

export interface ScanResult {
  id: string;
  date: string;
  fruit: FruitAnalysis;
  image: string;
}
