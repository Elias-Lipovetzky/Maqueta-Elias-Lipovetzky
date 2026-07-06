import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Props = {
  manual: boolean;

  onSelectCamera: () => void;

  onSelectManual: () => void;
};

export default function ScannerSelector({
  manual,
  onSelectCamera,
  onSelectManual,
}: Props) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.button, !manual && styles.selectedButton]}
        onPress={onSelectCamera}
      >
        <Text style={[styles.text, !manual && styles.selectedText]}>
          Cámara
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, manual && styles.selectedButton]}
        onPress={onSelectManual}
      >
        <Text style={[styles.text, manual && styles.selectedText]}>Manual</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",

    alignSelf: "center",

    alignItems: "center",

    marginTop: 24,

    backgroundColor: "rgba(255,255,255,0.12)",

    borderRadius: 999,

    padding: 6,
  },

  button: {
    paddingHorizontal: 20,

    paddingVertical: 10,

    borderRadius: 999,
  },

  selectedButton: {
    backgroundColor: "white",
  },

  text: {
    color: "white",

    fontWeight: "600",
  },

  selectedText: {
    color: "black",

    fontWeight: "700",
  },
});
