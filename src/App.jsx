import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CarritoProvider } from "./context/CarritoContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Productos from "./pages/Productos";
import DetalleProducto from "./pages/DetalleProducto";
import Nosotros from "./pages/Nosotros";
import Gestion from "./pages/Gestion";
import Carrito from "./pages/Carrito";

function App() {
  return (
    <CarritoProvider>
      <BrowserRouter>
        <div className="d-flex flex-column min-vh-100 bg-light">
          <Navbar />
          <div className="flex-grow-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/productos" element={<Productos />} />
              <Route path="/producto/:id" element={<DetalleProducto />} />
              <Route path="/nosotros" element={<Nosotros />} />
              <Route path="/gestion" element={<Gestion />} />
              <Route path="/carrito" element={<Carrito />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </BrowserRouter>
    </CarritoProvider>
  );
}

export default App;