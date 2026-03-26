import { View } from "react-native";
import { useRouter } from "expo-router";
import PageHeader from "@/components/PageHeader";
import Input from "@/components/Input";
import Button from "@/components/Button";
import CurrencyInput from "@/components/CurrencyInput";

export default function Target() {
  const router = useRouter();
  return (
    <View style={{ flex: 1, padding: 24 }}>
      <PageHeader
        title="Meta"
        subtitle="Economize para alcançar sua meta financeira"
      />

      <View style={{ marginTop: 32, gap: 24 }}>
        <Input
          label="Nome da meta"
          placeholder="Viagem para a praia, Apple Watch, Playstation 5"
        />

        <CurrencyInput
          label="Valor da meta"
          placeholder="0,00"
          value={200.74}
          onChangeValue={(value) => console.log(value)}
        />
        <Button title="Salvar" onPress={() => router.back()} />
      </View>
    </View>
  );
}
