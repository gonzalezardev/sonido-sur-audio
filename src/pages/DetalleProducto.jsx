import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Container, Row, Col, Button, Spinner, Alert, Form } from "react-bootstrap";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase/config"; // Revisá que esta ruta coincida con tu proyecto
import { useCarrito } from "../context/CarritoContext";
import productosBackup from "../data/productosBackup.json";

const DetalleProducto = () => {
  const { id } = useParams();
  const { addToCart } = useCarrito();

  // Busca primero en el respaldo local para mostrarlo al instante
  const productoLocal = productosBackup.find((item) => String(item.id) === String(id));

  const [producto, setProducto] = useState(productoLocal || null);
  const [loading, setLoading] = useState(!productoLocal);
  const [cantidad, setCantidad] = useState(1);
  const [agregado, setAgregado] = useState(false);

  useEffect(() => {
    let activo = true;

    const traerProducto = async () => {
      try {
        const docRef = doc(db, "productos", id);
        const docSnap = await getDoc(docRef);

        if (activo && docSnap.exists()) {
          setProducto({ id: docSnap.id, ...docSnap.data() });
        }
      } catch (error) {
        console.error("Error al sincronizar detalle con Firestore:", error);
      } finally {
        if (activo) setLoading(false);
      }
    };

    traerProducto();

    return () => {
      activo = false;
    };
  }, [id]);

  const handleAgregar = () => {
    if (!producto) return;
    addToCart(producto, Number(cantidad));
    setAgregado(true);
    setTimeout(() => setAgregado(false), 2000);
  };

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" variant="primary" />
        <p className="mt-2 text-muted">Cargando producto...</p>
      </Container>
    );
  }

  if (!producto) {
    return (
      <Container className="py-5 text-center">
        <Alert variant="warning">Producto no encontrado.</Alert>
        <Button as={Link} to="/productos" variant="primary">
          Volver al catálogo
        </Button>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <Button as={Link} to="/productos" variant="outline-secondary" className="mb-4">
        ← Volver al catálogo
      </Button>

      <Row className="g-4 align-items-center">
        <Col md={6}>
          <img
            src={producto.imagen}
            alt={producto.nombre}
            className="img-fluid rounded shadow-sm w-100"
            style={{ maxHeight: "420px", objectFit: "cover" }}
          />
        </Col>
        <Col md={6}>
          <span className="badge bg-primary text-uppercase mb-2">
            {producto.categoria}
          </span>
          <h1 className="fw-bold mb-3">{producto.nombre}</h1>
          <p className="text-muted mb-4">{producto.descripcion}</p>
          <h2 className="fw-bold text-primary mb-4">
            ${Number(producto.precio).toLocaleString("es-AR")}
          </h2>

          <div className="d-flex align-items-center gap-3 mb-3">
            <Form.Control
              type="number"
              min="1"
              value={cantidad}
              onChange={(e) => setCantidad(Math.max(1, Number(e.target.value)))}
              style={{ width: "90px" }}
            />
            <Button variant="primary" size="lg" onClick={handleAgregar}>
              Agregar al carrito
            </Button>
          </div>

          {agregado && (
            <Alert variant="success" className="py-2 mt-2">
              Producto agregado al carrito.
            </Alert>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default DetalleProducto;