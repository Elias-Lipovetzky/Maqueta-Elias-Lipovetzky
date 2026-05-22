import {
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

export default function AppNavbar() {
  return (
    <View
      style={{
        flexDirection: "row",

        alignItems: "center",

        justifyContent: "space-between",

        paddingHorizontal: 24,

        paddingTop: 10,

        paddingBottom: 10,

        backgroundColor: "white",
      }}
    >
      {/* LEFT */}
      <TouchableOpacity>
        <Ionicons
          name="menu"
          size={28}
          color="#1B4332"
        />
      </TouchableOpacity>

      {/* CENTER */}
      <Text
        style={{
          fontSize: 20,

          fontWeight: "800",

          color: "#1B4332",
        }}
      >
        Digital Epicurean
      </Text>

      {/* RIGHT */}
      <TouchableOpacity>
        <Ionicons
          name="person-circle-outline"
          size={34}
          color="#1B4332"
        />
      </TouchableOpacity>
    </View>
  );
}