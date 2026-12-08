import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-4 mt-auto border-top border-secondary">
      <Container>
        <Row className="align-items-center gy-3">
          <Col md={6}>
            <h5 className="fw-bold text-warning mb-1">Sonido Sur Audio</h5>
            <p className="small text-secondary mb-0">
              Equipamiento profesional para estudio, escenario y producción musical.
            </p>
          </Col>
          <Col md={6} className="text-md-end">
            <div className="d-flex justify-content-md-end gap-3 small mb-2">
              <Link to="/" className="text-light text-decoration-none">
                Inicio
              </Link>
              <Link to="/productos" className="text-light text-decoration-none">
                Productos
              </Link>
              <Link to="/nosotros" className="text-light text-decoration-none">
                Nosotros
              </Link>
            </div>
            <p className="small text-secondary mb-0">
              © {new Date().getFullYear()} Sonido Sur Audio. Todos los derechos reservados.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;