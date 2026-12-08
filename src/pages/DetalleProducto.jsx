import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Container, Row, Col, Button, Badge, Spinner, Alert, Form } from "react-bootstrap";
import { Helmet } from "react-helmet-async";
import { FaShoppingCart, FaArrowLeft, FaCheck } from "react-icons/fa";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase/config";
import productosLocales from "../data/productos.json";
import { useCarrito } from "../context/CarritoContext";

const DetalleProducto = () => {
  const { id } = useParams();
  const { addToCart } = useCarrito();

  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cantidad, setCantidad] = useState(1);
  const [agregado, setAgregado] = useState(false);

  useEffect(() => {
    const obtenerProducto = async () => {
      try {
        setLoading(true);
        const docRef = doc(db, "productos", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setProducto({ id: docSnap.id, ...docSnap.data() });
        } else {
          const local = productosLocales.find((p) => p.id === id);
          setProducto(local || null);
        }
      } catch {
        const local = productosLocales.find((p) => p.id === id);
        setProducto(local || null);
      } finally {
        setLoading(false);
      }
    };

    obtenerProducto();
  }, [id]);

  const handleAgregar = () => {
    addToCart(producto, Number(cantidad));
    setAgregado(true);
    setTimeout(() => setAgregado(false), 2000);
  };

  if (loading) {
    return (
      <Container className="text-center my-5">
        <Spinner animation="border" variant="primary" />
      </Container>
    );
  }

  if (!producto) {
    return (
      <Container>
        <Alert variant="warning">Producto no encontrado.</Alert>
        <Button as={Link} to="/productos" variant="outline-primary">
          Volver al catálogo
        </Button>
      </Container>
    );
  }

  return (
    <Container>
      <Helmet>
        <title>{producto.nombre} | Sonido Sur Audio</title>
        <meta name="description" content={producto.descripcion} />
      </Helmet>

      <Button
        as={Link}
        to="/productos"
        variant="link"
        className="text-decoration-none ps-0 mb-3 d-inline-flex align-items-center gap-2"
      >
        <FaArrowLeft /> Volver al catálogo
      </Button>

      <Row className="g-4 bg-white p-4 rounded shadow-sm">
        <Col md={6}>
          <img
            src={producto.imagen}
            alt={producto.nombre}
            className="img-fluid rounded w-100"
            style={{ maxHeight: "420px", objectFit: "cover" }}
          />
        </Col>

        <Col md={6} className="d-flex flex-column">
          <div className="mb-2">
            <Badge bg="secondary">{producto.categoria}</Badge>
          </div>
          <h2 className="fw-bold">{producto.nombre}</h2>
          <p className="text-primary fs-3 fw-bold my-2">
            ${Number(producto.precio).toLocaleString("es-AR")}
          </p>
          <p className="text-muted">{producto.descripcion}</p>
          <p className="small text-secondary">Stock disponible: {producto.stock}</p>

          <div className="d-flex align-items-center gap-3 mt-auto pt-3">
            <Form.Control
              type="number"
              min={1}
              max={producto.stock || 10}
              value={cantidad}
              onChange={(e) => setCantidad(Math.max(1, Number(e.target.value)))}
              style={{ width: "80px" }}
              aria-label="Cantidad"
            />
            <Button
              variant={agregado ? "success" : "primary"}
              onClick={handleAgregar}
              className="d-flex align-items-center gap-2"
            >
              {agregado ? (
                <>
                  <FaCheck /> ¡Agregado!
                </>
              ) : (
                <>
                  <FaShoppingCart /> Agregar al carrito
                </>
              )}
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default DetalleProducto;