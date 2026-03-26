import Button from "@/components/Button";
import HomeHeader from "@/components/HomeHeader";
import { List } from "@/components/List";
import Target from "@/components/Target";
import { useRouter } from "expo-router";
import { StatusBar, View } from "react-native";

const summary = {
  total: "R$ 2.680,00",
  input: {
    label: "Entradas",
    value: "R$ 6,184.90",
  },
  output: {
    label: "Saídas",
    value: "R$ 2,184.90",
  },
};

const targets = [
  {
    id: 1,
    name: "Comprar Cadeira ergonômica",
    percentage: "50%",
    current: 1000,
    target: "2000",
  },
  {
    id: 2,
    name: "Comprar Monitor 24 polegadas",
    percentage: "30%",
    current: 600,
    target: "2000",
  },
  {
    id: 3,
    name: "Comprar Teclado Mecânico",
    percentage: "10%",
    current: 200,
    target: "2000",
  },
];

export default function Index() {
  const router = useRouter();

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
