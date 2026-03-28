import Button from "@/components/Button";
import CurrencyInput from "@/components/CurrencyInput";
import Input from "@/components/Input";
import PageHeader from "@/components/PageHeader";
import TransactionType from "@/components/TransactionType";
import { router, useLocalSearchParams } from "expo-router";
import { Alert, View } from "react-native";
import { TransactionType as typeTransaction } from "@/utils/TransactionTypes";
import { useState } from "react";
import { useTransactionsDatabase } from "@/database/useTransactionsDatabase";

export default function Transaction() {
  const [transaction, setTransaction] = useState({
    amount: 0,
    type: typeTransaction.INPUT,
    observation: "",
  });
  const [isCreating, setIsCreating] = useState(false);

  const params = useLocalSearchParams<{ id: string }>();

  const transactionDatabase = useTransactionsDatabase();

  async function handleCreate() {
    if (transaction.amount <= 0) {
      Alert.alert("Atenção!", "Informe o valor da transação");

      return;
    }

    setIsCreating(true);

    try {
      await transactionDatabase.create({
        target_id: params.id,
        amount:
          transaction.type === typeTransaction.OUTPUT
            ? transaction.amount * -1
            : transaction.amount,
        observation: transaction.observation,
      });

      Alert.alert("Sucesso", "Transação criada com sucesso!", [
        {
          text: "OK",
          onPress: () => router.back(),
        },
      ]);
    } catch (error) {
      Alert.alert("Erro", "Não foi possível criar a transação");
      console.error(error, "Erro ao criar transação");
    } finally {
      setIsCreating(false);
    }
  }

  return (
    <View style={{ flex: 1, padding: 24 }}>
      <PageHeader
        title="Nova transação"
        subtitle="A cada valor guardado você fica mais próximo de sua meta. Se esforçe para guardar e evitar retirar"
      />

      <View style={{ marginTop: 32, gap: 24 }}>
        <TransactionType
          selected={transaction.type}
          onChange={(type) => setTransaction({ ...transaction, type })}
        />

        <CurrencyInput
          label="Valor"
          value={transaction.amount}
          onChangeValue={(value) =>
            setTransaction({ ...transaction, amount: value })
          }
        />

        <Input
          label="Motivo (opcional)"
          placeholder="Ex.: Investir em CDB de 110% no banco XPTO"
          onChangeText={(value) =>
            setTransaction({ ...transaction, observation: value })
          }
        />

        <Button
          title="Salvar"
          onPress={handleCreate}
          isProcessing={isCreating}
        />
      </View>
    </View>
  );
}
