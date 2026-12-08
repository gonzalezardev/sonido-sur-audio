import { Pagination } from "react-bootstrap";

const Paginador = ({ paginaActual, totalPaginas, setPaginaActual }) => {
  if (totalPaginas <= 1) return null;

  const paginas = Array.from({ length: totalPaginas }, (_, i) => i + 1);

  return (
    <Pagination className="justify-content-center mt-4">
      <Pagination.Prev
        disabled={paginaActual === 1}
        onClick={() => setPaginaActual(paginaActual - 1)}
      />
      {paginas.map((num) => (
        <Pagination.Item
          key={num}
          active={num === paginaActual}
          onClick={() => setPaginaActual(num)}
        >
          {num}
        </Pagination.Item>
      ))}
      <Pagination.Next
        disabled={paginaActual === totalPaginas}
        onClick={() => setPaginaActual(paginaActual + 1)}
      />
    </Pagination>
  );
};

export default Paginador;