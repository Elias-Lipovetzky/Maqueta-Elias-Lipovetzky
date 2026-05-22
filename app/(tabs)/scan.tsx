import { StyleSheet } from "react-native";

import { CameraView } from "expo-camera";

import {
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import {
  Ionicons,
  MaterialCommunityIcons,
} from "@expo/vector-icons";

export default function ScanScreen() {
  return (
    <View
      style={{
        flex: 1,

        backgroundColor: "#1B4332",
      }}
    >
      {/* CAMERA PLACEHOLDER */}
    <CameraView
        style={StyleSheet.absoluteFill}
    />

      {/* TOP BAR */}
      <View
        style={{
          flexDirection: "row",

          justifyContent: "space-between",

          alignItems: "center",

          paddingHorizontal: 24,

          paddingTop: 70,
        }}
      >
        <TouchableOpacity>
          <Ionicons
            name="close"
            size={30}
            color="white"
          />
        </TouchableOpacity>

        <TouchableOpacity>
          <Ionicons
            name="flashlight"
            size={28}
            color="white"
          />
        </TouchableOpacity>
      </View>

      {/* SELECTOR */}
      <View
        style={{
          flexDirection: "row",

          alignItems: "center",

          backgroundColor:
              "rgba(255,255,255,0.12)",

          justifyContent: "center",

          width: 200,
          
          paddingHorizontal: 20,

          paddingVertical: 10,

          borderRadius: 999,

          marginTop: 24,

          marginLeft:75,
        }}
      >
        <View
          style={{
            backgroundColor: "white",

            paddingHorizontal: 20,

            paddingVertical: 10,

            borderRadius: 999,
          }}
        >
          <Text
            style={{
              fontWeight: "700",
            }}
          >
            Cámara
          </Text>
        </View>

        <View
          style={{
            paddingHorizontal: 20,

            paddingVertical: 10,
          }}
        >
          <Text
            style={{
              color: "white",

              fontWeight: "600",
            }}
          >
            Manual
          </Text>
        </View>
      </View>

      {/* SCANNER AREA */}
      <View
        style={{
          alignItems: "center",

          marginTop: 50,
        }}
      >
        {/* OUTER RECTANGLE */}
        <View
          style={{
            width: 300,

            height: 150,

            borderRadius: 28,

            borderWidth: 1.5,

            borderColor: "rgba(30, 211, 20, 0.15)",

            justifyContent: "center",

            alignItems: "center",
          }}
        >
          {/* INNER CORNER FRAME */}
          <View
            style={{
              width: 275,

              height: 130,

              position: "relative",
            }}
          >
            {/* TOP LEFT */}
            <View
              style={{
                position: "absolute",

                top: 0,

                left: 0,

                width: 40,

                height: 40,

                borderTopWidth: 6,

                borderLeftWidth: 6,

                borderColor: "#36724f",

                borderTopLeftRadius: 12,
              }}
            />

            {/* TOP RIGHT */}
            <View
              style={{
                position: "absolute",

                top: 0,

                right: 0,

                width: 40,

                height: 40,

                borderTopWidth: 6,

                borderRightWidth: 6,

                borderColor: "#36724f",

                borderTopRightRadius: 12,
              }}
            />

            {/* BOTTOM LEFT */}
            <View
              style={{
                position: "absolute",

                bottom: 0,

                left: 0,

                width: 40,

                height: 40,

                borderBottomWidth: 6,

                borderLeftWidth: 6,

                borderColor: "#36724f",

                borderBottomLeftRadius: 12,
              }}
            />

            {/* BOTTOM RIGHT */}
            <View
              style={{
                position: "absolute",

                bottom: 0,

                right: 0,

                width: 40,

                height: 40,

                borderBottomWidth: 6,

                borderRightWidth: 6,

                borderColor: "#36724f",

                borderBottomRightRadius: 12,
              }}
            />
          </View>
        </View>

        <Text
          style={{
            color: "white",

            marginTop: 20,

            fontSize: 16,

            fontWeight: "500",
          }}
        >
          Alinea código de barras en el recuadro
        </Text>

        {/* DOTS */}
        <View
          style={{
            flexDirection: "row",

            marginTop: 18,

            gap: 8,
          }}
        >
          <View
            style={{
              width: 8,
              height: 8,
              borderRadius: 999,
              backgroundColor: "#7CFFB2",
            }}
          />

          <View
            style={{
              width: 8,
              height: 8,
              borderRadius: 999,
              backgroundColor:
                "rgba(255,255,255,0.3)",
            }}
          />

          <View
            style={{
              width: 8,
              height: 8,
              borderRadius: 999,
              backgroundColor:
                "rgba(255,255,255,0.3)",
            }}
          />
        </View>

        {/* INFO CARD */}
        <View
          style={{
            marginTop: 28,

            flexDirection: "row",

            alignItems: "center",

            backgroundColor:
              "rgba(255,255,255,0.12)",

            padding: 16,

            borderRadius: 20,

            width: 320,
          }}
        >
          <View
            style={{
                  width: 50,

                  height: 50,

                  borderRadius: 10,

                  backgroundColor: "#36724f5b",

                  justifyContent: "center",

                  alignItems: "center",

                  marginRight: 12,
                }}
          >
            <View
              style={{
                width: 32,

                height: 32,

                borderRadius: 999,

                backgroundColor: "#36724f",

                justifyContent: "center",

                alignItems: "center",
              }}
            >
              <Ionicons
                name="alert"
                size={18}
                color="#1B4332"
              />
            </View>
          </View>

          <Text
            style={{
              color: "white",

              flex: 1,

              lineHeight: 22,
            }}
          >
            Evita reflejos en el empaque
            para una detección más rápida
          </Text>
        </View>

        {/* SCAN BUTTON */}
        <TouchableOpacity
          style={{
            marginTop: 10,

            width: 96,

            height: 96,

            borderRadius: 999,

            backgroundColor:
              "rgba(255,255,255,0.12)",

            borderWidth: 2,

            borderColor:
              "rgba(255,255,255,0.2)",

            justifyContent: "center",

            alignItems: "center",
          }}
        >
          <MaterialCommunityIcons
            name="barcode-scan"
            size={42}
            color="white"
          />
        </TouchableOpacity>

        <Text
          style={{
            color: "white",

            marginTop: 5,

            fontSize: 16,

            fontWeight: "600",
          }}
        >
          Disparar escaneo
        </Text>
      </View>

      {/* BOTTOM CHIP */}
      <View
        style={{
          position: "absolute",

          bottom: 30,

          alignSelf: "center",

          backgroundColor:
            "rgba(255,255,255,0.12)",

          flexDirection: "row",

          alignItems: "center",

          paddingHorizontal: 18,

          paddingVertical: 12,

          borderRadius: 999,
        }}
      >
        <Ionicons
          name="time-outline"
          size={18}
          color="white"
        />

        <Text
          style={{
            color: "white",

            marginLeft: 8,

            fontWeight: "600",
          }}
        >
          Recientes
        </Text>
      </View>
    </View>
  );
}