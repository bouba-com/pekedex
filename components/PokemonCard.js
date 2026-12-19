"use client";

import { useState } from "react";


const typesFr = {
  normal: "Normal", fire: "Feu", water: "Eau", electric: "Électrik",
  grass: "Plante", ice: "Glace", fighting: "Combat", poison: "Poison",
  ground: "Sol", flying: "Vol", psychic: "Psy", bug: "Insecte",
  rock: "Roche", ghost: "Spectre", dragon: "Dragon", dark: "Ténèbres",
  steel: "Acier", fairy: "Fée",
};

const couleurs = {
  normal: "#9a9a8a", fire: "#e8622c", water: "#3b82d6", electric: "#e6b800",
  grass: "#4aa34b", ice: "#5fc0c8", fighting: "#b5382f", poison: "#9546a6",
  ground: "#b8914a", flying: "#7d8fd8", psychic: "#e0508a", bug: "#8aa31f",
  rock: "#a08c52", ghost: "#5e4f93", dragon: "#5a3fd1", dark: "#5a4a42",
  steel: "#7f93a3", fairy: "#e08ac2",
};

const nomsStats = {
  hp: "PV",
  attack: "Attaque",
  defense: "Défense",
  speed: "Vitesse",
};

export default function PokemonCard({ pokemon }) {
  const [ouvert, setOuvert] = useState(false);
  const [infos, setInfos] = useState(null);
  const [erreur, setErreur] = useState(false);

  const image = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`;

  
  const nom = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);

  // quand on clique sur la carte
  function ouvrir() {
    setOuvert(true);

    // on charge les infos seulement la première fois
    if (infos === null) {
      fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon.id}`)
        .then((reponse) => reponse.json())
        .then((data) => {
          const stats = data.stats
            .filter((s) => nomsStats[s.stat.name])
            .map((s) => {
              return { nom: nomsStats[s.stat.name], valeur: s.base_stat };
            });

          setInfos({
            types: data.types.map((t) => t.type.name),
            taille: data.height / 10,
            poids: data.weight / 10,
            stats: stats,
          });
        })
        .catch(() => {
          setErreur(true);
        });
    }
  }

  function fermer() {
    setOuvert(false);
  }

 
  const couleur = infos ? couleurs[infos.types[0]] : "#d62f3a";

  return (
    <div className="carte">
      <button className="carte-bouton" onClick={ouvrir}>
        <p className="numero">N° {pokemon.id}</p>
        <img src={image} alt={nom} width="120" height="120" />
        <h2>{nom}</h2>
      </button>

      {ouvert && (
        <div className="fond" onClick={fermer}>
          {}
          <div className="grande-carte" onClick={(e) => e.stopPropagation()}>
            <div className="haut" style={{ backgroundColor: couleur }}>
              <button className="fermer" onClick={fermer}>
                ✕
              </button>
              <img className="grande-image" src={image} alt={nom} />
            </div>

            <div className="bas">
              <p className="numero">N° {pokemon.id}</p>
              <h2>{nom}</h2>

              

              {infos && (
                <div>
                  <div>
                    {infos.types.map((t) => (
                      <span
                        key={t}
                        className="type"
                        style={{ backgroundColor: couleurs[t] }}
                      >
                        {typesFr[t] || t}
                      </span>
                    ))}
                  </div>

                  <div className="mesures">
                    <div className="mesure">
                      <span>Taille</span>
                      <strong>{infos.taille} m</strong>
                    </div>
                    <div className="mesure">
                      <span>Poids</span>
                      <strong>{infos.poids} kg</strong>
                    </div>
                  </div>

                  {infos.stats.map((s) => (
                    <div key={s.nom} className="stat">
                      <span className="stat-nom">{s.nom}</span>
                      <div className="barre">
                        <div
                          style={{
                            width: Math.min(s.valeur, 150) / 150 * 100 + "%",
                            backgroundColor: couleur,
                          }}
                        ></div>
                      </div>
                      <span className="stat-valeur">{s.valeur}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
