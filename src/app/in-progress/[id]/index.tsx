import Button from "@/components/Button";
import { List } from "@/components/List";
import PageHeader from "@/components/PageHeader";
import Progress from "@/components/Progress";
import { Transaction } from "@/components/Transaction";
import { TransactionType } from "@/utils/TransactionTypes";
import { router, useLocalSearchParams } from "expo-router";
import { View } from "react-native";

const defaultProgressData = {
  target: "R$ 1.790,00",
  current: "R$ 580,00",
  percentage: 25,
};

const transactions = [
  {
    id: "1",
    value: "R$ 20,00",
    date: "12/04/2025",
    description: "CDB de 110% no banco XPTO",
    type: TransactionType.OUTPUT,
  },
  {
    id: "2",
    value: "R$ 300,00",
    date: "2025-10-16",
    description: "Compra de fone",
    type: TransactionType.INPUT,
  },
  {
    id: "3",
    value: "R$ 400,00",
    date: "2025-10-17",
    description: "Compra de Iphone 17",
    type: TransactionType.INPUT,
  },
];

export default function InProgress() {
  const params = useLocalSearchParams();

  return (
    <View style={{ flex: 1, padding: 24, gap: 32 }}>
      <PageHeader
        title="Playstation 5"
        rightButton={{
          icon: "edit",
          onPress: () => router.navigate(`/edit/${params.id}`),
        }}
      />

      <Progress data={defaultProgressData} />

      <List
        title="Transações"
        contentStyle={{ gap: 16 }}
        data={transactions}
        renderItem={({ item }) => (
          <Transaction data={item} onRemove={() => {}} />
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
