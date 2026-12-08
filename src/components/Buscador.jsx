import { InputGroup, Form } from "react-bootstrap";
import { FaSearch } from "react-icons/fa";

const Buscador = ({ busqueda, setBusqueda }) => {
  return (
    <InputGroup className="mb-4">
      <InputGroup.Text className="bg-white">
        <FaSearch className="text-muted" />
      </InputGroup.Text>
      <Form.Control
        type="text"
        placeholder="Buscar por nombre o categoría..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        aria-label="Buscar productos"
      />
    </InputGroup>
  );
};

export default Buscador;