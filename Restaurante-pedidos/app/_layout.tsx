import { Stack } from "expo-router";
import { PedidoProvider } from "../context/PedidoContext";

export default function RootLayout() {
  return (
    <PedidoProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </PedidoProvider>
  );
}
