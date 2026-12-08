import { Container, Row, Col, Card, Badge } from "react-bootstrap";
import styled from "styled-components";

const HeroSection = styled.section`
  background-color: #0f172a;
  color: #f8fafc;
  padding: 3.5rem 0;
  border-bottom: 3px solid #f59e0b;
`;

const TeamCard = styled(Card)`
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  overflow: hidden;
  height: 100%;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 10px 25px rgba(15, 23, 42, 0.08);
  }
`;

const AvatarBox = styled.div`
  height: 180px;
  background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #f59e0b;
  font-size: 3rem;
  font-weight: 700;
  letter-spacing: 2px;
`;

const equipo = [
  {
    id: 1,
    iniciales: "AG",
    nombre: "Alejandro González",
    rol: "Fundador & Especialista en Audio",
    descripcion:
      "Músico, productor y técnico. Encargado de la curaduría de equipos, interfaces, sintetizadores y asesoramiento para home studios.",
  },
  {
    id: 2,
    iniciales: "ML",
    nombre: "Martín López",
    rol: "Asesor de Sonido en Vivo",
    descripcion:
      "Técnico de sonido directo. Te ayuda a elegir micrófonos, consolas, cajas activas y cableado para ensayos y shows.",
  },
  {
    id: 3,
    iniciales: "CR",
    nombre: "Camila Rodríguez",
    rol: "Atención al Cliente & Logística",
    descripcion:
      "Coordinación de envíos a todo el país, seguimiento de pedidos, facturación y soporte postventa.",
  },
];

const Nosotros = () => {
  return (
    <main>
      <HeroSection>
        <Container>
          <Badge bg="warning" text="dark" className="mb-2 text-uppercase">
            Sobre la tienda
          </Badge>
          <h1 className="fw-bold display-6 mb-3">Nosotros</h1>
          <p className="lead text-light opacity-75 mb-0" style={{ maxWidth: "680px" }}>
            En <strong>Sonido Sur Audio</strong> somos músicos y técnicos apasionados por el
            sonido. Probamos y seleccionamos cada equipo para que encuentres herramientas
            reales para tu estudio, tu banda o tu proyecto audiovisual.
          </p>
        </Container>
      </HeroSection>

      <Container className="py-5">
        <div className="mb-4">
          <h2 className="fw-bold text-dark">Quiénes trabajan en la tienda</h2>
          <p className="text-muted">
            El equipo que está detrás de cada recomendación, prueba de sonido y envío.
          </p>
        </div>

        <Row xs={1} md={3} className="g-4">
          {equipo.map((persona) => (
            <Col key={persona.id}>
              <TeamCard>
                <AvatarBox>{persona.iniciales}</AvatarBox>
                <Card.Body className="d-flex flex-column">
                  <div className="mb-2">
                    <Badge bg="dark" text="light">
                      {persona.rol}
                    </Badge>
                  </div>
                  <Card.Title className="fw-bold text-dark mb-2">
                    {persona.nombre}
                  </Card.Title>
                  <Card.Text className="text-muted small flex-grow-1">
                    {persona.descripcion}
                  </Card.Text>
                </Card.Body>
              </TeamCard>
            </Col>
          ))}
        </Row>
      </Container>
    </main>
  );
};

export default Nosotros;