import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { Ionicons } from "@expo/vector-icons";

type Props = {
  name: string;
  brand: string;
  onFavoritePress?: () => void;
};

export default function ProductHeader({ name, brand, onFavoritePress }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.name}>{name}</Text>

        <Text style={styles.brand}>{brand}</Text>
      </View>

      <TouchableOpacity style={styles.favoriteButton} onPress={onFavoritePress}>
        <Ionicons name="heart-outline" size={28} color="#1B5E20" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  content: {
    flex: 1,
  },

  name: {
    fontSize: 34,
    fontWeight: "800",
  },

  brand: {
    color: "gray",
    fontSize: 18,
    marginTop: 8,
  },

  favoriteButton: {
    backgroundColor: "#E8F5E9",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
});
