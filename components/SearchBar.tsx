import { StyleSheet, TextInput, View } from "react-native";

import { Ionicons } from "@expo/vector-icons";

type Props = {
  value: string;

  onChangeText: (text: string) => void;

  onSubmitEditing?: () => void;

  placeholder?: string;
};

export default function SearchBar({
  value,
  onChangeText,
  onSubmitEditing,
  placeholder = "Search products...",
}: Props) {
  return (
    <View style={styles.container}>
      <Ionicons name="search" size={20} color="gray" />

      <TextInput
        style={styles.input}
        value={value}
        placeholder={placeholder}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmitEditing}
        returnKeyType="search"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",

    alignItems: "center",

    backgroundColor: "white",

    borderRadius: 20,

    paddingHorizontal: 16,

    paddingVertical: 14,
  },

  input: {
    flex: 1,

    marginLeft: 10,

    fontSize: 16,
  },
});
