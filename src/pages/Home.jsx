import { Container, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FaHeadphones, FaArrowRight } from "react-icons/fa";
import styled from "styled-components";

const HeroSection = styled.section`
  background: linear-gradient(135deg, #121212 0%, #1e2a3a 100%);
  color: #ffffff;
  padding: 4rem 2rem;
  border-radius: 12px;
  text-align: center;
`;

const Home = () => {
  return (
    <Container>
      <Helmet>
        <title>Inicio | Sonido Sur Audio</title>
        <meta
          name="description"
          content="Tienda de equipamiento profesional para home studio, grabación y sonido en vivo."
        />
      </Helmet>

      <HeroSection>
        <FaHeadphones size={48} className="text-primary mb-3" />
        <h1 className="display-5 fw-bold mb-3">Bienvenido a Sonido Sur Audio</h1>
        <p className="lead text-light opacity-75 mx-auto mb-4" style={{ maxWidth: "600px" }}>
          Controladores MIDI, interfaces de audio, micrófonos y monitores de estudio
          para llevar tus producciones al siguiente nivel.
        </p>
        <Button
          as={Link}
          to="/productos"
          variant="primary"
          size="lg"
          className="d-inline-flex align-items-center gap-2"
        >
          Ver catálogo <FaArrowRight />
        </Button>
      </HeroSection>
    </Container>
  );
};

export default Home;