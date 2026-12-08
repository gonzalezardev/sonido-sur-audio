import { useState } from "react";
import { Container, Form, Button, Card, Alert } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FaUserPlus } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

const Registro = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const { registrar } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (password.length < 6) {
      return setError("La contraseña debe tener al menos 6 caracteres.");
    }
    setCargando(true);
    try {
      await registrar(email, password);
      navigate("/gestion");
    } catch {
      setError("No se pudo crear la cuenta. Verificá que el email sea válido o no esté en uso.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <Container className="d-flex justify-content-center">
      <Helmet>
        <title>Registro | Sonido Sur Audio</title>
      </Helmet>

      <Card className="p-4 shadow-sm w-100" style={{ maxWidth: "420px" }}>
        <h3 className="fw-bold mb-3 text-center">Crear Cuenta</h3>
        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="regEmail">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ejemplo@correo.com"
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="regPassword">
            <Form.Label>Contraseña (mínimo 6 caracteres)</Form.Label>
            <Form.Control
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="******"
            />
          </Form.Group>

          <Button
            type="submit"
            variant="success"
            className="w-100 d-flex align-items-center justify-content-center gap-2"
            disabled={cargando}
          >
            <FaUserPlus /> {cargando ? "Registrando..." : "Registrarme"}
          </Button>
        </Form>

        <div className="text-center mt-3 small">
          ¿Ya tenés cuenta? <Link to="/login">Iniciá sesión</Link>
        </div>
      </Card>
    </Container>
  );
};

export default Registro;