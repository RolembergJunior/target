import { fontFamily } from "@/theme/fontFamily";
import { router } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontFamily: fontFamily.bold, fontSize: 34 }}>
        Olá, Boneca!!
      </Text>

      <Button
        title="Ir para Target"
        onPress={() => router.navigate("/target")}
      />
      <Button
        title="Ir para Transaction"
        onPress={() => router.navigate("/transaction/123123123")}
      />
      <Button
        title="Ir para In Progress"
        onPress={() => router.navigate("/in-progress/123123123")}
      />
    </View>
  );
}
