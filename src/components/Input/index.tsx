import { EyeClosedIcon } from "@/src/svgs/EyeClosedIcon";
import { EyeIcon } from "@/src/svgs/EyeIcon";
import { LockIcon } from "@/src/svgs/LockIcon";
import { MailIcon } from "@/src/svgs/MailIcon";
import { colors } from "@/src/theme/colors";
import { typography } from "@/src/theme/typography";
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

type IconVariant = "mail" | "lock" | "other";

type Props = {
  headline: string;
  placeHolder: string;
  isPassword?: boolean;
  icon?: IconVariant;
  otherIcon?: React.JSX.Element;
};

function getIcon(icon: IconVariant, otherIcon?: React.JSX.Element) {
  switch (icon) {
    case "mail":
      return <MailIcon size={22} color={colors.text.span} />;
    case "lock":
      return <LockIcon size={22} color={colors.text.span} />;
    case "other":
      return otherIcon ? otherIcon : null;
    default:
      return null;
  }
}

export default function Input({
  headline,
  placeHolder,
  isPassword = false,
  icon = "mail",
  otherIcon,
}: Props) {
  const [secureText, setSecureText] = useState(isPassword);

  return (
    <>
      <Text
        style={{
          fontSize: typography.headLine,
          color: colors.text.inputTitle,
          fontWeight: "500",
        }}
      >
        {headline}
      </Text>
      <View
        style={{
          gap: 10,
          paddingHorizontal: 20,
          paddingVertical: 10,
          flexDirection: "row",
          borderBottomWidth: 1,
          borderColor: colors.border,
          alignItems: "center",
          height: 50,
        }}
      >
        {getIcon(icon, otherIcon)}
        <View style={{ width: "77%", paddingHorizontal: 10 }}>
          <TextInput
            style={{
              fontSize: typography.textBase,
              color: colors.text.span,
            }}
            placeholder={placeHolder}
            placeholderTextColor={colors.text.span}
            secureTextEntry={secureText}
            autoCapitalize="none"
          />
        </View>
        {isPassword ? (
          <Pressable onPress={() => setSecureText((prev) => !prev)}>
            {secureText ? (
              <EyeClosedIcon size={28} color={colors.text.span} />
            ) : (
              <EyeIcon size={28} color={colors.text.span} />
            )}
          </Pressable>
        ) : null}
      </View>
    </>
  );
}
