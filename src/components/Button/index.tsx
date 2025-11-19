import { RightArrow } from "@/src/svgs/RightArrowIcon";
import { colors } from "@/src/theme/colors";
import { typography } from "@/src/theme/typography";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

type Variant = "filled" | "outlined";

export type Props = {
  placeholder: string;
  onPress: () => void;
  variant?: Variant;
  headline?: string;
  arrow?: boolean;
};

export default function Button({
  placeholder = "Default",
  onPress,
  variant = "filled",
  headline = "Default",
  arrow = false,
}: Props) {
  const isOutlinedButton = variant === "outlined";

  return (
    <View>
      {isOutlinedButton ? (
        <Text
          style={{
            fontSize: typography.textBase,
            color: "#666666",
            marginBottom: 20,
          }}
        >
          {headline}
        </Text>
      ) : null}
      <Pressable
        onPress={onPress}
        style={[
          styles.button,
          isOutlinedButton ? styles.outlined : styles.filled,
        ]}
      >
        <Text
          style={[
            styles.text,
            isOutlinedButton ? styles.textOutlined : styles.textFilled,
          ]}
        >
          {placeholder}
        </Text>
        {arrow ? (
          <RightArrow
            size={22}
            color={isOutlinedButton ? colors.accent.brand : colors.text.label}
          />
        ) : null}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "space-between",
    minWidth: 120,
    flexDirection: "row",
  },
  filled: {
    backgroundColor: colors.accent.brand,
  },
  outlined: {
    backgroundColor: "transparent",
    borderWidth: 1.5,
    borderColor: colors.accent.brand,
  },
  text: {
    fontWeight: "bold",
    fontSize: 16,
    letterSpacing: 0.5,
  },
  textFilled: {
    color: "#fff",
  },
  textOutlined: {
    color: colors.accent.brand,
  },
});
