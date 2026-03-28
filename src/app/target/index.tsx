import { Alert, StatusBar, View } from "react-native";
import { router, useLocalSearchParams, useRouter } from "expo-router";
import PageHeader from "@/components/PageHeader";
import Input from "@/components/Input";
import Button from "@/components/Button";
import CurrencyInput from "@/components/CurrencyInput";
import { useEffect, useState } from "react";
import { useTargetDatabase } from "@/database/useTargetDatabase";

export default function Target() {
  const [target, setTarget] = useState({ name: "", amount: 0 });
  const [isProcessing, setIsProcessing] = useState(false);

  const params = useLocalSearchParams<{ id?: string }>();

  const targetDatabase = useTargetDatabase();

  useEffect(() => {
    if (!params?.id) return;

    fetchDetails();
  }, [params?.id]);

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

  async function fetchDetails() {
    try {
      setIsProcessing(true);
      const response = await targetDatabase.show(params.id);

      setTarget({
        name: response.name,
        amount: response.amount,
      });
    } catch (error) {
      Alert.alert("Erro", "Erro ao buscar detalhes da meta");
      console.error(error, "Erro ao buscar detalhes da meta");
    } finally {
      setIsProcessing(false);
    }
  }

  async function update() {
    setIsProcessing(true);

    try {
      await targetDatabase.update({
        id: params.id,
        name: target.name,
        amount: target.amount,
      });

      Alert.alert("Meta Atualizada", "Meta atualizada com sucesso!", [
        {
          text: "OK",
          onPress: () => {
            router.back();
          },
        },
      ]);
    } catch (error) {
      Alert.alert("Atenção", "Preencha todos os campos");
    } finally {
      setIsProcessing(false);
    }
  }

  function handleDelete() {
    if (!params?.id) return;

    const confirm = async () => {
      try {
        await targetDatabase.remove(params.id);

        Alert.alert("Meta Excluída", "Meta excluída com sucesso!", [
          {
            text: "OK",
            onPress: () => {
              router.replace("/");
            },
          },
        ]);
      } catch (error) {
        Alert.alert("Erro", "Erro ao excluir meta");
        console.error(error, "Erro ao excluir meta");
      }
    };

    Alert.alert("Excluir Meta", "Tem certeza que deseja excluir esta meta?", [
      {
        text: "Cancelar",
        onPress: () => null,
        style: "cancel",
      },
      {
        text: "Excluir",
        onPress: confirm,
      },
    ]);
  }

  return (
    <View style={{ flex: 1, padding: 24 }}>
      <StatusBar barStyle="dark-content" />
      <PageHeader
        title="Meta"
        subtitle="Economize para alcançar sua meta financeira"
        rightButton={{
          icon: "delete",
          onPress: handleDelete,
        }}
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
