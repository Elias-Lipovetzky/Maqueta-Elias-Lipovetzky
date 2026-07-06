import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

type Props = {
  title: string;
  color: string;
  onPress?: () => void;
};

export default function CategoryCard({ title, color, onPress }: Props) {
  const gradientStart = `${color}CC`;

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <LinearGradient
        colors={[gradientStart, color]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0.6, y: 0.6 }}
        style={styles.gradient}
      >
        <Text style={styles.title}>{title}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 8,
  },

  gradient: {
    padding: 20,
    borderRadius: 20,
    minHeight: 120,
    justifyContent: "flex-end",
  },

  title: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
  },
});
