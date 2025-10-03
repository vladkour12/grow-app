import { MicrogreenVariety } from '../types';

export const defaultVarieties: MicrogreenVariety[] = [
  {
    id: '1',
    name: 'Adzuki Bean',
    scientificName: 'Vigna angularis',
    difficulty: 'Medium',
    germinationTime: '6 days',
    growingTime: '15-17 days',
    totalTime: '21-23 days',
    optimalTemp: '18-24°C',
    optimalHumidity: '60-80%',
    lightNeeds: 'Medium',
    waterNeeds: 'Moderate',
    notes: '450g per 10x20 tray. Soak 8-24 hours. 6 days blackout. Creamy, earthy, nutty, slightly sweet taste.',
    pricing: {
      '500g': { price: 6.90, trays: 1, pricePerTray: 6.90 },
      '1kg': { price: 10.90, trays: 2, pricePerTray: 5.45 }
    },
    traySeeding: {
      gramsPerTray: 450,
      traysPer500g: 1,
      traysPer1kg: 2
    }
  },
  {
    id: '2',
    name: 'Alfalfa',
    scientificName: 'Medicago sativa',
    difficulty: 'Easy',
    germinationTime: '2-3 days',
    growingTime: '6-8 days',
    totalTime: '8-11 days',
    optimalTemp: '18-24°C',
    optimalHumidity: '60-80%',
    lightNeeds: 'Medium',
    waterNeeds: 'Moderate',
    notes: 'Easy to grow. No soaking required. Mild, fresh taste. High in vitamins and minerals.',
    pricing: {
      '500g': { price: 5.90, trays: 20, pricePerTray: 0.30 },
      '1kg': { price: 9.90, trays: 40, pricePerTray: 0.25 }
    },
    traySeeding: {
      gramsPerTray: 25,
      traysPer500g: 20,
      traysPer1kg: 40
    }
  },
  {
    id: '3',
    name: 'Red Amaranth',
    scientificName: 'Amaranthus tricolor',
    difficulty: 'Medium-Difficult',
    germinationTime: '3-4 days',
    growingTime: '12 days',
    totalTime: '15-16 days',
    optimalTemp: '20-25°C',
    optimalHumidity: '60-70%',
    lightNeeds: 'High',
    waterNeeds: 'Rare',
    notes: '16g per 10x20 tray. No soaking. 3-4 days blackout. Mild, slightly nutty taste. Red-pink stems, red leaves.',
    pricing: {
      '500g': { price: 7.90, trays: 31, pricePerTray: 0.25 },
      '1kg': { price: 14.90, trays: 62, pricePerTray: 0.24 }
    },
    traySeeding: {
      gramsPerTray: 16,
      traysPer500g: 31,
      traysPer1kg: 62
    }
  },
  {
    id: '4',
    name: 'Arugula Rocket',
    scientificName: 'Eruca vesicaria',
    difficulty: 'Easy',
    germinationTime: '2-3 days',
    growingTime: '5 days',
    totalTime: '7-8 days',
    optimalTemp: '18-24°C',
    optimalHumidity: '60-80%',
    lightNeeds: 'Medium',
    waterNeeds: 'Moderate',
    notes: '23.7g per 10x20 tray. No soaking. 2-3 days blackout. Peppery, sour taste. 95% germination rate.',
    pricing: {
      '500g': { price: 6.90, trays: 21, pricePerTray: 0.33 },
      '1kg': { price: 12.90, trays: 42, pricePerTray: 0.31 }
    },
    traySeeding: {
      gramsPerTray: 23.7,
      traysPer500g: 21,
      traysPer1kg: 42
    }
  },
  {
    id: '5',
    name: 'Asian Micro Mix',
    scientificName: 'Mixed Varieties',
    difficulty: 'Medium',
    germinationTime: '3 days',
    growingTime: '4-5 days',
    totalTime: '7-8 days',
    optimalTemp: '18-24°C',
    optimalHumidity: '60-80%',
    lightNeeds: 'Medium',
    waterNeeds: 'Moderate',
    notes: '20-30g per 10x20 tray. No soaking. 3 days blackout. Spicy taste. Mix of red and green leaves.',
    pricing: {
      '500g': { price: 8.90, trays: 20, pricePerTray: 0.45 },
      '1kg': { price: 15.90, trays: 40, pricePerTray: 0.40 }
    },
    traySeeding: {
      gramsPerTray: 25,
      traysPer500g: 20,
      traysPer1kg: 40
    }
  },
  {
    id: '6',
    name: 'Basil Cinnamon',
    scientificName: 'Ocimum basilicum',
    difficulty: 'Intermediate',
    germinationTime: '6-7 days',
    growingTime: '9-14 days',
    totalTime: '15-21 days',
    optimalTemp: '20-25°C',
    optimalHumidity: '60-80%',
    lightNeeds: 'High',
    waterNeeds: 'Minimum',
    notes: '15g per 10x20 tray. No soaking. 5-6 days blackout. Basilicious mint and fresh cinnamon taste.',
    pricing: {
      '500g': { price: 7.90, trays: 33, pricePerTray: 0.24 },
      '1kg': { price: 14.90, trays: 66, pricePerTray: 0.23 }
    },
    traySeeding: {
      gramsPerTray: 15,
      traysPer500g: 33,
      traysPer1kg: 66
    }
  },
  {
    id: '7',
    name: 'Beet Red',
    scientificName: 'Beta vulgaris',
    difficulty: 'Medium',
    germinationTime: '4-5 days',
    growingTime: '10-11 days',
    totalTime: '14-16 days',
    optimalTemp: '18-24°C',
    optimalHumidity: '60-80%',
    lightNeeds: 'High',
    waterNeeds: 'Rare',
    notes: '100g per 10x20 tray. Soak 3-4 hours. 4-5 days blackout. Earthy flavor. Red stems, green leaves with red veins.',
    pricing: {
      '500g': { price: 6.90, trays: 5, pricePerTray: 1.38 },
      '1kg': { price: 12.90, trays: 10, pricePerTray: 1.29 }
    },
    traySeeding: {
      gramsPerTray: 100,
      traysPer500g: 5,
      traysPer1kg: 10
    }
  },
  {
    id: '8',
    name: 'Beet Bulls Blood',
    scientificName: 'Beta vulgaris',
    difficulty: 'Medium',
    germinationTime: '4-6 days',
    growingTime: '8 days',
    totalTime: '12-14 days',
    optimalTemp: '18-24°C',
    optimalHumidity: '60-80%',
    lightNeeds: 'High',
    waterNeeds: 'Rare',
    notes: '100g per 10x20 tray. Soak 3-4 hours. 4-6 days blackout. Earthy flavor. Purple stems and leaves.',
    pricing: {
      '500g': { price: 7.90, trays: 5, pricePerTray: 1.58 },
      '1kg': { price: 13.90, trays: 10, pricePerTray: 1.39 }
    },
    traySeeding: {
      gramsPerTray: 100,
      traysPer500g: 5,
      traysPer1kg: 10
    }
  },
  {
    id: '9',
    name: 'Broccoli Calabrese',
    scientificName: 'Brassica oleracea',
    difficulty: 'Easy',
    germinationTime: '2-3 days',
    growingTime: '6-7 days',
    totalTime: '9-10 days',
    optimalTemp: '18-24°C',
    optimalHumidity: '60-80%',
    lightNeeds: 'Medium',
    waterNeeds: 'Moderate',
    notes: '50g per 10x20 tray. No soaking. 2-3 days blackout. Cabbage taste. 96% germination rate.',
    pricing: {
      '500g': { price: 6.90, trays: 10, pricePerTray: 0.69 },
      '1kg': { price: 12.90, trays: 20, pricePerTray: 0.65 }
    },
    traySeeding: {
      gramsPerTray: 50,
      traysPer500g: 10,
      traysPer1kg: 20
    }
  },
  {
    id: '10',
    name: 'Buckwheat',
    scientificName: 'Fagopyrum',
    difficulty: 'Easy',
    germinationTime: '3-4 days',
    growingTime: '5-8 days',
    totalTime: '8-12 days',
    optimalTemp: '18-24°C',
    optimalHumidity: '60-80%',
    lightNeeds: 'Medium',
    waterNeeds: 'Frequent',
    notes: 'Soak up to 4 hours. 3-4 days blackout. Green, salad taste. Light pink stems, green leaves.',
    pricing: {
      '500g': { price: 6.90, trays: 20, pricePerTray: 0.35 },
      '1kg': { price: 11.90, trays: 40, pricePerTray: 0.30 }
    },
    traySeeding: {
      gramsPerTray: 25,
      traysPer500g: 20,
      traysPer1kg: 40
    }
  },
  {
    id: '11',
    name: 'Dill Dakota',
    scientificName: 'Anethum graveolens',
    difficulty: 'Medium',
    germinationTime: '6-7 days',
    growingTime: '13 days',
    totalTime: '19-20 days',
    optimalTemp: '18-24°C',
    optimalHumidity: '60-80%',
    lightNeeds: 'Medium',
    waterNeeds: 'Rare',
    notes: '33g per 10x20 tray. No soaking. 5-6 days blackout. Sweet, savory with hints of grassy and lemon notes.',
    pricing: {
      '500g': { price: 7.90, trays: 15, pricePerTray: 0.53 },
      '1kg': { price: 14.90, trays: 30, pricePerTray: 0.50 }
    },
    traySeeding: {
      gramsPerTray: 33,
      traysPer500g: 15,
      traysPer1kg: 30
    }
  },
  {
    id: '12',
    name: 'Fenugreek',
    scientificName: 'Trigonella foenum-graecum',
    difficulty: 'Easy',
    germinationTime: '3 days',
    growingTime: '6 days',
    totalTime: '9 days',
    optimalTemp: '18-24°C',
    optimalHumidity: '60-80%',
    lightNeeds: 'Medium',
    waterNeeds: 'Moderate',
    notes: '50g per 10x20 tray. Soak 4-7 hours. 3 days blackout. Curry, garam masala taste. Grow on coconut mat.',
    pricing: {
      '500g': { price: 6.90, trays: 10, pricePerTray: 0.69 },
      '1kg': { price: 12.90, trays: 20, pricePerTray: 0.65 }
    },
    traySeeding: {
      gramsPerTray: 50,
      traysPer500g: 10,
      traysPer1kg: 20
    }
  },
  {
    id: '13',
    name: 'Kale Red Russian',
    scientificName: 'Brassica napus pabularia',
    difficulty: 'Easy',
    germinationTime: '3 days',
    growingTime: '5 days',
    totalTime: '8 days',
    optimalTemp: '18-24°C',
    optimalHumidity: '60-80%',
    lightNeeds: 'Medium',
    waterNeeds: 'Moderate',
    notes: '28.5g per 10x20 tray. No soaking. 3 days blackout. Bitter, sweet taste. Light purple stems, green leaves.',
    pricing: {
      '500g': { price: 7.90, trays: 17, pricePerTray: 0.46 },
      '1kg': { price: 14.90, trays: 35, pricePerTray: 0.43 }
    },
    traySeeding: {
      gramsPerTray: 28.5,
      traysPer500g: 17,
      traysPer1kg: 35
    }
  },
  {
    id: '14',
    name: 'Kohlrabi Red',
    scientificName: 'Brassica oleracea acephala gongylodes',
    difficulty: 'Easy',
    germinationTime: '3 days',
    growingTime: '4 days',
    totalTime: '7 days',
    optimalTemp: '18-24°C',
    optimalHumidity: '60-80%',
    lightNeeds: 'Medium',
    waterNeeds: 'Moderate',
    notes: '28g per 10x20 tray. No soaking. 3 days blackout. Light cabbage taste. Purple stems, deep green violet leaves.',
    pricing: {
      '500g': { price: 7.90, trays: 17, pricePerTray: 0.46 },
      '1kg': { price: 14.90, trays: 35, pricePerTray: 0.43 }
    },
    traySeeding: {
      gramsPerTray: 28,
      traysPer500g: 17,
      traysPer1kg: 35
    }
  },
  {
    id: '15',
    name: 'Komatsuna Red',
    scientificName: 'Brassica rapa var. perviridis',
    difficulty: 'Easy',
    germinationTime: '3 days',
    growingTime: '7-9 days',
    totalTime: '10-12 days',
    optimalTemp: '18-24°C',
    optimalHumidity: '60-80%',
    lightNeeds: 'Medium',
    waterNeeds: 'Moderate',
    notes: '24g per 10x20 tray. No soaking. 3 days blackout. Mild sweetness. Light green stems, green to purple leaves.',
    pricing: {
      '500g': { price: 7.90, trays: 20, pricePerTray: 0.40 },
      '1kg': { price: 14.90, trays: 40, pricePerTray: 0.37 }
    },
    traySeeding: {
      gramsPerTray: 24,
      traysPer500g: 20,
      traysPer1kg: 40
    }
  },
  {
    id: '16',
    name: 'Lemon Balm',
    scientificName: 'Melissa officinalis',
    difficulty: 'Difficult',
    germinationTime: '10-15 days',
    growingTime: '14 days',
    totalTime: '24-29 days',
    optimalTemp: '20-25°C',
    optimalHumidity: '70-80%',
    lightNeeds: 'High',
    waterNeeds: 'Regularly',
    notes: '5g per 10x20 tray. Soak 4-6 hours. 10-15 days blackout. Fresh lemon taste. White stems, green leaves.',
    pricing: {
      '500g': { price: 8.90, trays: 100, pricePerTray: 0.09 },
      '1kg': { price: 16.90, trays: 200, pricePerTray: 0.08 }
    },
    traySeeding: {
      gramsPerTray: 5,
      traysPer500g: 100,
      traysPer1kg: 200
    }
  },
  {
    id: '17',
    name: 'Lentils Red',
    scientificName: 'Lens culinaris',
    difficulty: 'Medium',
    germinationTime: '4 days',
    growingTime: '6 days',
    totalTime: '10 days',
    optimalTemp: '18-24°C',
    optimalHumidity: '60-80%',
    lightNeeds: 'Medium',
    waterNeeds: 'Frequent',
    notes: '150g per 10x20 tray. Soak 3-6 hours. 4 days blackout. Neutral, raw taste. Green stems and leaves.',
    pricing: {
      '500g': { price: 6.90, trays: 3, pricePerTray: 2.30 },
      '1kg': { price: 12.90, trays: 6, pricePerTray: 2.15 }
    },
    traySeeding: {
      gramsPerTray: 150,
      traysPer500g: 3,
      traysPer1kg: 6
    }
  },
  {
    id: '18',
    name: 'Lupine',
    scientificName: 'Lupinus Lutus',
    difficulty: 'Medium',
    germinationTime: '3-5 days',
    growingTime: '7 days',
    totalTime: '10-12 days',
    optimalTemp: '15-20°C',
    optimalHumidity: '60-80%',
    lightNeeds: 'Medium',
    waterNeeds: 'Moderate',
    notes: '230g per 10x20 tray. Soak 8 hours. 3-5 days blackout. Umami mild nutty sweet taste.',
    pricing: {
      '500g': { price: 7.90, trays: 2, pricePerTray: 3.95 },
      '1kg': { price: 14.90, trays: 4, pricePerTray: 3.73 }
    },
    traySeeding: {
      gramsPerTray: 230,
      traysPer500g: 2,
      traysPer1kg: 4
    }
  },
  {
    id: '19',
    name: 'Marigold Beauty',
    scientificName: 'Calendula Officinalis Pacific Beauty',
    difficulty: 'Medium',
    germinationTime: '4-5 days',
    growingTime: '6-8 days',
    totalTime: '10-13 days',
    optimalTemp: '18-24°C',
    optimalHumidity: '60-80%',
    lightNeeds: 'Medium',
    waterNeeds: 'Rare',
    notes: 'No soaking. 4-5 days blackout. Citrus, spicy taste. Green stems and leaves.',
    pricing: {
      '500g': { price: 7.90, trays: 20, pricePerTray: 0.40 },
      '1kg': { price: 14.90, trays: 40, pricePerTray: 0.37 }
    },
    traySeeding: {
      gramsPerTray: 25,
      traysPer500g: 20,
      traysPer1kg: 40
    }
  },
  {
    id: '20',
    name: 'Melon Cantaloupe',
    scientificName: 'Cucumis Melo',
    difficulty: 'Medium',
    germinationTime: '5-6 days',
    growingTime: '11-14 days',
    totalTime: '16-20 days',
    optimalTemp: '20-25°C',
    optimalHumidity: '60-80%',
    lightNeeds: 'High',
    waterNeeds: 'Rare',
    notes: '150g per 10x20 tray. Soak up to 2 hours. 5-6 days blackout. Sweet, crispy taste. White stems, green leaves.',
    pricing: {
      '500g': { price: 7.90, trays: 3, pricePerTray: 2.63 },
      '1kg': { price: 14.90, trays: 6, pricePerTray: 2.48 }
    },
    traySeeding: {
      gramsPerTray: 150,
      traysPer500g: 3,
      traysPer1kg: 6
    }
  },
  {
    id: '21',
    name: 'Mizuna Green',
    scientificName: 'Brassica rapa nipposinica',
    difficulty: 'Easy',
    germinationTime: '3-4 days',
    growingTime: '4-8 days',
    totalTime: '7-12 days',
    optimalTemp: '18-24°C',
    optimalHumidity: '60-80%',
    lightNeeds: 'Medium',
    waterNeeds: 'Moderate',
    notes: '18g per 10x20 tray. No soaking. 3-4 days blackout. Spicy taste. White green stems, green leaves.',
    pricing: {
      '500g': { price: 6.90, trays: 28, pricePerTray: 0.25 },
      '1kg': { price: 12.90, trays: 55, pricePerTray: 0.23 }
    },
    traySeeding: {
      gramsPerTray: 18,
      traysPer500g: 28,
      traysPer1kg: 55
    }
  },
  {
    id: '22',
    name: 'Mung Bean',
    scientificName: 'Vigna radiata',
    difficulty: 'Medium',
    germinationTime: '3-4 days',
    growingTime: '5 days',
    totalTime: '8-9 days',
    optimalTemp: '20-25°C',
    optimalHumidity: '60-80%',
    lightNeeds: 'Medium',
    waterNeeds: 'Moderate',
    notes: '215g per 10x20 tray. Soak up to 8 hours. 3-4 days blackout. Neutral taste. White to pink stems, green leaves.',
    pricing: {
      '500g': { price: 6.90, trays: 2, pricePerTray: 3.45 },
      '1kg': { price: 12.90, trays: 4, pricePerTray: 3.23 }
    },
    traySeeding: {
      gramsPerTray: 215,
      traysPer500g: 2,
      traysPer1kg: 4
    }
  },
  {
    id: '23',
    name: 'Mustard Red Giant',
    scientificName: 'Brassica juncea',
    difficulty: 'Easy',
    germinationTime: '3 days',
    growingTime: '5-8 days',
    totalTime: '8-11 days',
    optimalTemp: '18-24°C',
    optimalHumidity: '60-80%',
    lightNeeds: 'Medium',
    waterNeeds: 'Moderate',
    notes: '35g per 10x20 tray. No soaking. 3 days blackout. Spicy taste. White stems, green to red leaves.',
    pricing: {
      '500g': { price: 6.90, trays: 14, pricePerTray: 0.49 },
      '1kg': { price: 12.90, trays: 28, pricePerTray: 0.46 }
    },
    traySeeding: {
      gramsPerTray: 35,
      traysPer500g: 14,
      traysPer1kg: 28
    }
  },
  {
    id: '24',
    name: 'Popcorn',
    scientificName: 'Zea Mays',
    difficulty: 'Medium',
    germinationTime: '5 days',
    growingTime: '10 days',
    totalTime: '15 days',
    optimalTemp: '20-25°C',
    optimalHumidity: '60-80%',
    lightNeeds: 'Medium',
    waterNeeds: 'Frequent',
    notes: '315g per 10x20 tray. Soak 8-12 hours. 5 days blackout. Sugary, sweetness taste. Yellow stems and leaves.',
    pricing: {
      '500g': { price: 6.90, trays: 1, pricePerTray: 6.90 },
      '1kg': { price: 12.90, trays: 3, pricePerTray: 4.30 }
    },
    traySeeding: {
      gramsPerTray: 315,
      traysPer500g: 1,
      traysPer1kg: 3
    }
  },
  {
    id: '25',
    name: 'Radish Daikon',
    scientificName: 'Raphanus sativus',
    difficulty: 'Easy',
    germinationTime: '3 days',
    growingTime: '5 days',
    totalTime: '8 days',
    optimalTemp: '18-24°C',
    optimalHumidity: '60-80%',
    lightNeeds: 'Medium',
    waterNeeds: 'Frequent',
    notes: '30-40g per 10x20 tray. No soaking. 3 days blackout. Spicy taste. White stems, green leaves.',
    pricing: {
      '500g': { price: 6.90, trays: 15, pricePerTray: 0.46 },
      '1kg': { price: 12.90, trays: 30, pricePerTray: 0.43 }
    },
    traySeeding: {
      gramsPerTray: 35,
      traysPer500g: 15,
      traysPer1kg: 30
    }
  },
  {
    id: '26',
    name: 'Radish Red Rambo',
    scientificName: 'Raphanus sativus',
    difficulty: 'Easy',
    germinationTime: '3 days',
    growingTime: '6 days',
    totalTime: '9 days',
    optimalTemp: '18-24°C',
    optimalHumidity: '60-80%',
    lightNeeds: 'Medium',
    waterNeeds: 'Frequent',
    notes: '30-40g per 10x20 tray. No soaking. 3 days blackout. Spicy taste. Red stems, deep purple leaves.',
    pricing: {
      '500g': { price: 7.90, trays: 15, pricePerTray: 0.53 },
      '1kg': { price: 13.90, trays: 30, pricePerTray: 0.46 }
    },
    traySeeding: {
      gramsPerTray: 35,
      traysPer500g: 15,
      traysPer1kg: 30
    }
  },
  {
    id: '27',
    name: 'Sorrel Red Veined',
    scientificName: 'Rumex sanguineus',
    difficulty: 'Hard',
    germinationTime: '7-10 days',
    growingTime: '14 days',
    totalTime: '21 days',
    optimalTemp: '25-30°C',
    optimalHumidity: '60-80%',
    lightNeeds: 'High',
    waterNeeds: 'Rare',
    notes: '3g per 10x20 tray. No soaking. 7 days blackout. Lemony, sour taste. Red stems, green leaves with red veins.',
    pricing: {
      '500g': { price: 8.90, trays: 166, pricePerTray: 0.05 },
      '1kg': { price: 16.90, trays: 333, pricePerTray: 0.05 }
    },
    traySeeding: {
      gramsPerTray: 3,
      traysPer500g: 166,
      traysPer1kg: 333
    }
  },
  {
    id: '28',
    name: 'Sunflower Big',
    scientificName: 'Helianthus annuus',
    difficulty: 'Medium',
    germinationTime: '4 days',
    growingTime: '4-5 days',
    totalTime: '8-9 days',
    optimalTemp: '18-24°C',
    optimalHumidity: '60-80%',
    lightNeeds: 'High',
    waterNeeds: 'Frequent',
    notes: '150g per 10x20 tray. Soak 6 hours. 4-5 days blackout. Sweet taste. Light green stems, green leaves.',
    pricing: {
      '500g': { price: 6.90, trays: 3, pricePerTray: 2.30 },
      '1kg': { price: 12.90, trays: 6, pricePerTray: 2.15 }
    },
    traySeeding: {
      gramsPerTray: 150,
      traysPer500g: 3,
      traysPer1kg: 6
    }
  },
  {
    id: '29',
    name: 'Turnip',
    scientificName: 'Brassica rapa subsp. rapa',
    difficulty: 'Easy',
    germinationTime: '2-3 days',
    growingTime: '5-6 days',
    totalTime: '7-9 days',
    optimalTemp: '18-24°C',
    optimalHumidity: '60-80%',
    lightNeeds: 'Medium',
    waterNeeds: 'Frequent',
    notes: '24g per 10x20 tray. No soaking. 2-3 days blackout. Sweetness and hint of pepper spice. White stems, green leaves.',
    pricing: {
      '500g': { price: 6.90, trays: 23, pricePerTray: 0.30 },
      '1kg': { price: 12.90, trays: 46, pricePerTray: 0.28 }
    },
    traySeeding: {
      gramsPerTray: 24,
      traysPer500g: 23,
      traysPer1kg: 46
    }
  }
];
