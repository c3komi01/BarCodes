import { useEffect } from 'react';
import { Text, View, Vibration } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import styles from '../styles/styles';

type Props = {
  onScanned: (data: string) => void;
};

export default function CameraScreen({ onScanned }: Props) {
  const [permission, requestPermission] = useCameraPermissions();

  useEffect(() => {
    requestPermission();
  }, []);

  if (!permission) return <View />;

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>Need camera permission</Text>
      </View>
    );
  }

  const handleBarcode = ({ data }: { data: string }) => {
    Vibration.vibrate(100);
    onScanned(data);
  };

  return (
    <View style={styles.cameraWrapper}>
      <CameraView
        style={styles.camera}
        onBarcodeScanned={handleBarcode}
        barcodeScannerSettings={{
          barcodeTypes: ['ean13', 'ean8', 'qr'],
        }}
      />
      {/* Рамка прицеливания */}
      <View style={styles.frame} />
    </View>
  );
}
