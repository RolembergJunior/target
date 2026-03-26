import { View } from "react-native";
import { styles } from "./styles";
import { Option } from "./option";
import { TransactionType as typeTransaction } from "@/utils/TransactionTypes";
import { colors } from "@/theme/color";

interface Props {
  selected: typeTransaction;
  onChange: (type: typeTransaction) => void;
}

export default function TransactionType({ selected, onChange }: Props) {
  return (
    <View style={styles.container}>
      <Option
        title="Guardar"
        icon="arrow-upward"
        isSelected={selected === typeTransaction.INPUT}
        selectedColor={colors.blue[500]}
        onPress={() => onChange(typeTransaction.INPUT)}
      />
      <Option
        title="Resgatar"
        icon="arrow-downward"
        isSelected={selected === typeTransaction.OUTPUT}
        selectedColor={colors.red[400]}
        onPress={() => onChange(typeTransaction.OUTPUT)}
      />
    </View>
  );
}
