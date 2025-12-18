import { View, Text } from "react-native";
import { usePedido } from "../../context/PedidoContext";

export default function Eliminados() {
  const { eliminados } = usePedido();

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 18, marginBottom: 10 }}>
        Total de platillos eliminados: {eliminados.length}
      </Text>

      {eliminados.map((p) => (
        <Text key={p.id}>{p.nombre}</Text>
      ))}
    </View>
  );
}

