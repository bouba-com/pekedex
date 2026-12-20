type SearchBarProps = {
  recherche: string;
  setRecherche: (valeur: string) => void;
};

export default function SearchBar({ recherche, setRecherche }: SearchBarProps) {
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
