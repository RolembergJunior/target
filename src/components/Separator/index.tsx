import { ColorValue, View } from "react-native";
import { styles } from "./styles";

interface SeparatorProps {
  color?: ColorValue;
}

export default function Separator({ color }: SeparatorProps) {
  return <View style={[styles.container, { backgroundColor: color }]} />;
}
