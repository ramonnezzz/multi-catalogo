import { useFavorites } from "../context/FavoritesContext";
import Card from "../components/Card";

export default function Favoritos() {
  const { favorites } = useFavorites();
  return (
    <div>
      <h2>Favoritos</h2>
      {favorites.length === 0 && <p>Nenhum favorito ainda.</p>}
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {favorites.map(item => (
          <Card key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}