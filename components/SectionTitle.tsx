import { Text } from "react-native";

type Props = {
  title: string;
};

export default function SectionTitle({
  title,
}: Props) {
  return (
    <Text
      style={{
        fontSize: 26,
        fontWeight: "700",
        marginBottom: 18,
        marginTop: 24,
      }}
    >
      {title}
    </Text>
  );
}