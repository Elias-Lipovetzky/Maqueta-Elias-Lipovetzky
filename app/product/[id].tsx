import {
  Image,
  ScrollView,
  View,
} from "react-native";

import { useLocalSearchParams } from "expo-router";

import { products } from "../../data/products";


import ProductSummaryCard from "../../components/product/ProductSummaryCard";

import IngredientsCard from "../../components/product/IngredientsCard";

import NutritionCard from "../../components/product/NutritionCard";

export default function ProductScreen() {
  const { id } = useLocalSearchParams();

  const product = products.find(
    (p) => p.id === id
  );

  if (!product) {
    return null;
  }

  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: "#F5F5F5",
      }}
    >

      <Image
        source={{ uri: product.image }}
        style={{
          width: "100%",
          height: 350,
          backgroundColor: "white",
        }}
        resizeMode="contain"
      />
      <View
        style={{
          backgroundColor: "white",

          marginTop: -60,
          
          padding: 24,
        }}
      >

        <ProductSummaryCard
          name={product.name}
          brand={product.brand}
          quickFacts={product.quickFacts}
          nutriScore={product.nutriScore}
          ecoScore={product.ecoScore}
        />
        <IngredientsCard
          ingredients={product.ingredients}
          allergens={product.allergens}
        />

        <NutritionCard
          nutrition={product.nutrition}
        />
      </View>
    </ScrollView>
  );
}