import { Container, Row, Col, Card } from "react-bootstrap";
import styled from "styled-components";

const StyledFooter = styled.footer`
  background-color: #121212;
  color: #e0e0e0;
  padding: 2.5rem 0 1.5rem;
  margin-top: auto;
  border-top: 1px solid #2a2a2a;
`;

const TeamCard = styled(Card)`
  background-color: #1e1e1e;
  color: #ffffff;
  border: 1px solid #333;
  height: 100%;
`;

const equipo = [
  { nombre: "Alejandro González", rol: "Fundador & Especialista en Audio", desc: "Técnico en sonido y desarrollador web." },
  { nombre: "Martín López", rol: "Asesor de Instrumentos", desc: "Especialista en sintetizadores y controladores MIDI." },
  { nombre: "Sofía Fernández", rol: "Soporte & Logística", desc: "Atención al cliente y envíos a todo el país." }
];

const Footer = () => {
  return (
    <StyledFooter>
      <Container>
        <Row className="mb-4">
          <Col md={4} className="mb-3 mb-md-0">
            <h5 className="text-primary fw-bold">Sonido Sur Audio</h5>
            <p className="small text-secondary mb-1">
              Equipamiento profesional para home studio, grabación y sonido en vivo.
            </p>
            <p className="small text-secondary mb-0">
              Buenos Aires, Argentina · contacto@sonidosur.com
            </p>
          </Col>

          <Col md={8}>
            <Row className="g-3">
              {equipo.map((persona, idx) => (
                <Col key={idx} xs={12} sm={4}>
                  <TeamCard>
                    <Card.Body className="p-3">
                      <Card.Title className="fs-6 fw-bold mb-1">{persona.nombre}</Card.Title>
                      <Card.Subtitle className="small text-primary mb-2">{persona.rol}</Card.Subtitle>
                      <Card.Text className="small text-secondary mb-0">{persona.desc}</Card.Text>
                    </Card.Body>
                  </TeamCard>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>

        <div className="text-center small text-secondary pt-3 border-top border-secondary border-opacity-25">
          © {new Date().getFullYear()} Sonido Sur Audio — Proyecto Final React JS
        </div>
      </Container>
    </StyledFooter>
  );
};

export default Footer;