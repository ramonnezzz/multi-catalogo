import data from "../data/dados.json";
import Card from "../components/Card";
import type { Animal } from "../types";

export default function Animais() {
  const animais: Animal[] = data.animais;
  return (
    <div>
      <h2>Animais</h2>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {animais.map(animal => (
          <Card key={animal.id} item={animal} />
        ))}
      </div>
    </div>
  );
}