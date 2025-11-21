import { ArrowCircleDownIcon } from "@/src/svgs/ArrowCircleDownIcon";
import { DolarSignIcon } from "@/src/svgs/DolarSignIcon";
import { colors } from "@/src/theme/colors";
import { typography } from "@/src/theme/typography";
import { Text, View } from "react-native";

export type TransactionProps = {
  transactionType: string;
  transactionValue: string;
  transactionDate: string;
};

export function TransactionCarousselCard({
  transactionDate,
  transactionType,
  transactionValue,
}: TransactionProps) {
  const transactionBackgroundColor =
    transactionType === "Saídas"
      ? colors.background.tertiary
      : colors.accent.brandDark;

  return (
    <View
      style={{
        backgroundColor: transactionBackgroundColor,
        borderRadius: 8,
        paddingHorizontal: 35,
        paddingVertical: 20,
        gap: 10,
        width: 300,
        height: 160,
        marginRight: 30,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Text
          style={{
            fontSize: typography.textBase,
            color: colors.text.label,
            fontWeight: "700",
          }}
        >
          {transactionType}
        </Text>

        {transactionType === "Saídas" ? (
          <View
            style={{
              borderWidth: 2,
              borderRadius: 999,
              borderColor: colors.accent.red,
              padding: 5,
            }}
          >
            <ArrowCircleDownIcon size={14} color={colors.accent.red} />
          </View>
        ) : (
          <DolarSignIcon color={colors.text.label} />
        )}
      </View>

      <Text
        style={{
          color: colors.text.label,
          fontSize: typography.text2Xl,
          fontWeight: "700",
        }}
      >
        {transactionValue}
      </Text>
      <Text
        style={{
          color: colors.text.body,
          fontSize: typography.textSm,
          fontWeight: "700",
        }}
      >
        {transactionDate}
      </Text>
    </View>
  );
}
