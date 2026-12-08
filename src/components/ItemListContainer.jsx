import { useEffect, useState } from "react";
import { Row, Col, Spinner, Alert } from "react-bootstrap";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";
import productosLocales from "../data/productos.json";
import Item from "./Item";
import Buscador from "./Buscador";
import Paginador from "./Paginador";

const ITEMS_POR_PAGINA = 6;

const ItemListContainer = () => {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [busqueda, setBusqueda] = useState("");
  const [paginaActual, setPaginaActual] = useState(1);

  useEffect(() => {
    const obtenerProductos = async () => {
      try {
        setLoading(true);
        const querySnapshot = await getDocs(collection(db, "productos"));
        if (!querySnapshot.empty) {
          const docs = querySnapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data()
          }));
          setProductos(docs);
        } else {
          setProductos(productosLocales);
        }
      } catch (err) {
        console.warn("Usando catálogo local:", err.message);
        setProductos(productosLocales);
      } finally {
        setLoading(false);
      }
    };

    obtenerProductos();
  }, []);

  const productosFiltrados = productos.filter((prod) => {
    const texto = busqueda.toLowerCase();
    return (
      prod.nombre.toLowerCase().includes(texto) ||
      prod.categoria.toLowerCase().includes(texto)
    );
  });

  const totalPaginas = Math.ceil(productosFiltrados.length / ITEMS_POR_PAGINA);
  const indiceInicio = (paginaActual - 1) * ITEMS_POR_PAGINA;
  const productosVisibles = productosFiltrados.slice(
    indiceInicio,
    indiceInicio + ITEMS_POR_PAGINA
  );

  const handleBusqueda = (valor) => {
    setBusqueda(valor);
    setPaginaActual(1);
  };

  if (loading) {
    return (
      <div className="text-center my-5">
        <Spinner animation="border" variant="primary" role="status" />
        <p className="mt-2 text-muted">Cargando catálogo...</p>
      </div>
    );
  }

  if (error) {
    return <Alert variant="danger">{error}</Alert>;
  }

  return (
    <>
      <Buscador busqueda={busqueda} setBusqueda={handleBusqueda} />

      {productosVisibles.length === 0 ? (
        <Alert variant="info">No se encontraron productos para "{busqueda}".</Alert>
      ) : (
        <Row className="g-4">
          {productosVisibles.map((producto) => (
            <Col key={producto.id} xs={12} md={6} lg={4}>
              <Item producto={producto} />
            </Col>
          ))}
        </Row>
      )}

      <Paginador
        paginaActual={paginaActual}
        totalPaginas={totalPaginas}
        setPaginaActual={setPaginaActual}
      />
    </>
  );
};

export default ItemListContainer;