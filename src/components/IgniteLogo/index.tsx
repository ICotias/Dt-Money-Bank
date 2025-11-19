import { IgniteIcon } from "@/src/svgs/IgniteIcon";
import { colors } from "@/src/theme/colors";
import { typography } from "@/src/theme/typography";
import { Text, View } from "react-native";

type IgniteLogoProps = {
  fontSize?: number;
  size?: number;
};

export default function IgniteLogo({ fontSize, size }: IgniteLogoProps) {
  const defaultFontSize = typography.text2Xl;
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
      }}
    >
      <IgniteIcon size={size} />
      <Text
        style={{
          fontSize: fontSize ?? defaultFontSize,
          color: colors.text.heading,
          fontWeight: "700",
        }}
      >
        DT Money
      </Text>
    </View>
  );
}
