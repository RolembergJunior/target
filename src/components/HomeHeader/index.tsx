import { Text, View } from "react-native";
import { styles } from "./styles";
import { LinearGradient } from "expo-linear-gradient";
import { colors } from "@/theme/color";
import Separator from "../Separator";
import Summary, { SummaryProps } from "../Summary";

export interface HomeHeaderProps {
  total: string;
  input: SummaryProps;
  output: SummaryProps;
}

interface Props {
  data: HomeHeaderProps;
}

export default function HomeHeader({ data }: Props) {
  return (
    <LinearGradient
      colors={[colors.blue[500], colors.blue[800]]}
      style={styles.container}
    >
      <View style={styles.container}>
        <Text style={styles.label}>Total que você possui</Text>
        <Text style={styles.total}>{data.total}</Text>
      </View>

      <Separator color={colors.blue[400]} />

      <View style={styles.summary}>
        <Summary
          data={data.input}
          icon={{
            name: "arrow-upward",
            size: 24,
            color: colors.green[500],
          }}
        />
        <Summary
          isRight
          data={data.output}
          icon={{
            name: "arrow-downward",
            size: 24,
            color: colors.red[400],
          }}
        />
      </View>
    </LinearGradient>
  );
}
