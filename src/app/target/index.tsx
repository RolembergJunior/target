import { Button, Text, View } from "react-native";
import { useRouter } from "expo-router";

export default function Target() {
  const router = useRouter();
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Target</Text>

      <Button title="Voltar" onPress={() => router.back()} />
    </View>
  );
}
