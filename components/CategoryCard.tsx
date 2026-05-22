import { LinearGradient } from "expo-linear-gradient";
import { Text, TouchableOpacity } from "react-native";

type Props = {
  title: string;
  color: string;
};

export default function CategoryCard({
  title,
  color,
}: Props) {
  const gradientStart = color + "CC";

  return (
    <TouchableOpacity
      style={{
        flex: 1,
        margin: 8,
      }}
    >
      <LinearGradient
        colors={[gradientStart,color]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0.6, y: 0.6}}
        style={{
          padding: 20,
          borderRadius: 20,
          minHeight: 120,
          justifyContent: "flex-end",
        }}
      >
        <Text
          style={{
            color: "white",
            fontSize: 18,
            fontWeight: "700",
          }}
        >
          {title}
        </Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}