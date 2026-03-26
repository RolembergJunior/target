import { Alert, View } from "react-native";
import { router, useLocalSearchParams, useRouter } from "expo-router";
import PageHeader from "@/components/PageHeader";
import Input from "@/components/Input";
import Button from "@/components/Button";
import CurrencyInput from "@/components/CurrencyInput";
import { useState } from "react";
import { useTargetDatabase } from "@/database/useTargetDatabase";

export default function Target() {
  const [target, setTarget] = useState({ name: "", amount: 0 });
  const [isProcessing, setIsProcessing] = useState(false);

  const params = useLocalSearchParams<{ id?: string }>();

  const targetDatabase = useTargetDatabase();

  function handleSave() {
    if (!target.name.trim() || target.amount <= 0) {
      return Alert.alert(
        "Atenção",
        "Preencha o nome e o valor precisa ser maior que 0",
      );
    }

    setIsProcessing(true);

    if (params?.id) {
      update();
    } else {
      create();
    }
  }

  async function create() {
    try {
      await targetDatabase.create({
        name: target.name,
        amount: target.amount,
      });

      Alert.alert("Nova Meta", "Meta criada com sucesso!", [
        {
          text: "OK",
          onPress: () => {
            router.back();
          },
        },
      ]);
    } catch (error) {
      Alert.alert("Erro", "Erro ao criar meta");
    } finally {
      setIsProcessing(false);
    }
  }

  async function update() {
    try {
      Alert.alert("Meta Atualizada", "Meta atualizada com sucesso!");
    } catch (error) {
      Alert.alert("Atenção", "Preencha todos os campos");
    } finally {
      setIsProcessing(false);
    }
  }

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
          value={target.name}
          onChangeText={(text) => setTarget({ ...target, name: text })}
        />

        <CurrencyInput
          label="Valor da meta"
          placeholder="0,00"
          value={target.amount}
          onChangeValue={(value) => setTarget({ ...target, amount: value })}
        />
        <Button
          title="Salvar"
          onPress={handleSave}
          isProcessing={isProcessing}
        />
      </View>
    </View>
  );
}
