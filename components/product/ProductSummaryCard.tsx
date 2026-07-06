import { ScrollView, StyleSheet, Text, View } from "react-native";

import { getEcoScoreColor, getNutriScoreColor } from "../../utils/scores";

type Props = {
  name: string;
  brand: string;
  quickFacts: {
    energy: string;
    fat: string;
    protein: string;
    fiber: string;
  };
  nutriScore: string | null;
  ecoScore: string | null;
};

type ScoreCardProps = {
  title: string;
  score: string | null;
  color: string;
};

function ScoreCard({ title, score, color }: ScoreCardProps) {
  const displayValue =
    !score || score.toLowerCase() === "not-applicable"
      ? "N/A"
      : score.toUpperCase();
  return (
    <View style={styles.scoreCard}>
      <Text style={styles.scoreTitle}>{title}</Text>

      <View style={[styles.scoreBadge, { backgroundColor: color }]}>
        <Text style={styles.scoreValue}>{displayValue}</Text>
      </View>
    </View>
  );
}

export default function ProductSummaryCard({
  name,
  brand,
  quickFacts,
  nutriScore,
  ecoScore,
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.brand}>{brand.toUpperCase()}</Text>

      <Text style={styles.name}>{name}</Text>

      <View style={styles.scoreContainer}>
        <ScoreCard
          title="NUTRI-SCORE"
          score={nutriScore}
          color={getNutriScoreColor(nutriScore)}
        />

        <ScoreCard
          title="ECO-SCORE"
          score={ecoScore}
          color={getEcoScoreColor(ecoScore)}
        />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.macroContainer}
      >
        {Object.entries(quickFacts).map(([key, value]) => (
          <View key={key} style={styles.macroChip}>
            <Text style={styles.macroLabel}>{key.toUpperCase()}</Text>

            <Text style={styles.macroValue}>{value}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    borderRadius: 32,
    padding: 24,
    marginTop: -70,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 6,
  },

  brand: {
    color: "#16A34A",
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 10,
  },

  name: {
    fontSize: 34,
    fontWeight: "800",
    lineHeight: 38,
  },

  scoreContainer: {
    flexDirection: "row",
    height: 150,
    width: 200,
    marginTop: 24,
    gap: 12,
  },

  scoreCard: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    borderRadius: 14,
    padding: 16,
    justifyContent: "space-between",
  },

  scoreTitle: {
    color: "#6B7280",
    fontSize: 17,
    fontWeight: "700",
  },

  scoreBadge: {
    width: 54,
    height: 54,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },

  scoreValue: {
    color: "white",
    fontSize: 28,
    fontWeight: "900",
  },

  macroContainer: {
    marginTop: 24,
    paddingRight: 20,
  },

  macroChip: {
    backgroundColor: "#E8F5E9",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 10,
    minWidth: 90,
    marginRight: 10,
  },

  macroLabel: {
    color: "#5F7556",
    fontSize: 11,
    fontWeight: "700",
    marginBottom: 6,
  },

  macroValue: {
    fontSize: 18,
    fontWeight: "800",
  },
});
