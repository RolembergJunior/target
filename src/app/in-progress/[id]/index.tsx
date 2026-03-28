import Button from "@/components/Button";
import { List } from "@/components/List";
import Loading from "@/components/Loading";
import PageHeader from "@/components/PageHeader";
import Progress from "@/components/Progress";
import { Transaction, TransactionProps } from "@/components/Transaction";
import { useTargetDatabase } from "@/database/useTargetDatabase";
import { useTransactionsDatabase } from "@/database/useTransactionsDatabase";
import { numberToCurrency } from "@/utils/numberToCurrency";
import { TransactionType } from "@/utils/TransactionTypes";
import dayjs from "dayjs";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { useCallback, useState } from "react";
import { Alert, StatusBar, View } from "react-native";

export default function InProgress() {
  const [details, setDetails] = useState({
    name: "",
    current: "R$ 0,00",
    target: "R$ 0,00",
    percentage: 0,
  });
  const [transactions, setTransactions] = useState<TransactionProps[]>([]);
  const [isFetching, setIsFetching] = useState(true);

  const params = useLocalSearchParams();

  const targetData = useTargetDatabase();

  const transactionsDatabase = useTransactionsDatabase();

  useFocusEffect(
    useCallback(() => {
      fetchAllData();
    }, []),
  );

  async function fetchDetails() {
    try {
      const response = await targetData.show(params.id as string);

      const normalizedDetails = {
        name: response.name,
        current: numberToCurrency(response.current),
        target: numberToCurrency(response.amount),
        percentage: response.percentage,
      };

      setDetails(normalizedDetails);
    } catch (error) {
      Alert.alert("Erro", "Não foi possível carregar os dados da meta");
      console.error(error);
    }
  }

  async function fetchTransactions() {
    try {
      const response = await transactionsDatabase.listByTargetId(
        params.id as string,
      );

      const normalizedTransactions = response.map((transaction) => ({
        id: transaction.id,
        value: numberToCurrency(transaction.amount),
        date: dayjs(transaction.created_at).format("DD/MM/YYYY [às] HH:mm"),
        description: transaction.observation,
        type:
          transaction.amount < 0
            ? TransactionType.OUTPUT
            : TransactionType.INPUT,
      }));

      setTransactions(normalizedTransactions);
    } catch (error) {
      Alert.alert("Erro", "Não foi possível carregar as transações");
      console.error(error);
    }
  }

  async function fetchAllData() {
    await Promise.all([fetchDetails(), fetchTransactions()]);

    setIsFetching(false);
  }

  async function handleRemoveTransaction(id: string) {
    const confirm = async () => {
      setIsFetching(true);
      try {
        await transactionsDatabase.remove(id);

        fetchAllData();

        Alert.alert("Sucesso", "Transação removida com sucesso");
      } catch (error) {
        Alert.alert("Erro", "Não foi possível remover a transação");
        console.error(error);
      } finally {
        setIsFetching(false);
      }
    };

    Alert.alert(
      "Remover transação",
      "Tem certeza que deseja remover esta transação?",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Remover",
          onPress: confirm,
        },
      ],
    );
  }

  if (isFetching) {
    return <Loading />;
  }

  return (
    <View style={{ flex: 1, padding: 24, gap: 32 }}>
      <StatusBar barStyle="dark-content" />
      <PageHeader
        title={details.name}
        rightButton={{
          icon: "edit",
          onPress: () => router.navigate(`/target?id=${params.id}`),
        }}
      />

      <Progress data={details} />

      <List
        title="Transações"
        contentStyle={{ gap: 16 }}
        data={transactions}
        renderItem={({ item }) => (
          <Transaction
            data={item}
            onRemove={() => handleRemoveTransaction(item.id)}
          />
        )}
        emptyMessage="Nenhuma transação. Toque em nova transação para guardar seu dinheiro aqui!"
      />

      <Button
        title="Nova transação"
        onPress={() => router.navigate(`/transaction/${params.id}`)}
      />
    </View>
  );
}
