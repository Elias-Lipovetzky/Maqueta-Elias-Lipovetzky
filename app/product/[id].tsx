import { useEffect, useState } from "react";

import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useLocalSearchParams } from "expo-router";

import IngredientsCard from "../../components/product/IngredientsCard";
import NutritionCard from "../../components/product/NutritionCard";
import ProductSummaryCard from "../../components/product/ProductSummaryCard";

import { getProduct } from "../../services/openFoodFacts";

import { Product } from "../../types/product";

export default function ProductScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      return;
    }

    loadProduct();
  }, [id]);

  async function loadProduct() {
    try {
      setLoading(true);

      const result = await getProduct(id);

      setProduct(result);
    } catch (error) {
      console.error(error);
      setProduct(null);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.center}>
        <Text>Product not found.</Text>
      </View>
    );
  }

  const quickFacts = {
    energy: product.nutrition.energy,
    fat: product.nutrition.fat,
    protein: product.nutrition.protein,
    fiber: product.nutrition.fiber,
  };

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: product.image }}
        style={styles.image}
        resizeMode="contain"
      />

      <View style={styles.content}>
        <ProductSummaryCard
          name={product.name}
          brand={product.brand}
          quickFacts={quickFacts}
          nutriScore={product.nutriScore}
          ecoScore={product.ecoScore}
        />

        <IngredientsCard
          ingredients={product.ingredients}
          allergens={product.allergens}
        />

        <NutritionCard nutrition={product.nutrition} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },

  image: {
    width: "100%",
    height: 350,
    backgroundColor: "white",
  },

  content: {
    backgroundColor: "white",
    marginTop: -60,
    padding: 24,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
