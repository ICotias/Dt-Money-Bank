import { EyeClosedIcon } from "@/src/svgs/EyeClosedIcon";
import { EyeIcon } from "@/src/svgs/EyeIcon";
import { LockIcon } from "@/src/svgs/LockIcon";
import { MailIcon } from "@/src/svgs/MailIcon";
import { colors } from "@/src/theme/colors";
import { typography } from "@/src/theme/typography";
import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

type IconVariant = "mail" | "lock" | "modal" | "other";

type Props = {
  headline?: string;
  placeHolder: string;
  isPassword?: boolean;
  icon?: IconVariant | null;
  otherIcon?: React.JSX.Element;
  variant?: "default" | "modal";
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
  variant = "default",
}: Props) {
  const [secureText, setSecureText] = useState(isPassword);

  if (variant === "modal") {
    return (
      <View
        style={{
          backgroundColor: colors.background.primary,
          borderRadius: 8,
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: 16,
          paddingVertical: 8,
          marginVertical: 8,
        }}
      >
        <TextInput
          style={{
            flex: 1,
            fontSize: typography.textBase,
            color: colors.text.heading,
            paddingVertical: 8,
          }}
          placeholder={placeHolder}
          placeholderTextColor={colors.text.span}
          secureTextEntry={secureText}
          autoCapitalize="none"
        />
        {isPassword ? (
          <TouchableOpacity onPress={() => setSecureText((prev) => !prev)}>
            {secureText ? (
              <EyeClosedIcon size={24} color={colors.text.span} />
            ) : (
              <EyeIcon size={24} color={colors.text.span} />
            )}
          </TouchableOpacity>
        ) : null}
      </View>
    );
  }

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
        {icon ? getIcon(icon, otherIcon) : null}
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
          <TouchableOpacity onPress={() => setSecureText((prev) => !prev)}>
            {secureText ? (
              <EyeClosedIcon size={28} color={colors.text.span} />
            ) : (
              <EyeIcon size={28} color={colors.text.span} />
            )}
          </TouchableOpacity>
        ) : null}
      </View>
    </>
  );
}
