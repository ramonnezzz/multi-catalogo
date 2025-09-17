import data from "../data/dados.json";
import Card from "../components/Card";
import type { Pessoa } from "../types";

export default function Pessoas() {
  const pessoas: Pessoa[] = data.pessoas;
  return (
    <div>
      <h2>Pessoas</h2>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {pessoas.map(pessoa => (
          <Card key={pessoa.id} item={pessoa} />
        ))}
      </div>
    </div>
  );
}