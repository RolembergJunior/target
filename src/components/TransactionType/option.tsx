import { ColorValue, Pressable, PressableProps, Text } from "react-native";
import { styles } from "./styles";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "@/theme/color";

interface OptionProps extends PressableProps {
  title: string;
  icon: keyof typeof MaterialIcons.glyphMap;
  isSelected: boolean;
  selectedColor: ColorValue;
}

export function Option({
  title,
  isSelected,
  icon,
  selectedColor,
  ...rest
}: OptionProps) {
  return (
    <Pressable
      style={[styles.option, isSelected && { backgroundColor: selectedColor }]}
      {...rest}
    >
      <MaterialIcons
        name={icon}
        size={24}
        color={isSelected ? colors.white : colors.gray[500]}
      />
      <Text style={[styles.title, isSelected && { color: colors.white }]}>
        {title}
      </Text>
    </Pressable>
  );
}
