import { View, Text, TouchableOpacity } from "react-native";
import { styles } from "./styles";
import { colors } from "@/theme/color";
import { MaterialIcons } from "@expo/vector-icons";
import { TransactionType } from "@/utils/TransactionTypes";

export interface TransactionProps {
  id: string;
  value: string;
  date: string;
  description: string;
  type: TransactionType;
}

interface Props {
  data: TransactionProps;
  onRemove: () => void;
}

export function Transaction({ data, onRemove }: Props) {
  const isInput = data.type === TransactionType.INPUT;

  return (
    <View style={styles.container}>
      <MaterialIcons
        name={isInput ? "arrow-upward" : "arrow-downward"}
        size={24}
        color={isInput ? colors.green[500] : colors.red[400]}
      />
      <View style={styles.info}>
        <Text style={styles.value}>{data.value}</Text>
        <Text style={styles.description} numberOfLines={1}>
          {data.date} {data.description && `• ${data.description}`}
        </Text>
      </View>

      <TouchableOpacity activeOpacity={0.8} onPress={onRemove}>
        <MaterialIcons name="close" size={18} color={colors.gray[500]} />
      </TouchableOpacity>
    </View>
  );
}
