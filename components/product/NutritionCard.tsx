import {
    Text,
    View,
} from "react-native";

type Props = {
  nutrition: Record<string, string>;
};

export default function NutritionCard({
  nutrition,
}: Props) {
  return (
    <View
      style={{
        backgroundColor: "#F7F7F7",

        borderRadius: 24,

        padding: 22,

        marginTop: 24,

        marginBottom: 60,
      }}
    >
      <Text
        style={{
          fontSize: 22,

          fontWeight: "800",

          marginBottom: 20,
        }}
      >
        Nutritional Values
      </Text>

      {Object.entries(nutrition).map(
        ([key, value]) => (
          <View
            key={key}
            style={{
              flexDirection: "row",

              justifyContent: "space-between",

              paddingVertical: 12,

              borderBottomWidth: 1,

              borderBottomColor: "#E5E7EB",
            }}
          >
            <Text
              style={{
                color: "#6B7280",

                textTransform: "capitalize",

                fontSize: 16,
              }}
            >
              {key}
            </Text>

            <Text
              style={{
                fontWeight: "700",

                fontSize: 16,
              }}
            >
              {value}
            </Text>
          </View>
        )
      )}
    </View>
  );
}