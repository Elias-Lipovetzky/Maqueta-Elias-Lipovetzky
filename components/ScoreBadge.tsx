import { Text, View } from "react-native";

import {
  getEcoScoreColor,
  getNutriScoreColor,
} from "../utils/scores";

type Props = {
  label: string;
  value: string;
};

export default function ScoreBadge({
  label,
  value,
}: Props) {
  const normalizedLabel =
    label.toLowerCase();

  const isNutri =
    normalizedLabel.includes("nutri");

  const backgroundColor = isNutri
    ? getNutriScoreColor(value)
    : getEcoScoreColor(value);

  return (
    <View
      style={{
        width: 95,

        height: 50,

        borderRadius: 6,

        backgroundColor,

        paddingHorizontal: 10,

        paddingVertical: 8,

        justifyContent: "space-between",

        marginRight: 10,
      }}
    >
      <Text
        style={{
          color: isNutri
            ? "white"
            : "#4B5563",

          fontSize: 11,

          fontWeight: "700",

          lineHeight: 10,
        }}
      >
        {isNutri
          ? "NUTRI-SCORE"
          : "ECO-SCORE"}
      </Text>

      <Text
        style={{
          color: isNutri
            ? "white"
            : "#4B5563",

          fontSize: 15,

          fontWeight: "800",

          lineHeight: 22,
        }}
      >
        {value}
      </Text>
    </View>
  );
}