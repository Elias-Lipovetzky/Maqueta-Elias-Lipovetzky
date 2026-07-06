import { StyleSheet, TouchableOpacity, View } from "react-native";

import { Ionicons } from "@expo/vector-icons";

type Props = {
  torch: boolean;

  onBack: () => void;

  onToggleTorch: () => void;
};

export default function ScannerTopBar({ torch, onBack, onToggleTorch }: Props) {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onBack}>
        <Ionicons name="close" size={30} color="white" />
      </TouchableOpacity>

      <TouchableOpacity onPress={onToggleTorch}>
        <Ionicons
          name={torch ? "flashlight" : "flashlight-outline"}
          size={28}
          color="white"
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",

    paddingHorizontal: 24,

    paddingTop: 70,
  },
});
