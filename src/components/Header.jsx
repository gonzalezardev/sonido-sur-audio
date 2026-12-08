import { Navbar, Nav, Container, Badge, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaMusic, FaUserCog, FaSignOutAlt, FaSignInAlt } from "react-icons/fa";
import styled from "styled-components";
import { useCarrito } from "../context/CarritoContext";
import { useAuth } from "../context/AuthContext";

const StyledNavbar = styled(Navbar)`
  background-color: #121212;
  border-bottom: 2px solid #0d6efd;
`;

const CartLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 6px;
  color: #ffffff;
  text-decoration: none;
  padding: 6px 12px;
  border-radius: 6px;
  background-color: #1f1f1f;
  transition: background-color 0.2s;

  &:hover {
    background-color: #2c2c2c;
    color: #0d6efd;
  }
`;

const Header = () => {
  const { totalItems } = useCarrito();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <StyledNavbar variant="dark" expand="lg" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center gap-2 fw-bold">
          <FaMusic className="text-primary" />
          Sonido Sur Audio
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar" />
        <Navbar.Collapse id="main-navbar">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Inicio</Nav.Link>
            <Nav.Link as={Link} to="/productos">Productos</Nav.Link>
            {user && (
              <Nav.Link as={Link} to="/gestion" className="d-flex align-items-center gap-1">
                <FaUserCog /> Gestión
              </Nav.Link>
            )}
          </Nav>

          <div className="d-flex align-items-center gap-3 mt-2 mt-lg-0">
            <CartLink to="/carrito" aria-label="Ir al carrito de compras">
              <FaShoppingCart size={18} />
              <Badge bg="primary" pill>{totalItems}</Badge>
            </CartLink>

            {user ? (
              <Button variant="outline-light" size="sm" onClick={handleLogout} className="d-flex align-items-center gap-1">
                <FaSignOutAlt /> Salir
              </Button>
            ) : (
              <Button as={Link} to="/login" variant="outline-primary" size="sm" className="d-flex align-items-center gap-1">
                <FaSignInAlt /> Ingresar
              </Button>
            )}
          </div>
        </Navbar.Collapse>
      </Container>
    </StyledNavbar>
  );
};

export default Header;