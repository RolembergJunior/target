import Button from "@/components/Button";
import CurrencyInput from "@/components/CurrencyInput";
import Input from "@/components/Input";
import PageHeader from "@/components/PageHeader";
import TransactionType from "@/components/TransactionType";
import { useLocalSearchParams } from "expo-router";
import { View } from "react-native";
import { TransactionType as typeTransaction } from "@/utils/TransactionTypes";
import { useState } from "react";

export default function Transaction() {
  const params = useLocalSearchParams<{ id: string }>();
  const [transactionType, setTransactionType] = useState<typeTransaction>(
    typeTransaction.INPUT,
  );

  return (
    <View style={{ flex: 1, padding: 24 }}>
      <PageHeader
        title="Nova transação"
        subtitle="A cada valor guardado você fica mais próximo de sua meta. Se esforçe para guardar e evitar retirar"
      />

      <View style={{ marginTop: 32, gap: 24 }}>
        <TransactionType
          selected={transactionType}
          onChange={setTransactionType}
        />

        <CurrencyInput label="Valor" value={0} onChangeText={() => {}} />

        <Input
          label="Motivo (opcional)"
          placeholder="Ex.: Investir em CDB de 110% no banco XPTO"
          onChangeText={() => {}}
        />

        <Button title="Salvar" onPress={() => {}} />
      </View>
    </View>
  );
}
