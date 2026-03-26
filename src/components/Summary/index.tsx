import { Text, View } from "react-native";
import { styles } from "./styles";
import { MaterialIcons } from "@expo/vector-icons";

export interface SummaryProps {
  label: string;
  value: string;
}

interface Props {
  data: SummaryProps;
  icon: {
    name: keyof typeof MaterialIcons.glyphMap;
    size: number;
    color: string;
  };
  isRight?: boolean;
}

export default function Summary({ data, icon, isRight = false }: Props) {
  return (
    <View style={styles.container}>
      <View style={[styles.header, isRight && { justifyContent: "flex-end" }]}>
        <MaterialIcons name={icon.name} size={icon.size} color={icon.color} />
        <Text style={styles.label}>{data.label}</Text>
      </View>

      <Text style={styles.value}>{data.value}</Text>
    </View>
  );
}
