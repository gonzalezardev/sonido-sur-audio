import { Container, Table, Button, Alert } from "react-bootstrap";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FaTrash, FaShoppingBag } from "react-icons/fa";
import { useCarrito } from "../context/CarritoContext";

const Carrito = () => {
  const { carrito, eliminarDelCarrito, vaciarCarrito, totalPrecio } = useCarrito();

  return (
    <Container>
      <Helmet>
        <title>Carrito | Sonido Sur Audio</title>
      </Helmet>

      <h2 className="fw-bold mb-4">Tu Carrito de Compras</h2>

      {carrito.length === 0 ? (
        <Alert variant="info" className="d-flex flex-column align-items-start gap-3">
          <span>Tu carrito está vacío.</span>
          <Button as={Link} to="/productos" variant="primary" className="d-inline-flex align-items-center gap-2">
            <FaShoppingBag /> Ir a ver productos
          </Button>
        </Alert>
      ) : (
        <div className="bg-white p-4 rounded shadow-sm">
          <Table responsive hover className="align-middle">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Precio</th>
                <th>Cantidad</th>
                <th>Subtotal</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {carrito.map((item) => (
                <tr key={item.id}>
                  <td className="fw-semibold">{item.nombre}</td>
                  <td>${Number(item.precio).toLocaleString("es-AR")}</td>
                  <td>{item.cantidad}</td>
                  <td className="fw-bold">
                    ${(item.precio * item.cantidad).toLocaleString("es-AR")}
                  </td>
                  <td className="text-end">
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => eliminarDelCarrito(item.id)}
                      aria-label={`Eliminar ${item.nombre}`}
                    >
                      <FaTrash />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>

          <div className="d-flex flex-wrap justify-content-between align-items-center mt-4 pt-3 border-top gap-3">
            <Button variant="outline-secondary" onClick={vaciarCarrito}>
              Vaciar carrito
            </Button>
            <div className="text-end">
              <span className="fs-5 me-3">
                Total:{" "}
                <strong className="text-primary">
                  ${totalPrecio.toLocaleString("es-AR")}
                </strong>
              </span>
              <Button variant="success" onClick={() => alert("¡Gracias por tu compra!")}>
                Finalizar compra
              </Button>
            </div>
          </div>
        </div>
      )}
    </Container>
  );
};

export default Carrito;