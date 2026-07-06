import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { router } from "expo-router";
import { Product } from "../types/product";
import { getEcoScoreColor, getNutriScoreColor } from "../utils/scores";
import ScoreBadge from "./ScoreBadge";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => router.push(`/product/${product.id}`)}
    >
      {product.image ? (
        <Image source={{ uri: product.image }} style={styles.image} />
      ) : (
        <View style={styles.imagePlaceholder}>
          <Text style={styles.imagePlaceholderText}>No image</Text>
        </View>
      )}

      <View style={styles.content}>
        <Text style={styles.name}>{product.name}</Text>

        <Text style={styles.brand}>{product.brand}</Text>

        <View style={styles.badges}>
          <ScoreBadge
            title="NUTRI-SCORE"
            value={product.nutriScore}
            backgroundColor={getNutriScoreColor(product.nutriScore)}
            textColor="white"
          />

          <ScoreBadge
            title="ECO-SCORE"
            value={product.ecoScore}
            backgroundColor={getEcoScoreColor(product.ecoScore)}
            textColor="#4B5563"
          />
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    borderRadius: 24,
    padding: 16,
    marginBottom: 18,
    flexDirection: "row",
    alignItems: "center",

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },

  image: {
    width: 90,
    height: 90,
    borderRadius: 20,
    marginRight: 16,
  },

  content: {
    flex: 1,
  },

  name: {
    fontSize: 18,
    fontWeight: "700",
  },

  brand: {
    color: "gray",
    marginTop: 4,
    marginBottom: 10,
  },

  badges: {
    flexDirection: "row",
  },

  imagePlaceholder: {
    width: 90,
    height: 90,
    borderRadius: 20,
    marginRight: 16,
    backgroundColor: "#E5E7EB",
    justifyContent: "center",
    alignItems: "center",
  },

  imagePlaceholderText: {
    color: "#6B7280",
    fontSize: 12,
    fontWeight: "600",
  },
});
