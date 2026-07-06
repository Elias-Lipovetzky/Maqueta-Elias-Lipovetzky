import { Image, StyleSheet, Text, TouchableOpacity } from "react-native";

type Props = {
  name: string;
  image: string;
  onPress?: () => void;
};

export default function BrandCard({ name, image, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <Image source={{ uri: image }} style={styles.image} resizeMode="cover" />

      <Text style={styles.name}>{name}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 24,
    padding: 20,
    margin: 8,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 150,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },

  image: {
    width: 58,
    height: 58,
    borderRadius: 29,
    marginBottom: 16,
  },

  name: {
    fontSize: 15,
    fontWeight: "500",
  },
});
