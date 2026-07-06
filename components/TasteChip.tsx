import { StyleSheet, Text, TouchableOpacity } from "react-native";

type Props = {
  name: string;
  onPress?: () => void;
};

export default function TasteChip({ name, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <Text style={styles.text}>{name}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#DCECCF",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    marginRight: 10,
    marginBottom: 12,
  },

  text: {
    color: "#5F7556",
    fontSize: 13,
    fontWeight: "500",
  },
});
