import {
    Image,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import { router } from "expo-router";

import ScoreBadge from "./ScoreBadge";

type Props = {
  id: string;
  name: string;
  brand: string;
  image: string;
};

export default function ProductCard({
  id,
  name,
  brand,
  image,
}: Props) {
  return (
    <TouchableOpacity
      onPress={() => router.push(`/product/${id}`)}
      style={{
            backgroundColor: "white",

            borderRadius: 24,

            padding: 16,

            marginBottom: 18,

            flexDirection: "row",

            alignItems: "center",

            shadowColor: "#000",

            shadowOffset: {
                width: 0,
                height: 2,
            },

            shadowOpacity: 0.08,

            shadowRadius: 8,

            elevation: 3,
        }}
    >
      <Image
        source={{ uri: image }}
        style={{
            width: 90,
            height: 90,

            borderRadius: 20,

            marginRight: 16,
        }}
      />

      <View style={{ flex: 1 }}>
        <Text
          style={{
            fontSize: 18,
            fontWeight: "700",
          }}
        >
          {name}
        </Text>

        <Text
          style={{
            color: "gray",
            marginTop: 4,
            marginBottom: 10,
          }}
        >
          {brand}
        </Text>

        <View
          style={{
            flexDirection: "row",
          }}
        >
          <ScoreBadge label="Nutri" value="A" />
          <ScoreBadge label="Eco" value="A+" />
        </View>
      </View>
    </TouchableOpacity>
  );
}