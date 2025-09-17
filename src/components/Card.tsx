import type { DataItem } from "../types";
import { useFavorites } from "../context/FavoritesContext";

interface CardProps {
  item: DataItem;
}

export default function Card({ item }: CardProps) {
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  const handleFavorite = () => {
    if (isFavorite(item.id)) {
      removeFavorite(item.id);
    } else {
      addFavorite(item);
    }
  };

  return (
    <div style={{ border: "1px solid #444", borderRadius: 8, padding: 16, margin: 8, width: 300 }}>
      {"imagem" in item && <img src={item.imagem} alt={item.nome} width={300} height={200} />}
      {"capa" in item && <img src={item.capa} alt={item.titulo} width={300} height={200} />}
      {"foto" in item && <img src={item.foto} alt={item.nome} width={300} height={200} />}
      <h3>{"nome" in item ? item.nome : "titulo" in item ? item.titulo : ""}</h3>
      {"especie" in item && <p>Espécie: {item.especie}</p>}
      {"autor" in item && <p>Autor: {item.autor}</p>}
      {"ano" in item && <p>Ano: {item.ano}</p>}
      {"area" in item && <p>Área: {item.area}</p>}
      <button onClick={handleFavorite} style={{ marginTop: 8 }}>
        {isFavorite(item.id) ? "Remover dos Favoritos" : "Favoritar"}
      </button>
    </div>
  );
}