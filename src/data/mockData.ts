import { ScanResult, UserPreferences } from '@/types';

export const mockScanHistory: ScanResult[] = [
  {
    id: '1',
    date: '2024-01-15T10:30:00Z',
    productName: 'Organic Granola Bar',
    imageUrl: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&q=80',
    verdict: 'compliant',
    ingredients: [
      {
        id: 'i1',
        name: 'Rolled Oats',
        status: 'compliant',
        explanation: 'Plant-based ingredient with no animal derivatives. Compliant with Halal and Kosher dietary requirements.'
      },
      {
        id: 'i2',
        name: 'Honey',
        status: 'compliant',
        explanation: 'Natural sweetener produced by bees. Generally accepted in Halal and Kosher diets when properly sourced.'
      },
      {
        id: 'i3',
        name: 'Almonds',
        status: 'compliant',
        explanation: 'Tree nut with no processing concerns. Compliant with dietary requirements. Note: Contains tree nuts.'
      },
      {
        id: 'i4',
        name: 'Coconut Oil',
        status: 'compliant',
        explanation: 'Plant-based oil with no animal derivatives. Fully compliant with Halal and Kosher standards.'
      }
    ]
  },
  {
    id: '2',
    date: '2024-01-14T15:45:00Z',
    productName: 'Mixed Berry Yogurt',
    imageUrl: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80',
    verdict: 'conditional',
    ingredients: [
      {
        id: 'i5',
        name: 'Cultured Milk',
        status: 'conditional',
        explanation: 'Dairy product that requires verification of source and processing methods. Ensure milk is from Halal/Kosher certified facilities.'
      },
      {
        id: 'i6',
        name: 'Strawberries',
        status: 'compliant',
        explanation: 'Fresh fruit ingredient with no processing concerns. Fully compliant with dietary requirements.'
      },
      {
        id: 'i7',
        name: 'Natural Flavors',
        status: 'conditional',
        explanation: 'May contain animal or plant derivatives. Verification needed to ensure compliance with dietary standards.'
      },
      {
        id: 'i8',
        name: 'Pectin',
        status: 'compliant',
        explanation: 'Plant-based gelling agent derived from fruit. Compliant with Halal and Kosher requirements.'
      }
    ]
  },
  {
    id: '3',
    date: '2024-01-13T09:20:00Z',
    productName: 'Chocolate Chip Cookies',
    imageUrl: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&q=80',
    verdict: 'conditional',
    ingredients: [
      {
        id: 'i9',
        name: 'Enriched Flour',
        status: 'compliant',
        explanation: 'Wheat flour fortified with vitamins. No animal derivatives in standard enrichment process.'
      },
      {
        id: 'i10',
        name: 'Sugar',
        status: 'compliant',
        explanation: 'Refined cane sugar. Compliant when processed without bone char filtration.'
      },
      {
        id: 'i11',
        name: 'Butter',
        status: 'conditional',
        explanation: 'Dairy product requiring verification of source. Must be from certified Halal/Kosher facilities.'
      },
      {
        id: 'i12',
        name: 'Mono and Diglycerides',
        status: 'conditional',
        explanation: 'Emulsifiers that may be derived from animal or plant sources. Source verification strongly recommended.'
      },
      {
        id: 'i13',
        name: 'Natural and Artificial Flavors',
        status: 'conditional',
        explanation: 'May contain alcohol or animal-derived compounds. Requires detailed ingredient disclosure for compliance.'
      }
    ]
  },
  {
    id: '4',
    date: '2024-01-12T14:10:00Z',
    productName: 'Gummy Bears',
    imageUrl: 'https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=400&q=80',
    verdict: 'noncompliant',
    ingredients: [
      {
        id: 'i14',
        name: 'Corn Syrup',
        status: 'compliant',
        explanation: 'Plant-based sweetener with no animal derivatives. Compliant with dietary requirements.'
      },
      {
        id: 'i15',
        name: 'Gelatin',
        status: 'noncompliant',
        explanation: 'Derived from pork or non-Halal/Kosher animal sources. Not compliant unless certified from permissible sources.'
      },
      {
        id: 'i16',
        name: 'Citric Acid',
        status: 'compliant',
        explanation: 'Typically derived from fermentation of plant sugars. Compliant with dietary standards.'
      },
      {
        id: 'i17',
        name: 'Artificial Colors (Red 40)',
        status: 'compliant',
        explanation: 'Synthetic dye with no animal derivatives. Compliant with Halal and Kosher requirements.'
      }
    ]
  }
];

export const defaultPreferences: UserPreferences = {
  halal: true,
  kosher: false,
  allergens: []
};

export const availableAllergens = [
  'Peanuts',
  'Tree Nuts',
  'Milk',
  'Eggs',
  'Fish',
  'Shellfish',
  'Soy',
  'Wheat',
  'Sesame'
];
