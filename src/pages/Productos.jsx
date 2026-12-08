import { Container } from "react-bootstrap";
import { Helmet } from "react-helmet-async";
import ItemListContainer from "../components/ItemListContainer";

const Productos = () => {
  return (
    <Container>
      <Helmet>
        <title>Catálogo | Sonido Sur Audio</title>
        <meta
          name="description"
          content="Explorá nuestro catálogo de teclados, interfaces, micrófonos y monitores."
        />
      </Helmet>

      <h2 className="fw-bold mb-4">Catálogo de Productos</h2>
      <ItemListContainer />
    </Container>
  );
};

export default Productos;