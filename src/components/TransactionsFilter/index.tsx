import { FilterIcon } from "@/src/svgs/FilterIcon";
import { colors } from "@/src/theme/colors";
import { typography } from "@/src/theme/typography";
import React from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

type Props = {
  numberOfItens: string;
};

export function TransactionsFilter({ numberOfItens = "4" }: Props) {
  return (
    <View style={{ paddingTop: 20, gap: 20 }}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Text
          style={{
            color: colors.text.heading,
            fontSize: typography.textLg,
            fontWeight: "700",
          }}
        >
          Transações
        </Text>
        <Text
          style={{
            color: colors.text.span,
            fontSize: typography.textBase,
            fontWeight: "400",
          }}
        >
          {numberOfItens} itens
        </Text>
      </View>

      <View
        style={{
          width: "100%",
          backgroundColor: colors.background.tertiary,
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          paddingVertical: 15,
          paddingHorizontal: 24,
          borderBottomWidth: 1,
          borderColor: "gray",

          gap: 12,
        }}
      >
        <TextInput
          placeholder="Busque uma nova transação"
          placeholderTextColor={colors.text.body}
          style={{
            flex: 1,
            color: "white",
            fontSize: typography.textBase,
            padding: 0,
          }}
        />
        <TouchableOpacity
          style={{
            marginLeft: 10,
            padding: 6,
            borderRadius: 8,
            backgroundColor: "transparent",
          }}
          activeOpacity={0.6}
          onPress={() => {}}
        >
          <FilterIcon color={colors.accent.brand} />
        </TouchableOpacity>
      </View>
    </View>
  );
}
