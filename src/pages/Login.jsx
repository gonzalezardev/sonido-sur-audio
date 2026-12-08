import { useState } from "react";
import { Container, Form, Button, Card, Alert } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FaSignInAlt } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setCargando(true);
    try {
      await login(email, password);
      navigate("/gestion");
    } catch {
      setError("Credenciales incorrectas. Verificá tu email y contraseña.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <Container className="d-flex justify-content-center">
      <Helmet>
        <title>Iniciar Sesión | Sonido Sur Audio</title>
      </Helmet>

      <Card className="p-4 shadow-sm w-100" style={{ maxWidth: "420px" }}>
        <h3 className="fw-bold mb-3 text-center">Iniciar Sesión</h3>
        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="loginEmail">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ejemplo@correo.com"
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="loginPassword">
            <Form.Label>Contraseña</Form.Label>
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
            variant="primary"
            className="w-100 d-flex align-items-center justify-content-center gap-2"
            disabled={cargando}
          >
            <FaSignInAlt /> {cargando ? "Ingresando..." : "Ingresar"}
          </Button>
        </Form>

        <div className="text-center mt-3 small">
          ¿No tenés cuenta? <Link to="/registro">Registrate acá</Link>
        </div>
      </Card>
    </Container>
  );
};

export default Login;