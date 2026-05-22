import {
    Text,
    TouchableOpacity,
} from "react-native";

type Props = {
  name: string;
};

export default function TasteChip({
  name,
}: Props) {
  return (
    <TouchableOpacity
      style={{
        backgroundColor: "#DCECCF",

        paddingHorizontal: 18,

        paddingVertical: 10,

        borderRadius: 999,

        marginRight: 10,

        marginBottom: 12,
      }}
    >
      <Text
        style={{
          color: "#5F7556",

          fontSize: 13,

          fontWeight: "500",
        }}
      >
        {name}
      </Text>
    </TouchableOpacity>
  );
}