import { Product } from "@/types/product";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  nutrition: Product["nutrition"];
};

export default function NutritionCard({ nutrition }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nutritional Values</Text>

      {!nutrition || Object.keys(nutrition).length === 0 ? (
        <Text style={styles.empty}>No nutritional information available.</Text>
      ) : (
        Object.entries(nutrition).map(([key, value]) => (
          <View key={key} style={styles.row}>
            <Text style={styles.label}>{key}</Text>

            <Text style={styles.value}>{value}</Text>
          </View>
        ))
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
    marginBottom: 60,
  },

  title: {
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 20,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },

  label: {
    color: "#6B7280",
    textTransform: "capitalize",
    fontSize: 16,
  },

  value: {
    fontSize: 16,
    fontWeight: "700",
  },

  empty: {
    color: "#6B7280",
    fontSize: 16,
  },
});
