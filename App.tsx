import { useState } from 'react';
import { View } from 'react-native';
import CameraScreen from './src/screens/CameraScreen';
import ResultScreen from './src/screens/ResultScreen';
import styles from './src/styles/styles';

export default function App() {
  const [scanned, setScanned] = useState(false);
  const [barcode, setBarcode] = useState('');

  return (
    <View style={styles.container}>
      {!scanned ? (
        <CameraScreen
          onScanned={(data: string) => {
            setBarcode(data);
            setScanned(true);
          }}
        />
      ) : (
        <ResultScreen
          barcode={barcode}
          onScanAgain={() => {
            setScanned(false);
            setBarcode('');
          }}
        />
      )}
    </View>
  );
}
