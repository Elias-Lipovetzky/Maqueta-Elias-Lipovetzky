export function getNutriScoreColor(score: string) {
  switch (score.toUpperCase()) {
    case "A":
      return "#16A34A";

    case "B":
      return "#22C55E";

    case "C":
      return "#EAB308";

    case "D":
      return "#F97316";

    case "E":
      return "#DC2626";

    default:
      return "#9CA3AF";
  }
}

export function getEcoScoreColor(score: string) {
  switch (score.toUpperCase()) {
    case "A+":
      return "#58d614";

    case "A":
      return "#4ADE80";

    case "B":
      return "#86EFAC";

    case "C":
      return "#FACC15";

    case "D":
      return "#FB923C";

    case "E":
      return "#EF4444";

    default:
      return "#9CA3AF";
  }
}