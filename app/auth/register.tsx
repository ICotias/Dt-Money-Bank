import { View } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { colors } from "@/src/theme/colors";
import { typography } from "@/src/theme/typography";

import IgniteLogo from "@/src/components/IgniteLogo";

import Button from "@/src/components/Button";
import Input from "@/src/components/Input";
import Spacer from "@/src/components/Spacer";
import { UserIcon } from "@/src/svgs/UserIcon";
import { router } from "expo-router";

export default function Register() {
  return (
    <SafeAreaView
      style={{
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 20,
        paddingBottom: 75,
        backgroundColor: colors.background.primary,
        justifyContent: "space-between",
      }}
    >
      <View>
        <IgniteLogo />

        <Spacer space={typography.text2Xl} />

        <View style={{ paddingTop: 30 }}>
          <Input
            headline="NOME"
            placeHolder="Seu nome completo"
            icon="other"
            otherIcon={<UserIcon size={22} color={colors.text.span} />}
          />

          <Spacer space={typography.text2Xl} />

          <Input headline="EMAIL" placeHolder="email@exemplo.com" />

          <Spacer space={typography.text2Xl} />

          <Input
            headline="SENHA"
            placeHolder="Digite sua senha"
            isPassword
            icon="lock"
          />
          <Spacer space={typography.text2Xl} />
          <Input
            headline="SENHA"
            placeHolder="Confirme sua senha"
            isPassword
            icon="lock"
          />
        </View>

        <Spacer space={typography.textXl * 2} />

        <Button
          placeholder="Cadastrar"
          onPress={() => router.navigate("/costumer/home")}
        />
      </View>

      <Button
        placeholder="Acessar"
        variant="outlined"
        headline="Já tem uma conta?"
        onPress={() => router.navigate("/auth/login")}
      />
    </SafeAreaView>
  );
}
