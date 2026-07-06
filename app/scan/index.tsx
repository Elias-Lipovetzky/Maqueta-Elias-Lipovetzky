import { useCallback, useEffect, useState } from "react";

import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import {
  BarcodeScanningResult,
  CameraView,
  useCameraPermissions,
} from "expo-camera";

import { router, useFocusEffect } from "expo-router";

import ScannerBottomBar from "../../components/scanner/ScannerBottomBar";
import ScannerOverlay from "../../components/scanner/ScannerOverlay";
import ScannerTopBar from "../../components/scanner/ScannerTopBar";

export default function ScanScreen() {
  const [permission, requestPermission] = useCameraPermissions();

  const [torch, setTorch] = useState(false);
  const [manual, setManual] = useState(false);
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    requestPermission();
  }, []);

  useFocusEffect(
    useCallback(() => {
      setScanned(false);
      setManual(false);
    }, []),
  );

  function handleBarcodeScanned(result: BarcodeScanningResult) {
    if (scanned || manual) {
      return;
    }

    setScanned(true);

    router.replace(`/product/${result.data}`);
  }

  if (!permission) {
    return null;
  }

  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <Text style={styles.permissionText}>
          Camera permission is required.
        </Text>

        <TouchableOpacity
          style={styles.permissionButton}
          onPress={requestPermission}
        >
          <Text style={styles.permissionButtonText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {!manual && (
        <CameraView
          style={StyleSheet.absoluteFill}
          enableTorch={torch}
          barcodeScannerSettings={{
            barcodeTypes: ["ean13", "ean8", "upc_a", "upc_e"],
          }}
          onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
        />
      )}

      <ScannerTopBar
        torch={torch}
        onBack={() => router.back()}
        onToggleTorch={() => setTorch(!torch)}
      />

      <ScannerOverlay
        manual={manual}
        onSelectCamera={() => setManual(false)}
        onSelectManual={() => setManual(true)}
        onScanPress={() => setScanned(false)}
      />

      <ScannerBottomBar />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1B4332",
  },

  permissionContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },

  permissionText: {
    fontSize: 18,
    marginBottom: 20,
  },

  permissionButton: {
    backgroundColor: "#1B4332",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
  },

  permissionButtonText: {
    color: "white",
    fontWeight: "700",
  },
});
