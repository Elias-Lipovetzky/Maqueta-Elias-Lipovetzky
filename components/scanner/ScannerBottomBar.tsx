import { StyleSheet, Text, View } from "react-native";

import { Ionicons } from "@expo/vector-icons";

export default function ScannerBottomBar() {
  return (
    <View style={styles.container}>
      <Ionicons name="time-outline" size={18} color="white" />

      <Text style={styles.text}>Recientes</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",

    bottom: 30,

    alignSelf: "center",

    flexDirection: "row",

    alignItems: "center",

    paddingHorizontal: 18,

    paddingVertical: 12,

    borderRadius: 999,

    backgroundColor: "rgba(255,255,255,0.12)",
  },

  text: {
    color: "white",

    marginLeft: 8,

    fontWeight: "600",
  },
});
