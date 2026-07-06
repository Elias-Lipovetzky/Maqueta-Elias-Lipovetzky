import { StyleSheet, Text, View } from "react-native";

type Props = {
  title: string;
  value: string | null;
  backgroundColor: string;
  textColor: string;
};

export default function ScoreBadge({
  title,
  value,
  backgroundColor,
  textColor,
}: Props) {
  const displayValue =
    !value || value.toLowerCase() === "not-applicable"
      ? "N/A"
      : value.toUpperCase();

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <Text style={[styles.label, { color: textColor }]}>{title}</Text>

      <Text style={[styles.value, { color: textColor }]}>{displayValue}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 95,
    height: 50,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    justifyContent: "space-between",
    marginRight: 10,
  },

  label: {
    fontSize: 11,
    fontWeight: "700",
    lineHeight: 10,
  },

  value: {
    fontSize: 15,
    fontWeight: "800",
    lineHeight: 22,
  },
});
