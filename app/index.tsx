import Login from "@/app/auth/login";
import { StatusBar } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaProvider>
      <StatusBar translucent />
      <Login />
    </SafeAreaProvider>
  );
}
