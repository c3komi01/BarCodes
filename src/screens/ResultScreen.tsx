import { View, Text, Button } from 'react-native';
import styles from '../styles/styles';

type Props = {
  barcode: string;
  onScanAgain: () => void;
};

export default function ResultScreen({ barcode, onScanAgain }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Scanned code:</Text>
      <Text style={styles.code}>{barcode}</Text>

      <Button title="Scan again" onPress={onScanAgain} />
    </View>
  );
}
