import { View } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { colors } from "@/src/theme/colors";
import { typography } from "@/src/theme/typography";

import IgniteLogo from "@/src/components/IgniteLogo";

import Button from "@/src/components/Button";
import Input from "@/src/components/Input";
import Spacer from "@/src/components/Spacer";
import { router } from "expo-router";

export default function Login() {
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
          <Input headline="EMAIL" placeHolder="Digite seu email" />

          <Spacer space={typography.text2Xl} />

          <Input headline="SENHA" placeHolder="Digite sua senha" isPassword />
        </View>

        <Spacer space={typography.textXl * 2} />

        <Button
          placeholder="Logar"
          onPress={() => router.navigate("/costumer/home")}
        />
      </View>

      <Button
        placeholder="Cadastrar"
        variant="outlined"
        headline="Ainda não tem uma conta?"
        onPress={() => router.navigate("/auth/register")}
      />
    </SafeAreaView>
  );
}
