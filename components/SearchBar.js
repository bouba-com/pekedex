export default function SearchBar({ recherche, setRecherche }) {
  return (
    <div className="recherche">
      <input
        type="text"
        placeholder="Rechercher un Pokémon "
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />
    </div>
  );
}
