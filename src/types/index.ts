export type VerdictType = 'compliant' | 'conditional' | 'noncompliant';

export interface Ingredient {
  id: string;
  name: string;
  status: VerdictType;
  explanation: string;
}

export interface ScanResult {
  id: string;
  date: string;
  productName: string;
  imageUrl: string;
  verdict: VerdictType;
  ingredients: Ingredient[];
}

export interface UserPreferences {
  halal: boolean;
  kosher: boolean;
  allergens: string[];
}
