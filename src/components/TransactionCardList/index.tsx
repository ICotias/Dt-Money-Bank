import { CalendarIcon } from "@/src/svgs/CalendarIcon";
import { TagIcon } from "@/src/svgs/TagIcon";
import { colors } from "@/src/theme/colors";
import { typography } from "@/src/theme/typography";
import { Text, View } from "react-native";

export type TransactionCardListProps = {
  title: string;
  price: string;
  tagTitle: string;
  date: string;
};

export function TransactionCardList({
  title,
  price,
  tagTitle,
  date,
}: TransactionCardListProps) {
  const priceColor =
    tagTitle === "Saída" ? colors.accent.red : colors.accent.brand;
  const priceSignal = tagTitle === "Saída" ? `- R$ ${price}` : `R$ ${price}`;
  return (
    <View
      style={{
        backgroundColor: colors.background.tertiary,
        borderRadius: 8,
        gap: 10,
        marginTop: 10,
        padding: 15,
      }}
    >
      <Text
        style={{ fontSize: typography.textBase, color: colors.text.heading }}
      >
        {title}
      </Text>
      <Text
        style={{
          color: priceColor,
          fontSize: typography.textXl,
          fontWeight: "700",
        }}
      >
        {priceSignal}
      </Text>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
          <TagIcon size={18} color={colors.text.span} />
          <Text
            style={{ fontSize: typography.textBase, color: colors.text.span }}
          >
            {tagTitle}
          </Text>
        </View>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
          <CalendarIcon size={20} color={colors.text.span} />
          <Text
            style={{ fontSize: typography.textBase, color: colors.text.span }}
          >
            {date}
          </Text>
        </View>
      </View>
    </View>
  );
}
