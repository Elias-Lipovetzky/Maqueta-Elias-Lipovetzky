import { StyleSheet, Text, View } from "react-native";

import { Ionicons } from "@expo/vector-icons";

export default function ScannerInfoCard() {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <View style={styles.iconBackground}>
          <Ionicons name="alert" size={18} color="#1B4332" />
        </View>
      </View>

      <Text style={styles.text}>
        Evita reflejos en el empaque para una detección más rápida
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 28,

    flexDirection: "row",

    alignItems: "center",

    width: 320,

    padding: 16,

    borderRadius: 20,

    backgroundColor: "rgba(255,255,255,0.12)",
  },

  iconContainer: {
    width: 50,

    height: 50,

    marginRight: 12,

    borderRadius: 10,

    justifyContent: "center",

    alignItems: "center",

    backgroundColor: "#36724f5b",
  },

  iconBackground: {
    width: 32,

    height: 32,

    borderRadius: 999,

    justifyContent: "center",

    alignItems: "center",

    backgroundColor: "#36724f",
  },

  text: {
    flex: 1,

    color: "white",

    lineHeight: 22,
  },
});
