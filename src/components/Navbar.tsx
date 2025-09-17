import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ margin: "2rem", textAlign: "center" }}>
      <Link to="/animais">Animais</Link> |{" "}
      <Link to="/livros">Livros</Link> |{" "}
      <Link to="/pessoas">Pessoas</Link> |{" "}
      <Link to="/favoritos">Favoritos</Link>
    </nav>
  );
}