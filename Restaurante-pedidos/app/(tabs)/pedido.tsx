import { View, Text, TextInput, Button, Alert } from "react-native";
import { useState } from "react";
import { usePedido } from "../../context/PedidoContext";

export default function Pedido() {
  const { pedido, eliminarPlato, total } = usePedido();
  const [nombre, setNombre] = useState("");

  const confirmar = () => {
    Alert.alert(
      "Compra realizada correctamente",
      `Cliente: ${nombre}\nTotal: L. ${total}`
    );
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20 }}>Pedido</Text>

      {pedido.map((p) => (
        <View key={p.id}>
          <Text>{p.nombre} - L. {p.precio}</Text>
          <Button title="Eliminar" onPress={() => eliminarPlato(p)} />
        </View>
      ))}

      <Text>Total: L. {total}</Text>

      <TextInput
        placeholder="Ingrese su nombre"
        value={nombre}
        onChangeText={setNombre}
        style={{ borderWidth: 1, marginVertical: 10, padding: 5 }}
      />

      <Button title="Confirmar Pedido" onPress={confirmar} />
    </View>
  );
}
