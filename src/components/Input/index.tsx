import { Text, TextInput, TextInputProps, View } from "react-native";
import { styles } from "./styles";
import { colors } from "@/theme/color";

interface Props extends TextInputProps {
  label: string;
}

export default function Input({ label, ...rest }: Props) {
  return (
    <View style={styles.container}>
      <Text>{label}</Text>

      <TextInput
        style={styles.input}
        placeholderTextColor={colors.gray[400]}
        {...rest}
      />
    </View>
  );
}
