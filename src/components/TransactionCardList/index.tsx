import { CalendarIcon } from "@/src/svgs/CalendarIcon";
import { EditIcon } from "@/src/svgs/EditIcon";
import { TagIcon } from "@/src/svgs/TagIcon";
import { TrashIcon } from "@/src/svgs/TrashIcon";
import { colors } from "@/src/theme/colors";
import { typography } from "@/src/theme/typography";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Swipeable from "react-native-gesture-handler/ReanimatedSwipeable";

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
  function renderRightBox() {
    return (
      <TouchableOpacity style={styles.removeBox}>
        <TrashIcon color={colors.text.label} />
      </TouchableOpacity>
    );
  }
  function renderLeftBox() {
    return (
      <TouchableOpacity style={styles.editBox}>
        <EditIcon color={colors.text.label} />
      </TouchableOpacity>
    );
  }

  const priceColor =
    tagTitle === "Saída" ? colors.accent.red : colors.accent.brand;
  const priceSignal = tagTitle === "Saída" ? `- R$ ${price}` : `R$ ${price}`;
  return (
    <Swipeable
      renderRightActions={renderRightBox}
      renderLeftActions={renderLeftBox}
      containerStyle={styles.swipeableContainer}
    >
      <Text style={styles.title}>{title}</Text>
      <Text style={[styles.price, { color: priceColor }]}>{priceSignal}</Text>
      <View style={styles.footer}>
        <View style={styles.rowCenter}>
          <TagIcon size={18} color={colors.text.span} />
          <Text style={styles.tagDate}>{tagTitle}</Text>
        </View>
        <View style={styles.rowCenter}>
          <CalendarIcon size={20} color={colors.text.span} />
          <Text style={styles.tagDate}>{date}</Text>
        </View>
      </View>
    </Swipeable>
  );
}

const styles = StyleSheet.create({
  swipeableContainer: {
    backgroundColor: colors.background.tertiary,
    borderRadius: 8,
    marginTop: 15,
    padding: 15,
    gap: 10,
  },
  title: {
    fontSize: typography.textBase,
    color: colors.text.heading,
    marginBottom: 10,
  },
  price: {
    fontSize: typography.textXl,
    fontWeight: "700",
    marginBottom: 15,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 6,
  },
  rowCenter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  tagDate: {
    fontSize: typography.textBase,
    color: colors.text.span,
    marginLeft: 4,
  },
  removeBox: {
    backgroundColor: colors.accent.redDark,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 36,
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
  },

  editBox: {
    backgroundColor: colors.accent.blueDark,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 36,
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
  },
});
