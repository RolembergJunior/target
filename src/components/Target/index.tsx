import { styles } from "./styles";
import {
  TouchableOpacity,
  View,
  Text,
  TouchableOpacityProps,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

export interface TargetProps {
  id?: number;
  name: string;
  percentage: string;
  current: string;
  target: string;
}

interface Props extends TouchableOpacityProps {
  data: TargetProps;
}

export default function Target({ data, ...rest }: Props) {
  return (
    <TouchableOpacity style={styles.container} {...rest}>
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={1}>
          {data.name}
        </Text>
        <Text style={styles.status}>
          {data.percentage} • {data.current} de {data.target}
        </Text>
      </View>

      <MaterialIcons name="chevron-right" size={24} color="black" />
    </TouchableOpacity>
  );
}
