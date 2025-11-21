import Button from "@/src/components/Button";
import IgniteLogo from "@/src/components/IgniteLogo";
import Input from "@/src/components/Input";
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
import { CloseIcon } from "@/src/svgs/CloseIcon";
import { LeaveIcon } from "@/src/svgs/LeaveIcon";
import { colors } from "@/src/theme/colors";
import { typography } from "@/src/theme/typography";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  const [modalVisible, setModalVisible] = useState(false);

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
    <SafeAreaView style={styles.safeArea}>
      <SafeAreaProvider>
        <SafeAreaView style={styles.centeredView}>
          <Modal
            animationType="slide"
            transparent={true}
            visible={modalVisible}
            backdropColor={"rgba(32, 32, 36, 0.9)"}
          >
            <View style={styles.centeredView}>
              <View style={styles.modalView}>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    width: "100%",
                    marginBottom: 20,
                  }}
                >
                  <Text style={styles.modalText}>Nova Transação</Text>
                  <TouchableOpacity onPress={() => setModalVisible(false)}>
                    <CloseIcon size={30} color={colors.text.span} />
                  </TouchableOpacity>
                </View>
                <Input placeHolder="Descrição" icon={null} variant="modal" />
                <Input placeHolder="Preço" icon={null} variant="modal" />
                <Input placeHolder="Categoria" icon={null} variant="modal" />
                <View
                  style={{
                    flexDirection: "row",
                    paddingVertical: 15,
                    paddingHorizontal: 76,
                    justifyContent: "center",
                    alignItems: "center",
                    gap: 5,
                  }}
                >
                  <Button
                    placeholder="Entrada"
                    variant="modal"
                    onPress={() => {}}
                  />
                  <Button
                    exitOrEntrance="exit"
                    placeholder="Saída"
                    variant="modal"
                    onPress={() => {}}
                  />
                </View>
                <View
                  style={{
                    marginBottom: 20,
                    paddingHorizontal: 8,
                    paddingVertical: 25,
                  }}
                >
                  <Button
                    placeholder="Cadastrar"
                    onPress={() => {}}
                    centralized
                  />
                </View>
              </View>
            </View>
          </Modal>
        </SafeAreaView>
      </SafeAreaProvider>

      <View>
        <View style={styles.headerContainer}>
          <View style={styles.userInfo}>
            <IgniteLogo size={30} fontSize={20} />
            <TouchableOpacity
              onPress={() => router.navigate("/auth/login")}
              style={styles.logOutContainer}
            >
              <LeaveIcon size={20} color={colors.text.span} />
              <Text style={styles.logOutText}>Sair da conta</Text>
            </TouchableOpacity>
          </View>

          <Button
            placeholder="Nova transação"
            onPress={() => setModalVisible(true)}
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

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background.primary,
    paddingHorizontal: 24,
    paddingTop: 20,
  },
  centeredView: {
    justifyContent: "flex-end",
    flex: 1,
  },
  modalView: {
    backgroundColor: colors.background.secondary,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 24,
  },
  modalText: {
    fontSize: typography.textXl,
    color: colors.text.heading,
    fontWeight: "700",
  },
  textStyle: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
    fontSize: typography.textBase,
  },
  headerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  userInfo: {
    gap: 15,
  },
  logOutContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  logOutText: {
    color: colors.text.span,
    fontSize: typography.textSm,
  },
});
