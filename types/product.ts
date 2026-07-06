export type Product = {
  id: string;

  name: string;

  brand: string;

  image: string;

  nutriScore: string | null;

  ecoScore: string | null;

  categories: string[];

  ingredients: string[];

  allergens: string[];

  nutrition: {
    energy: string;
    fat: string;
    protein: string;
    fiber: string;
    carbohydrates: string;
    sugars: string;
    salt: string;
  };
};
