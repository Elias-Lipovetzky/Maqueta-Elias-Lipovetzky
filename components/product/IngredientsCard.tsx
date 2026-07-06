import { StyleSheet, Text, View } from "react-native";

type Props = {
  ingredients: string[];
  allergens: string[];
};

export default function IngredientsCard({ ingredients, allergens }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ingredients</Text>

      <Text style={styles.ingredients}>
        {ingredients.length > 0
          ? ingredients.join(", ")
          : "No ingredient information available."}
      </Text>

      {allergens && (
        <View style={styles.warningContainer}>
          <Text style={styles.warningTitle}>Allergen Warning</Text>

          <Text style={styles.warningText}>
            {allergens.length > 0
              ? allergens.join(", ")
              : "No allergens declared."}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#F7F7F7",
    borderRadius: 24,
    padding: 22,
    marginTop: 24,
  },

  title: {
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 18,
  },

  ingredients: {
    fontSize: 16,
    lineHeight: 26,
    color: "#444",
  },

  warningContainer: {
    backgroundColor: "#FEF2F2",
    borderRadius: 16,
    padding: 16,
    marginTop: 22,
  },

  warningTitle: {
    color: "#DC2626",
    fontWeight: "700",
    marginBottom: 6,
  },

  warningText: {
    color: "#7F1D1D",
    lineHeight: 22,
  },
});
