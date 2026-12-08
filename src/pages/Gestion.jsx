import { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Table,
  Modal,
  Spinner,
  Alert
} from "react-bootstrap";
import { Helmet } from "react-helmet-async";
import { FaPlus, FaEdit, FaTrash, FaSave, FaTimes } from "react-icons/fa";
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc
} from "firebase/firestore";
import { db } from "../firebase/config";

const estadoInicial = {
  nombre: "",
  precio: "",
  categoria: "",
  stock: "",
  imagen: "",
  descripcion: ""
};

const Gestion = () => {
  const [productos, setProductos] = useState([]);
  const [formData, setFormData] = useState(estadoInicial);
  const [productoAEditar, setProductoAEditar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [exito, setExito] = useState("");

  // Modal de confirmación para eliminar
  const [showModal, setShowModal] = useState(false);
  const [productoAEliminar, setProductoAEliminar] = useState(null);

  const cargarProductos = async () => {
    try {
      setLoading(true);
      setError("");
      const snap = await getDocs(collection(db, "productos"));
      const lista = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setProductos(lista);
    } catch {
      setError("Error al conectar con Firebase Firestore. Verificá tu configuración.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validarFormulario = () => {
    if (!formData.nombre.trim()) return "El nombre es obligatorio.";
    if (Number(formData.precio) <= 0 || isNaN(Number(formData.precio))) {
      return "El precio debe ser mayor a 0.";
    }
    if (!formData.categoria.trim()) return "La categoría es obligatoria.";
    if (Number(formData.stock) < 0 || isNaN(Number(formData.stock))) {
      return "El stock no puede ser negativo.";
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setExito("");

    const errorValidacion = validarFormulario();
    if (errorValidacion) return setError(errorValidacion);

    const payload = {
      nombre: formData.nombre.trim(),
      precio: Number(formData.precio),
      categoria: formData.categoria.trim(),
      stock: Number(formData.stock) || 0,
      imagen:
        formData.imagen.trim() ||
        "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=600&q=80",
      descripcion: formData.descripcion.trim()
    };

    try {
      if (productoAEditar) {
        await updateDoc(doc(db, "productos", productoAEditar), payload);
        setExito("Producto actualizado correctamente.");
        setProductoAEditar(null);
      } else {
        await addDoc(collection(db, "productos"), payload);
        setExito("Producto agregado correctamente.");
      }
      setFormData(estadoInicial);
      cargarProductos();
    } catch {
      setError("Ocurrió un error al guardar el producto en Firebase.");
    }
  };

  const iniciarEdicion = (prod) => {
    setProductoAEditar(prod.id);
    setFormData({
      nombre: prod.nombre || "",
      precio: prod.precio || "",
      categoria: prod.categoria || "",
      stock: prod.stock || 0,
      imagen: prod.imagen || "",
      descripcion: prod.descripcion || ""
    });
    setError("");
    setExito("");
  };

  const cancelarEdicion = () => {
    setProductoAEditar(null);
    setFormData(estadoInicial);
  };

  const confirmarEliminacion = (prod) => {
    setProductoAEliminar(prod);
    setShowModal(true);
  };

  const handleEliminar = async () => {
    if (!productoAEliminar) return;
    try {
      await deleteDoc(doc(db, "productos", productoAEliminar.id));
      setExito(`Producto "${productoAEliminar.nombre}" eliminado.`);
      setShowModal(false);
      setProductoAEliminar(null);
      cargarProductos();
    } catch {
      setError("No se pudo eliminar el producto.");
      setShowModal(false);
    }
  };
localStorage.removeItem("sonido_sur_productos_v1");
  return (
    <Container>
      <Helmet>
        <title>Gestión de Productos | Sonido Sur Audio</title>
      </Helmet>

      <h2 className="fw-bold mb-4">Panel de Gestión (CRUD)</h2>

      {error && <Alert variant="danger">{error}</Alert>}
      {exito && <Alert variant="success">{exito}</Alert>}

      <Row className="g-4">
        <Col lg={4}>
          <Form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow-sm">
            <h5 className="fw-bold mb-3">
              {productoAEditar ? "Editar Producto" : "Nuevo Producto"}
            </h5>

            <Form.Group className="mb-2">
              <Form.Label>Nombre *</Form.Label>
              <Form.Control
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                placeholder="Ej: Controlador MIDI"
              />
            </Form.Group>

            <Row>
              <Col>
                <Form.Group className="mb-2">
                  <Form.Label>Precio *</Form.Label>
                  <Form.Control
                    type="number"
                    name="precio"
                    value={formData.precio}
                    onChange={handleChange}
                    placeholder="150000"
                  />
                </Form.Group>
              </Col>
              <Col>
                <Form.Group className="mb-2">
                  <Form.Label>Stock</Form.Label>
                  <Form.Control
                    type="number"
                    name="stock"
                    value={formData.stock}
                    onChange={handleChange}
                    placeholder="10"
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-2">
              <Form.Label>Categoría *</Form.Label>
              <Form.Control
                name="categoria"
                value={formData.categoria}
                onChange={handleChange}
                placeholder="Teclados, Micrófonos..."
              />
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>URL de Imagen</Form.Label>
              <Form.Control
                name="imagen"
                value={formData.imagen}
                onChange={handleChange}
                placeholder="https://..."
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Descripción</Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                name="descripcion"
                value={formData.descripcion}
                onChange={handleChange}
              />
            </Form.Group>

            <div className="d-flex gap-2">
              <Button type="submit" variant="primary" className="flex-grow-1 d-flex align-items-center justify-content-center gap-2">
                {productoAEditar ? <><FaSave /> Guardar</> : <><FaPlus /> Agregar</>}
              </Button>
              {productoAEditar && (
                <Button variant="outline-secondary" onClick={cancelarEdicion}>
                  <FaTimes />
                </Button>
              )}
            </div>
          </Form>
        </Col>

        <Col lg={8}>
          <div className="bg-white p-4 rounded shadow-sm">
            <h5 className="fw-bold mb-3">Productos en Firestore</h5>

            {loading ? (
              <div className="text-center my-4">
                <Spinner animation="border" variant="primary" />
              </div>
            ) : productos.length === 0 ? (
              <Alert variant="info">
                No hay productos cargados en Firestore todavía. Agregá uno desde el formulario.
              </Alert>
            ) : (
              <Table responsive hover className="align-middle">
                <thead>
                  <tr>
                    <th>Nombre</th>
                    <th>Categoría</th>
                    <th>Precio</th>
                    <th>Stock</th>
                    <th className="text-end">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {productos.map((prod) => (
                    <tr key={prod.id}>
                      <td className="fw-semibold">{prod.nombre}</td>
                      <td>{prod.categoria}</td>
                      <td>${Number(prod.precio).toLocaleString("es-AR")}</td>
                      <td>{prod.stock}</td>
                      <td className="text-end">
                        <Button
                          variant="outline-primary"
                          size="sm"
                          className="me-2"
                          onClick={() => iniciarEdicion(prod)}
                          aria-label={`Editar ${prod.nombre}`}
                        >
                          <FaEdit />
                        </Button>
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => confirmarEliminacion(prod)}
                          aria-label={`Eliminar ${prod.nombre}`}
                        >
                          <FaTrash />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            )}
          </div>
        </Col>
      </Row>

      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirmar eliminación</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          ¿Estás seguro de que querés eliminar{" "}
          <strong>{productoAEliminar?.nombre}</strong>? Esta acción no se puede deshacer.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancelar
          </Button>
          <Button variant="danger" onClick={handleEliminar}>
            Eliminar
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Gestion;