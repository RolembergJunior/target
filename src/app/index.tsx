import Button from "@/components/Button";
import HomeHeader from "@/components/HomeHeader";
import { List } from "@/components/List";
import Loading from "@/components/Loading";
import Target, { TargetProps } from "@/components/Target";
import { useTargetDatabase } from "@/database/useTargetDatabase";
import { useTransactionsDatabase } from "@/database/useTransactionsDatabase";
import { numberToCurrency } from "@/utils/numberToCurrency";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { Alert, StatusBar, View } from "react-native";

export default function Index() {
  const [summary, setSummary] = useState({
    total: "R$ 0,00",
    input: {
      label: "Entradas",
      value: "R$ 0,00",
    },
    output: {
      label: "Saídas",
      value: "R$ 0,00",
    },
  });
  const [targets, setTargets] = useState<TargetProps[]>([]);
  const [isFetching, setIsFetching] = useState(true);

  const router = useRouter();

  const targetDataBase = useTargetDatabase();
  const transactionsDataBase = useTransactionsDatabase();

  useFocusEffect(
    useCallback(() => {
      fetchAllData();
    }, []),
  );

  async function fetchLists() {
    try {
      const response = await targetDataBase.listBySavedValue();

      const normalizedTargets = response.map((target) => ({
        id: Number(target.id),
        name: target.name,
        current: numberToCurrency(target.current),
        target: numberToCurrency(target.amount),
        percentage: target.percentage.toFixed(0) + "%",
      }));

      setTargets(normalizedTargets);
    } catch (error) {
      Alert.alert("Erro", "Erro ao buscar listas");
      console.error(error);
    }
  }

  async function fetchSummary() {
    try {
      const response = await transactionsDataBase.summary();

      setSummary({
        total: numberToCurrency(response.total),
        input: {
          label: "Entradas",
          value: numberToCurrency(response.input),
        },
        output: {
          label: "Saídas",
          value: numberToCurrency(response.output),
        },
      });
    } catch (error) {
      Alert.alert("Erro", "Erro ao buscar resumo");
      console.error(error);
    }
  }

  async function fetchAllData() {
    await Promise.all([fetchLists(), fetchSummary()]);

    setIsFetching(false);
  }

  if (isFetching) {
    return <Loading />;
  }

  return (
    <View style={{ flex: 1 }}>
      <StatusBar barStyle="light-content" />
      <HomeHeader data={summary} />

      <List
        title="Metas"
        data={targets}
        emptyMessage="Nenhuma meta encontrada"
        contentStyle={{ paddingHorizontal: 24 }}
        renderItem={({ item }) => (
          <Target
            key={item.id}
            data={item}
            onPress={() => router.navigate(`/in-progress/${item.id}`)}
          />
        )}
      />

      <View style={{ padding: 24, paddingBottom: 32 }}>
        <Button title="Nova meta" onPress={() => router.navigate("/target")} />
      </View>
    </View>
  );
}
