import { Text, View } from "react-native";
import { styles } from "./styles";
import { colors } from "@/theme/color";
import Input, { CurrencyInputProps } from "react-native-currency-input";

interface Props extends CurrencyInputProps {
  label: string;
}

export default function CurrencyInput({ label, ...rest }: Props) {
  return (
    <View style={styles.container}>
      <Text>{label}</Text>

      <Input
        style={styles.input}
        placeholderTextColor={colors.gray[400]}
        prefix="R$ "
        delimiter="."
        separator=","
        precision={2}
        minValue={0}
        {...rest}
      />
    </View>
  );
}
