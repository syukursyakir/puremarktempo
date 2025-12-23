export type VerdictType = 'compliant' | 'conditional' | 'noncompliant';

export interface Ingredient {
  id: string;
  name: string;
  status: VerdictType;
  explanation: string;
}

export interface Scan {
  id: string;
  date: string;
  productName: string;
  imageUrl: string;
  verdict: VerdictType;
  ingredients: Ingredient[];
}

export interface UserPreferences {
  isHalal: boolean;
  isKosher: boolean;
  allergens: string[];
}
