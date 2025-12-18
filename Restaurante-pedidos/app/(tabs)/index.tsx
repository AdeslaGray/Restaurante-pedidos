import { View, Text, Button } from "react-native";
import { usePedido } from "../../context/PedidoContext";

const menu = [
  { id: 1, nombre: "Hamburguesa", precio: 120 },
  { id: 2, nombre: "Pizza", precio: 180 },
  { id: 3, nombre: "Tacos", precio: 90 },
];

export default function Inicio() {
  const { agregarPlato } = usePedido();

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: "bold" }}>
        Menú del Restaurante
      </Text>

      {menu.map((plato) => (
        <View key={plato.id} style={{ marginVertical: 10 }}>
          <Text>{plato.nombre}</Text>
          <Text>L. {plato.precio}</Text>
          <Button
            title="Agregar al pedido"
            onPress={() => agregarPlato(plato)}
          />
        </View>
      ))}
    </View>
  );
}
