import { ArrowCircleDownIcon } from "@/src/svgs/ArrowCircleDownIcon";
import { ArrowCircleUpIcon } from "@/src/svgs/ArrowCircleUpIcon";
import { RightArrow } from "@/src/svgs/RightArrowIcon";
import { colors } from "@/src/theme/colors";
import { typography } from "@/src/theme/typography";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Variant = "filled" | "outlined" | "modal";

type modalButtonProps = {
  exitOrEntrance?: string;
  centralized?: boolean;
  justifyContent?:
    | "center"
    | "flex-start"
    | "flex-end"
    | "space-between"
    | "space-around"
    | "space-evenly";
};

export type Props = modalButtonProps & {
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
  exitOrEntrance,
  centralized,
  justifyContent,
}: Props) {
  // Justifica-content props simples. A prop centralized, se passada, tem prioridade se justifyContent não for definida.
  const _justifyContent = justifyContent
    ? justifyContent
    : centralized
    ? "center"
    : undefined;

  if (variant === "modal") {
    return (
      <View>
        <TouchableOpacity
          onPress={onPress}
          style={[
            styles.button,
            styles.modal,
            _justifyContent && { justifyContent: _justifyContent },
          ]}
        >
          {exitOrEntrance === "exit" ? (
            <ArrowCircleDownIcon color={colors.accent.red} size={30} />
          ) : (
            <ArrowCircleUpIcon color={colors.accent.brandLight} size={30} />
          )}
          <Text style={[styles.text, styles.modalText]}>{placeholder}</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View>
      {variant === "outlined" ? (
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
      <TouchableOpacity
        onPress={onPress}
        style={[
          styles.button,
          variant === "outlined" ? styles.outlined : styles.filled,
          _justifyContent && { justifyContent: _justifyContent },
        ]}
      >
        <Text
          style={[
            styles.text,
            variant === "outlined" ? styles.textOutlined : styles.textFilled,
          ]}
        >
          {placeholder}
        </Text>
        {arrow ? (
          <RightArrow
            size={22}
            color={
              variant === "outlined" ? colors.accent.brand : colors.text.label
            }
          />
        ) : null}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: "center",
    width: "100%",
    flexDirection: "row",
  },
  filled: {
    backgroundColor: colors.accent.brand,
  },
  outlined: {
    backgroundColor: "transparent",
    borderWidth: 1.5,
    borderColor: colors.accent.brand,
    justifyContent: "space-between",
  },
  modal: {
    backgroundColor: colors.background.tertiary,
    justifyContent: "center",
    gap: 10,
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
  modalText: { color: colors.text.heading },
});
