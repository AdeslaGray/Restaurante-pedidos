import { createContext, useContext, useState, ReactNode } from "react";

type Plato = {
  id: number;
  nombre: string;
  precio: number;
};

type PedidoContextType = {
  pedido: Plato[];
  eliminados: Plato[];
  agregarPlato: (plato: Plato) => void;
  eliminarPlato: (plato: Plato) => void;
  total: number;
};

const PedidoContext = createContext<PedidoContextType | undefined>(undefined);

export const PedidoProvider = ({ children }: { children: ReactNode }) => {
  const [pedido, setPedido] = useState<Plato[]>([]);
  const [eliminados, setEliminados] = useState<Plato[]>([]);

  const agregarPlato = (plato: Plato) => {
    setPedido([...pedido, plato]);
  };

  const eliminarPlato = (plato: Plato) => {
    setPedido(pedido.filter(p => p.id !== plato.id));
    setEliminados([...eliminados, plato]);
  };

  const total = pedido.reduce((s, p) => s + p.precio, 0);

  return (
    <PedidoContext.Provider
      value={{ pedido, eliminados, agregarPlato, eliminarPlato, total }}
    >
      {children}
    </PedidoContext.Provider>
  );
};

export const usePedido = () => {
  const context = useContext(PedidoContext);
  if (!context) {
    throw new Error("usePedido debe usarse dentro de PedidoProvider");
  }
  return context;
};
