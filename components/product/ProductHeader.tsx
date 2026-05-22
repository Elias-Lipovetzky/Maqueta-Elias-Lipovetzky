import {
    Text,
    View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

type Props = {
  name: string;
  brand: string;
};

export default function ProductHeader({
  name,
  brand,
}: Props) {
  return (
    <View
      style={{
        flexDirection: "row",

        justifyContent: "space-between",

        alignItems: "center",
      }}
    >
      <View style={{ flex: 1 }}>
        <Text
          style={{
            fontSize: 34,
            fontWeight: "800",
          }}
        >
          {name}
        </Text>

        <Text
          style={{
            color: "gray",
            fontSize: 18,
            marginTop: 8,
          }}
        >
          {brand}
        </Text>
      </View>

      <View
        style={{
          backgroundColor: "#E8F5E9",

          width: 60,
          height: 60,

          borderRadius: 30,

          justifyContent: "center",

          alignItems: "center",
        }}
      >
        <Ionicons
          name="heart-outline"
          size={28}
          color="#1B5E20"
        />
      </View>
    </View>
  );
}