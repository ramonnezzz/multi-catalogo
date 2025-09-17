import data from "../data/dados.json";
import Card from "../components/Card";
import type { Livro } from "../types";

export default function Livros() {
  const livros: Livro[] = data.livros;
  return (
    <div>
      <h2>Livros</h2>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {livros.map(livro => (
          <Card key={livro.id} item={livro} />
        ))}
      </div>
    </div>
  );
}