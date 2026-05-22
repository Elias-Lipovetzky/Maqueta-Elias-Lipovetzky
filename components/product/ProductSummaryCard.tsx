import {
  ScrollView,
  Text,
  View,
} from "react-native";

import {
  getNutriScoreColor
} from "../../utils/scores";

type Props = {
  name: string;

  brand: string;

  quickFacts: {
    energy: string;
    fat: string;
    protein: string;
    fiber: string;
  };

  nutriScore: string;

  ecoScore: string;
};

export default function ProductSummaryCard({
  name,
  brand,
  quickFacts,
  nutriScore,
  ecoScore,
}: Props) {
  return (
    <View
      style={{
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
      }}
    >
      {/* BRAND */}
      <Text
        style={{
          color: "#16A34A",

          fontSize: 14,

          fontWeight: "700",

          marginBottom: 10,
        }}
      >
        {brand.toUpperCase()}
      </Text>

      {/* PRODUCT NAME */}
      <Text
        style={{
          fontSize: 34,

          fontWeight: "800",

          lineHeight: 38,
        }}
      >
        {name}
      </Text>


      {/* SCORE CARDS */}
      <View
        style={{
          flexDirection: "row",

          height: 150,

          width: 200,

          marginTop: 24,

          gap: 12,
        }}
      >
        {/* NUTRI SCORE */}
        <View
          style={{
            flex: 1,

            backgroundColor: "#F3F4F6",

            borderRadius: 14,

            padding: 14,

            flexDirection: "column",

            alignItems: "flex-start",

            justifyContent: "space-between",
          }}
        >
          <View>
            <Text
              style={{
                color: "#6B7280",

                fontSize: 17,

                fontWeight: "700",

                marginBottom: 6,
              }}
            >
              NUTRI-SCORE
            </Text>

          </View>

          <View
            style={{
              width: 54,

              height: 54,

              borderRadius: 10,

              backgroundColor:
                getNutriScoreColor(
                  nutriScore
                ),

              justifyContent: "center",

              alignItems: "center",
            }}
          >
            <Text
              style={{
                color: "white",

                fontSize: 28,

                fontWeight: "900",
              }}
            >
              {nutriScore}
            </Text>
          </View>
        </View>

        {/* ECO SCORE */}
        <View
          style={{
            flex: 1,

            backgroundColor: "#F3F4F6",

            borderRadius: 14,

            padding: 17,

            flexDirection: "column",

            alignItems: "flex-start",

            justifyContent: "space-between",
          }}
        >
          <View>
            <Text
              style={{
                color: "#6B7280",

                fontSize: 17,

                fontWeight: "700",

                marginBottom: 6,
              }}
            >
              ECO-SCORE
            </Text>

          </View>

          <View
            style={{
              width: 54,

              height: 54,

              borderRadius: 10,

              backgroundColor:
                getNutriScoreColor(
                  ecoScore
                ),

              justifyContent: "center",

              alignItems: "center",
            }}
          >
            <Text
              style={{
                color: "white",

                fontSize: 28,

                fontWeight: "900",
              }}
            >
              {ecoScore}
            </Text>
          </View>
        </View>
      </View>

      {/* MACRO CHIPS */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          marginTop: 24,
          paddingRight: 20,
        }}
      >
        {Object.entries(quickFacts).map(
          ([key, value]) => (
            <View
              key={key}
              style={{
                backgroundColor: "#E8F5E9",

                paddingHorizontal: 16,

                paddingVertical: 12,

                borderRadius: 10,

                minWidth: 90,

                marginRight: 10,
              }}
            >
              <Text
                style={{
                  color: "#5F7556",

                  fontSize: 11,

                  fontWeight: "700",

                  marginBottom: 6,
                }}
              >
                {key.toUpperCase()}
              </Text>

              <Text
                style={{
                  fontSize: 18,

                  fontWeight: "800",
                }}
              >
                {value}
              </Text>
            </View>
          )
        )}
      </ScrollView>
    </View>
  );
}