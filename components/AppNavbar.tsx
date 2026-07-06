import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { Ionicons } from "@expo/vector-icons";

type Props = {
  onMenuPress?: () => void;
  onProfilePress?: () => void;
};

export default function AppNavbar({ onMenuPress, onProfilePress }: Props) {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onMenuPress}>
        <Ionicons name="menu" size={28} color="#1B4332" />
      </TouchableOpacity>

      <Text style={styles.title}>Digital Epicurean</Text>

      <TouchableOpacity onPress={onProfilePress}>
        <Ionicons name="person-circle-outline" size={34} color="#1B4332" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 10,
    backgroundColor: "white",
  },

  title: {
    fontSize: 20,
    fontWeight: "800",
    color: "#1B4332",
  },
});
