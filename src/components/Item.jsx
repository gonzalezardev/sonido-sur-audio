import { Card, Button, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";
import styled from "styled-components";

const ProductCard = styled(Card)`
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  height: 100%;
  background-color: #ffffff;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 10px 25px rgba(15, 23, 42, 0.08);
  }
`;

const ImageWrapper = styled.div`
  height: 200px;
  background-color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  border-bottom: 1px solid #f1f5f9;

  img {
    max-height: 100%;
    max-width: 100%;
    object-fit: contain;
  }
`;

const Item = ({ producto }) => {
  return (
    <ProductCard>
      <ImageWrapper>
        <img
          src={producto.imagen}
          alt={producto.nombre}
          loading="lazy"
        />
      </ImageWrapper>
      <Card.Body className="d-flex flex-column">
        <div className="mb-2">
          <Badge bg="dark" text="light" className="text-uppercase" style={{ fontSize: "0.7rem" }}>
            {producto.categoria}
          </Badge>
        </div>
        <Card.Title className="fs-6 fw-bold text-dark mb-1">
          {producto.nombre}
        </Card.Title>
        <Card.Text className="text-muted small flex-grow-1">
          {producto.descripcion ? `${producto.descripcion.slice(0, 65)}...` : ""}
        </Card.Text>
        <div className="d-flex justify-content-between align-items-center mt-3">
          <span className="fs-5 fw-bold text-dark">
            ${Number(producto.precio).toLocaleString("es-AR")}
          </span>
          <Button
            as={Link}
            to={`/producto/${producto.id}`}
            variant="warning"
            size="sm"
            className="fw-semibold px-3"
          >
            Ver más
          </Button>
        </div>
      </Card.Body>
    </ProductCard>
  );
};

export default Item;