import Button from "@/src/components/Button";
import IgniteLogo from "@/src/components/IgniteLogo";
import Spacer from "@/src/components/Spacer";
import {
  TransactionCardList,
  TransactionCardListProps,
} from "@/src/components/TransactionCardList";
import {
  TransactionCarousselCard,
  TransactionProps,
} from "@/src/components/TransactionCarousselCard";
import { TransactionsFilter } from "@/src/components/TransactionsFilter";
import { LeaveIcon } from "@/src/svgs/LeaveIcon";
import { colors } from "@/src/theme/colors";
import { typography } from "@/src/theme/typography";
import { router } from "expo-router";
import React from "react";
import { Alert, FlatList, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

/**
 * A explicação do erro:
 *
 * Esse erro ocorre porque o FlatList espera que cada item tenha um valor `key` único.
 * No seu código você usou `keyExtractor={(index) => index.toString()}`, mas o parâmetro
 * passado é na verdade o "item", não o índice. Então, fazer `index.toString()` está resultando
 * em `[object Object]`, que não é único, causando o erro.
 *
 * O correto é usar a assinatura: keyExtractor={(item, index) => algumaStringUnica}
 * Por exemplo, pode usar index, ou algum campo único do item (como título, id, etc)
 */

export default function Home() {
  const list: TransactionCardListProps[] = [
    {
      title: "Salário",
      price: "5.000,00",
      tagTitle: "Entrada",
      date: "10/04/2024",
    },
    {
      title: "Aluguel",
      price: "1.200,00",
      tagTitle: "Saída",
      date: "05/04/2024",
    },
    {
      title: "Supermercado",
      price: "450,00",
      tagTitle: "Saída",
      date: "08/04/2024",
    },
    {
      title: "Freelance",
      price: "2.000,00",
      tagTitle: "Entrada",
      date: "12/04/2024",
    },
  ];

  const caroussel: TransactionProps[] = [
    {
      transactionType: "Saídas",
      transactionValue: "R$ 1.259,00",
      transactionDate: "Última saída em 10 de abril",
    },
    {
      transactionType: "Total",
      transactionValue: "R$ 16.141,00",
      transactionDate: "De 15/03/22 até 13/04/22",
    },
  ];

  const numberOfListItems = list.length;

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: colors.background.primary,
        paddingHorizontal: 24,
        paddingTop: 20,
      }}
    >
      <View>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <View style={{ gap: 15 }}>
            <IgniteLogo size={30} fontSize={20} />
            <TouchableOpacity
              onPress={() => router.navigate("/auth/login")}
              style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
            >
              <LeaveIcon size={20} color={colors.text.span} />
              <Text
                style={{
                  color: colors.text.span,
                  fontSize: typography.textSm,
                }}
              >
                Sair da conta
              </Text>
            </TouchableOpacity>
          </View>

          <Button
            placeholder="Nova transação"
            onPress={() => {
              Alert.alert("Nova transação feita com sucesso");
            }}
          />
        </View>
        <Spacer space={typography.text2Xl} />

        <FlatList
          data={caroussel}
          keyExtractor={(_, index) => `caroussel-${index}`}
          renderItem={({ item }) => (
            <TransactionCarousselCard
              transactionType={item.transactionType}
              transactionValue={item.transactionValue}
              transactionDate={item.transactionDate}
            />
          )}
          horizontal
        />

        <TransactionsFilter numberOfItens={numberOfListItems.toString()} />

        <FlatList
          data={list}
          keyExtractor={(_, index) => `list-${index}`}
          renderItem={({ item }) => (
            <TransactionCardList
              date={item.date}
              price={item.price}
              tagTitle={item.tagTitle}
              title={item.title}
            />
          )}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
}
