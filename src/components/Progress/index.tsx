import { Text, View } from "react-native";
import { styles } from "./styles";

export interface ProgressProps {
  target: string;
  current: string;
  percentage: number;
}

interface Props {
  data: ProgressProps;
}

export default function Progress({ data }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{data.target}</Text>

      <View style={styles.status}>
        <Text style={styles.value}>
          {data.current}

          <Text style={styles.target}> de {data.target}</Text>
        </Text>

        <Text style={styles.percentage}>{data.percentage.toFixed(0)}%</Text>
      </View>

      <View style={styles.progress}>
        <View
          style={[styles.currentProgress, { width: `${data.percentage}%` }]}
        />
      </View>
    </View>
  );
}
