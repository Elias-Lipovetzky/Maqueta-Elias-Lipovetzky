import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { MaterialCommunityIcons } from "@expo/vector-icons";

type Props = {
  onScanPress: () => void;
};

export default function ScannerFrame({ onScanPress }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.outerFrame}>
        <View style={styles.innerFrame}>
          <View style={[styles.corner, styles.topLeft]} />

          <View style={[styles.corner, styles.topRight]} />

          <View style={[styles.corner, styles.bottomLeft]} />

          <View style={[styles.corner, styles.bottomRight]} />
        </View>
      </View>

      <Text style={styles.instruction}>
        Alinea el código de barras
        {"\n"}
        dentro del recuadro
      </Text>

      <View style={styles.dots}>
        <View style={[styles.dot, styles.activeDot]} />

        <View style={styles.dot} />

        <View style={styles.dot} />
      </View>

      <TouchableOpacity style={styles.scanButton} onPress={onScanPress}>
        <MaterialCommunityIcons name="barcode-scan" size={42} color="white" />
      </TouchableOpacity>

      <Text style={styles.scanText}>Disparar escaneo</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",

    marginTop: 50,
  },

  outerFrame: {
    width: 300,

    height: 150,

    borderRadius: 28,

    borderWidth: 1.5,

    borderColor: "rgba(30,211,20,0.15)",

    justifyContent: "center",

    alignItems: "center",
  },

  innerFrame: {
    width: 275,

    height: 130,

    position: "relative",
  },

  corner: {
    position: "absolute",

    width: 40,

    height: 40,

    borderColor: "#36724f",
  },

  topLeft: {
    top: 0,

    left: 0,

    borderTopWidth: 6,

    borderLeftWidth: 6,

    borderTopLeftRadius: 12,
  },

  topRight: {
    top: 0,

    right: 0,

    borderTopWidth: 6,

    borderRightWidth: 6,

    borderTopRightRadius: 12,
  },

  bottomLeft: {
    bottom: 0,

    left: 0,

    borderBottomWidth: 6,

    borderLeftWidth: 6,

    borderBottomLeftRadius: 12,
  },

  bottomRight: {
    bottom: 0,

    right: 0,

    borderBottomWidth: 6,

    borderRightWidth: 6,

    borderBottomRightRadius: 12,
  },

  instruction: {
    color: "white",

    marginTop: 20,

    fontSize: 16,

    fontWeight: "500",

    textAlign: "center",
  },

  dots: {
    flexDirection: "row",

    marginTop: 18,

    gap: 8,
  },

  dot: {
    width: 8,

    height: 8,

    borderRadius: 999,

    backgroundColor: "rgba(255,255,255,0.3)",
  },

  activeDot: {
    backgroundColor: "#7CFFB2",
  },

  scanButton: {
    marginTop: 28,

    width: 96,

    height: 96,

    borderRadius: 999,

    backgroundColor: "rgba(255,255,255,0.12)",

    borderWidth: 2,

    borderColor: "rgba(255,255,255,0.2)",

    justifyContent: "center",

    alignItems: "center",
  },

  scanText: {
    color: "white",

    marginTop: 10,

    fontSize: 16,

    fontWeight: "600",
  },
});
