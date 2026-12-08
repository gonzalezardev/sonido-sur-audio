import { Card, Button, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaEye } from "react-icons/fa";
import styled from "styled-components";

const ProductCard = styled(Card)`
  height: 100%;
  border: none;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
  }
`;

const ProductImg = styled(Card.Img)`
  height: 200px;
  object-fit: cover;
`;

const Item = ({ producto }) => {
  return (
    <ProductCard>
      <ProductImg variant="top" src={producto.imagen} alt={producto.nombre} />
      <Card.Body className="d-flex flex-column">
        <div className="mb-2">
          <Badge bg="secondary">{producto.categoria}</Badge>
        </div>
        <Card.Title className="fs-6 fw-bold">{producto.nombre}</Card.Title>
        <Card.Text className="text-primary fw-bold fs-5 mt-auto mb-3">
          ${Number(producto.precio).toLocaleString("es-AR")}
        </Card.Text>
        <Button
          as={Link}
          to={`/producto/${producto.id}`}
          variant="outline-primary"
          className="d-flex align-items-center justify-content-center gap-2"
        >
          <FaEye /> Ver detalle
        </Button>
      </Card.Body>
    </ProductCard>
  );
};

export default Item;