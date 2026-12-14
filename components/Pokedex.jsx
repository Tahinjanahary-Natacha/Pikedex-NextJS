'use client';

import { useEffect, useState } from 'react';
import styles from './Pokedex.module.css';

export default function Pokedex() {
  const [pokemonList, setPokemonList] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPokemonList = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=100');
        if (!response.ok) throw new Error('Erreur lors du chargement de la liste.');
        const data = await response.json();

        const detailedData = await Promise.all(
          data.results.map(async (pokemon) => {
            const detailResponse = await fetch(pokemon.url);
            if (!detailResponse.ok) throw new Error('Erreur lors du chargement des détails.');
            return detailResponse.json();
          })
        );

        setPokemonList(detailedData);
      } catch (err) {
        setError('Impossible de charger les données des Pokémon. Vérifie ta connexion Internet.');
      } finally {
        setLoading(false);
      }
    };

    fetchPokemonList();
  }, []);

  const filteredPokemon = pokemonList.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(search.toLowerCase().trim())
  );

  const getPokemonImage = (pokemon) =>
    pokemon.sprites.other?.['official-artwork']?.front_default || pokemon.sprites.front_default;

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Pokédex Next.js</h1>
        <input
          className={styles.searchInput}
          type="search"
          placeholder="Rechercher un Pokémon..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          aria-label="Rechercher un Pokémon"
        />
      </header>

      {loading && <p className={styles.infoMessage}>Chargement des Pokémon...</p>}
      {error && <p className={styles.errorMessage}>{error}</p>}

      {!loading && !error && (
        <>
          {filteredPokemon.length === 0 ? (
            <p className={styles.infoMessage}>Aucun Pokémon ne correspond à ta recherche.</p>
          ) : (
            <div className={styles.grid}>
              {filteredPokemon.map((pokemon) => (
                <button
                  className={styles.card}
                  key={pokemon.id}
                  type="button"
                  onClick={() => setSelectedPokemon(pokemon)}
                  aria-label={`Voir les détails de ${pokemon.name}`}
                >
                  <span className={styles.id}>#{String(pokemon.id).padStart(3, '0')}</span>
                  <img className={styles.image} src={getPokemonImage(pokemon)} alt={pokemon.name} />
                  <h2 className={styles.name}>{pokemon.name}</h2>
                  <span className={styles.typesContainer}>
                    {pokemon.types.map((item) => (
                      <span className={styles.typeBadge} key={item.type.name}>
                        {item.type.name}
                      </span>
                    ))}
                  </span>
                </button>
              ))}
            </div>
          )}
        </>
      )}

      {selectedPokemon && (
        <div className={styles.modalOverlay} onClick={() => setSelectedPokemon(null)}>
          <section
            className={styles.modalContent}
            role="dialog"
            aria-modal="true"
            aria-labelledby="pokemon-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className={styles.closeButton}
              type="button"
              onClick={() => setSelectedPokemon(null)}
              aria-label="Fermer"
            >
              ✕
            </button>
            <img className={styles.modalImage} src={getPokemonImage(selectedPokemon)} alt={selectedPokemon.name} />
            <h2 className={styles.modalTitle} id="pokemon-title">
              {selectedPokemon.name.toUpperCase()}
            </h2>
            <div className={styles.modalDetails}>
              <p><strong>Taille :</strong> {selectedPokemon.height / 10} m</p>
              <p><strong>Poids :</strong> {selectedPokemon.weight / 10} kg</p>
            </div>
            <h3 className={styles.statsHeader}>Statistiques de base</h3>
            <div className={styles.statsGrid}>
              {selectedPokemon.stats.map((stat) => (
                <div className={styles.statRow} key={stat.stat.name}>
                  <span className={styles.statName}>{stat.stat.name}</span>
                  <span className={styles.statValue}>{stat.base_stat}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
