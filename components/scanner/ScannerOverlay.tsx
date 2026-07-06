import { StyleSheet, View } from "react-native";

import ScannerFrame from "./ScannerFrame";
import ScannerInfoCard from "./ScannerInfoCard";
import ScannerSelector from "./ScannerSelector";

type Props = {
  manual: boolean;
  onSelectCamera: () => void;
  onSelectManual: () => void;
  onScanPress: () => void;
};

export default function ScannerOverlay({
  manual,
  onSelectCamera,
  onSelectManual,
  onScanPress,
}: Props) {
  return (
    <View style={styles.container}>
      <ScannerSelector
        manual={manual}
        onSelectCamera={onSelectCamera}
        onSelectManual={onSelectManual}
      />

      <ScannerFrame onScanPress={onScanPress} />

      <ScannerInfoCard />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },
});
