import { Product } from "../types/product";

const BASE_URL = "https://world.openfoodfacts.org";
const PAGE_SIZE = 10;

const HEADERS = {
  Accept: "application/json",
  "Content-Type": "application/json",
  "User-Agent": "DigitalEpicurean/1.0 (School Project)",
};

const LIST_FIELDS = [
  "code",
  "product_name",
  "brands",
  "image_url",
  "nutriscore_grade",
  "ecoscore_grade",
].join(",");

const DETAIL_FIELDS = [
  LIST_FIELDS,
  "categories_tags",
  "ingredients",
  "allergens_tags",
  "nutriments",
].join(",");

type ApiProduct = {
  code?: string;
  product_name?: string;
  brands?: string;
  image_url?: string;
  nutriscore_grade?: string;
  ecoscore_grade?: string;
  categories_tags?: string[];
  ingredients?: { text: string }[];
  allergens_tags?: string[];
  nutriments?: {
    "energy-kcal"?: number;
    fat?: number;
    proteins?: number;
    fiber?: number;
    carbohydrates?: number;
    sugars?: number;
    salt?: number;
  };
};

type SearchResponse = {
  products?: ApiProduct[];
};

function formatNutrition(value?: number, unit = "g") {
  return value === undefined ? `0 ${unit}` : `${value} ${unit}`;
}

function mapProduct(api: ApiProduct): Product {
  const nutriments = api.nutriments ?? {};

  return {
    id: api.code ?? "",
    name: api.product_name ?? "Unknown product",
    brand: api.brands ?? "Unknown brand",
    image: api.image_url ?? "",
    nutriScore: api.nutriscore_grade ?? null,
    ecoScore: api.ecoscore_grade ?? null,
    categories: api.categories_tags ?? [],
    ingredients: api.ingredients?.map((ingredient) => ingredient.text) ?? [],
    allergens: api.allergens_tags ?? [],
    nutrition: {
      energy: formatNutrition(nutriments["energy-kcal"], "kcal"),
      fat: formatNutrition(nutriments.fat),
      protein: formatNutrition(nutriments.proteins),
      fiber: formatNutrition(nutriments.fiber),
      carbohydrates: formatNutrition(nutriments.carbohydrates),
      sugars: formatNutrition(nutriments.sugars),
      salt: formatNutrition(nutriments.salt),
    },
  };
}

async function requestJson<T>(url: string): Promise<T> {
  console.log("API URL:", url);

  const response = await fetch(url, {
    headers: {
      Accept: "application/json",
      "User-Agent": "DigitalEpicurean/1.0",
    },
  });

  const text = await response.text();

  console.log("API STATUS:", response.status);
  console.log("API BODY:", text.slice(0, 300));

  if (!response.ok) {
    throw new Error(`Open Food Facts request failed: ${response.status}`);
  }

  return JSON.parse(text);
}

async function searchProductsByParam(
  param: string,
  value: string,
  page = 1,
): Promise<Product[]> {
  const url =
    `${BASE_URL}/api/v2/search` +
    `?${param}=${encodeURIComponent(value)}` +
    `&page=${page}` +
    `&page_size=${PAGE_SIZE}` +
    `&fields=${LIST_FIELDS}`;

  const data = await requestJson<SearchResponse>(url);

  return data.products?.map(mapProduct) ?? [];
}

export async function getProduct(barcode: string): Promise<Product> {
  const url =
    `${BASE_URL}/api/v3/product/${barcode}.json` + `?fields=${DETAIL_FIELDS}`;

  const data = await requestJson<{ product?: ApiProduct }>(url);

  if (!data.product) {
    throw new Error("Product not found");
  }

  return mapProduct(data.product);
}

export function searchProducts(query: string, page = 1): Promise<Product[]> {
  return searchProductsByParam("search_terms", query, page);
}

export function getProductsByBrand(
  brand: string,
  page = 1,
): Promise<Product[]> {
  return searchProductsByParam("brands_tags", brand, page);
}

export function getProductsByCategory(
  category: string,
  page = 1,
): Promise<Product[]> {
  return searchProductsByParam("categories", category, page);
}

export function getProductsByLabel(
  label: string,
  page = 1,
): Promise<Product[]> {
  return searchProductsByParam("labels_tags", label, page);
}
