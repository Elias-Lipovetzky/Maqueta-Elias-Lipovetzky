import {
  Image,
  Text,
  TouchableOpacity
} from "react-native";

type Props = {
  name: string;
  image: string;
};

export default function BrandCard({
  name,
  image,
}: Props) {
  return (
    <TouchableOpacity
      style={{
        flex: 1,

        backgroundColor: "white",

        borderRadius: 24,

        padding: 20,

        margin: 8,

        alignItems: "center",

        justifyContent: "center",

        minHeight: 150,

        shadowColor: "#000",

        shadowOffset: {
          width: 0,
          height: 2,
        },

        shadowOpacity: 0.05,

        shadowRadius: 6,

        elevation: 2,
      }}
    >
      <Image
        source={{ uri: image }}
        style={{
          width: 58,
          height: 58,

          borderRadius: 29,

          marginBottom: 16,
        }}
        resizeMode="cover"
      />

      <Text
        style={{
          fontSize: 15,
          fontWeight: "500",
        }}
      >
        {name}
      </Text>
    </TouchableOpacity>
  );
}