
'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import styles from './PokemonDetail.module.css';

export default function PokemonDetailPage() {
  const { id } = useParams();
  const router = useRouter();

  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(
          `https://pokeapi.co/api/v2/pokemon/${id}`
        );

        if (!response.ok) {
          throw new Error('Pokémon introuvable.');
        }

        const data = await response.json();
        setPokemon(data);
      } catch {
        setError('Impossible de trouver ce Pokémon.');
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchPokemon();
  }, [id]);

  if (loading) {
    return (
      <main className={styles.message}>
        Chargement du Pokémon...
      </main>
    );
  }

  if (error || !pokemon) {
    return (
      <main className={styles.message}>
        <p className={styles.error}>
          {error || 'Pokémon introuvable.'}
        </p>
        <button
          className={styles.backButton}
          onClick={() => router.push('/')}
        >
          ← Retour à la Pokédex
        </button>
      </main>
    );
  }

  const image =
    pokemon.sprites.other?.['official-artwork']?.front_default ||
    pokemon.sprites.front_default;


const typeColors = {
  normal: '#A8A878',
  fire: '#F08030',
  water: '#6890F0',
  electric: '#F8D030',
  grass: '#78C850',
  ice: '#98D8D8',
  fighting: '#C03028',
  poison: '#A040A0',
  ground: '#E0C068',
  flying: '#A890F0',
  psychic: '#F85888',
  bug: '#A8B820',
  rock: '#B8A038',
  ghost: '#705898',
  dragon: '#7038F8',
  dark: '#705848',
  steel: '#B8B8D0',
  fairy: '#EE99AC',
};

const primaryColor = typeColors[pokemon.types[0].type.name] || '#30a7d7';
const previousPokemon = Number(id) > 1 ? Number(id) - 1 : null;
const nextPokemon = Number(id) + 1;


  return (
    <main className={styles.container}>
      <button
        className={styles.backButton}
        onClick={() => router.push('/')}
      >
        ← Retour à la Pokédex
      </button>

      <div className={styles.navigation}>
        {previousPokemon && (
            <button
                className={styles.navigationButton}
                onClick={() => router.push(`/${previousPokemon}`)}
            >
                ← Pokémon précédent
            </button>
        )}

  <button
    className={styles.navigationButton}
    onClick={() => router.push(`/${nextPokemon}`)}
  >
    Pokémon suivant →
  </button>
</div>

      <section className={styles.content}>
        <p className={styles.number}>
          #{String(pokemon.id).padStart(3, '0')}
        </p>

        <h1 className={styles.name}>{pokemon.name}</h1>

        {image && (
          <img
            className={styles.image}
            src={image}
            alt={pokemon.name}
          />
        )}

        <div className={styles.types}>
          {pokemon.types.map((item) => (
            <span
                className={styles.typeBadge}
                key={item.type.name}
                style={{
                    backgroundColor: typeColors[item.type.name] || '#30a7d7',
                }}
            >
                {item.type.name}
            </span>
          ))}
        </div>

        <h2 className={styles.sectionTitle}>
          Informations générales
        </h2>

        <div className={styles.information}>
          <div className={styles.infoCard}>
            <strong>Taille</strong>
            {pokemon.height / 10} m
          </div>

          <div className={styles.infoCard}>
            <strong>Poids</strong>
            {pokemon.weight / 10} kg
          </div>
        </div>

        <h2 className={styles.sectionTitle}>
          Statistiques de base
        </h2>

        <div className={styles.stats}>
          {pokemon.stats.map((stat) => (
            <div className={styles.statRow} key={stat.stat.name}>
              <span className={styles.statName}>
                {stat.stat.name.replace('-', ' ')}
              </span>

              <div className={styles.statBar}>
                <div
                  className={styles.statProgress}
                  style={{
                    width: `${Math.min(
                        (stat.base_stat / 255) * 100,
                        100
                    )}%`,
                    backgroundColor: primaryColor,
                }}
                />
              </div>

              <span className={styles.statValue}>
                {stat.base_stat}
              </span>
            </div>
          ))}
        </div>
      </section>
              <h2 className={styles.sectionTitle}>
          Capacités du Pokémon
        </h2>

        <div className={styles.abilities}>
          {pokemon.abilities.map((item) => (
            <span className={styles.abilityBadge} key={item.ability.name}>
              {item.ability.name.replace('-', ' ')}
            </span>
          ))}
        </div>

        <h2 className={styles.sectionTitle}>
          Quelques attaques
        </h2>

        <div className={styles.movesGrid}>
          {pokemon.moves.slice(0, 12).map((item) => (
            <span className={styles.moveItem} key={item.move.name}>
              {item.move.name.replace('-', ' ')}
            </span>
          ))}
        </div>
    </main>
  );
}
