export function getNutriScoreColor(score: string | null) {
  switch (score?.toUpperCase()) {
    case "A":
      return "#2E7D32";

    case "B":
      return "#43A047";

    case "C":
      return "#F9A825";

    case "D":
      return "#F57C00";

    case "E":
      return "#D32F2F";

    default:
      return "#9E9E9E";
  }
}

export function getEcoScoreColor(score: string | null) {
  switch (score?.toUpperCase()) {
    case "A+":
      return "#1B5E20";

    case "A":
      return "#2E7D32";

    case "B":
      return "#43A047";

    case "C":
      return "#F9A825";

    case "D":
      return "#F57C00";

    case "E":
      return "#D32F2F";

    default:
      return "#9E9E9E";
  }
}
