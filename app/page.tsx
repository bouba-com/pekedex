"use client";

import { useState, useEffect } from "react";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import PokemonCard from "../components/PokemonCard";
import { Pokemon } from "../types";

export default function Home() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [recherche, setRecherche] = useState("");
  const [erreur, setErreur] = useState(false);

  // on récupère les 100 premiers pokémons quand la page s'ouvre
  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=100")
      .then((reponse) => reponse.json())
      .then((data) => {
        const liste: Pokemon[] = data.results.map(
          (p: { name: string }, index: number) => {
            return { id: index + 1, name: p.name };
          }
        );
        setPokemons(liste);
      })
      .catch(() => {
        setErreur(true);
      });
  }, []);

  // on garde seulement ceux qui correspondent à la recherche (nom ou numéro)
  const texte = recherche.toLowerCase().trim();
  const resultats = pokemons.filter((p) => {
    return p.name.includes(texte) || String(p.id) === texte;
  });

  return (
    <div>
      <Header />
      <SearchBar recherche={recherche} setRecherche={setRecherche} />

      {erreur && <p className="message">Erreur : impossible de charger les Pokémon.</p>}

      {!erreur && pokemons.length === 0 && <p className="message">Chargement...</p>}

      {pokemons.length > 0 && resultats.length === 0 && (
        <p className="message">Aucun Pokémon trouvé.</p>
      )}

      <div className="liste">
        {resultats.map((p) => (
          <PokemonCard key={p.id} pokemon={p} />
        ))}
      </div>
    </div>
  );
}
