import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";
import { Row, Col, Spinner } from "react-bootstrap";
import Item from "./Item";

const CACHE_KEY = "sonido_sur_productos";

const ItemListContainer = ({ categoria }) => {
  const [productos, setProductos] = useState(() => {
    const cached = sessionStorage.getItem(CACHE_KEY);
    return cached ? JSON.parse(cached) : [];
  });
  const [loading, setLoading] = useState(productos.length === 0);

  useEffect(() => {
    // Si ya tenemos datos en caché, no bloqueamos la pantalla
    if (productos.length > 0) {
      setLoading(false);
      return;
    }

    const fetchProductos = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "productos"));
        const lista = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setProductos(lista);
        sessionStorage.setItem(CACHE_KEY, JSON.stringify(lista));
      } catch (error) {
        console.error("Error al cargar productos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProductos();
  }, []);

  const productosFiltrados = categoria
    ? productos.filter((p) => p.categoria === categoria)
    : productos;

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center py-5">
        <Spinner animation="border" variant="warning" />
      </div>
    );
  }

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