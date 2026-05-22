import {
    TextInput,
    View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

export default function SearchBar() {
  return (
    <View
      style={{
        backgroundColor: "white",

        borderRadius: 20,

        paddingHorizontal: 16,

        paddingVertical: 14,

        flexDirection: "row",

        alignItems: "center",

        marginBottom: 24,
      }}
    >
      <Ionicons
        name="search"
        size={20}
        color="gray"
      />

      <TextInput
        placeholder="Search products..."
        style={{
          marginLeft: 10,
          flex: 1,
          fontSize: 16,
        }}
      />
    </View>
  );
}