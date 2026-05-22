import {
    Text,
    View,
} from "react-native";

type Props = {
  ingredients: string[];

  allergens: string;
};

export default function IngredientsCard({
  ingredients,
  allergens,
}: Props) {
  return (
    <View
      style={{
        backgroundColor: "#F7F7F7",

        borderRadius: 24,

        padding: 22,

        marginTop: 24,
      }}
    >
      <Text
        style={{
          fontSize: 22,

          fontWeight: "800",

          marginBottom: 18,
        }}
      >
        Ingredients
      </Text>

      <Text
        style={{
          fontSize: 16,

          lineHeight: 26,

          color: "#444",
        }}
      >
        {ingredients.join(", ")}
      </Text>

      <View
        style={{
          backgroundColor: "#FEF2F2",

          borderRadius: 16,

          padding: 16,

          marginTop: 22,
        }}
      >
        <Text
          style={{
            color: "#DC2626",

            fontWeight: "700",

            marginBottom: 6,
          }}
        >
          Allergen Warning
        </Text>

        <Text
          style={{
            color: "#7F1D1D",

            lineHeight: 22,
          }}
        >
          {allergens}
        </Text>
      </View>
    </View>
  );
}