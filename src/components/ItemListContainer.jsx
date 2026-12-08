import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";
import { Row, Col } from "react-bootstrap";
import Item from "./Item";
import productosBackup from "../data/productosBackup.json";

const CACHE_KEY = "sonido_sur_productos_v1";

const ItemListContainer = ({ categoria }) => {
  const [productos, setProductos] = useState(() => {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      return cached ? JSON.parse(cached) : productosBackup;
    } catch {
      return productosBackup;
    }
  });

  useEffect(() => {
    const fetchProductos = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "productos"));
        if (!querySnapshot.empty) {
          const lista = querySnapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }));
          setProductos(lista);
          localStorage.setItem(CACHE_KEY, JSON.stringify(lista));
        }
      } catch (error) {
        console.error("Error actualizando desde Firestore:", error);
      }
    };

    fetchProductos();
  }, []);

  const productosFiltrados = categoria
    ? productos.filter((p) => p.categoria === categoria)
    : productos;

  return (
    <Row xs={1} sm={2} md={3} lg={4} className="g-4">
      {productosFiltrados.map((producto) => (
        <Col key={producto.id}>
          <Item producto={producto} />
        </Col>
      ))}
    </Row>
  );
};

export default ItemListContainer;