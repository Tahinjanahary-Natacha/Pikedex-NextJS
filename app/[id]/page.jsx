
'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';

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
      } catch (err) {
        setError('Impossible de trouver ce Pokémon.');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchPokemon();
    }
  }, [id]);

  if (loading) {
    return <p>Chargement du Pokémon...</p>;
  }

  if (error || !pokemon) {
    return (
      <main>
        <p>{error || 'Pokémon introuvable.'}</p>
        <button onClick={() => router.push('/')}>
          Retour à la Pokédex
        </button>
      </main>
    );
  }

  const image =
    pokemon.sprites.other?.['official-artwork']?.front_default ||
    pokemon.sprites.front_default;

  return (
    <main style={{ padding: '30px', textAlign: 'center' }}>
      <button onClick={() => router.push('/')}>
        ← Retour à la Pokédex
      </button>

      <h1>{pokemon.name.toUpperCase()}</h1>

      <p>#{String(pokemon.id).padStart(3, '0')}</p>

      {image && (
        <img
          src={image}
          alt={pokemon.name}
          width="250"
          height="250"
          style={{ objectFit: 'contain' }}
        />
      )}

      <h2>Types</h2>
      <p>
        {pokemon.types.map((item) => item.type.name).join(' / ')}
      </p>

      <h2>Informations</h2>
      <p>Taille : {pokemon.height / 10} m</p>
      <p>Poids : {pokemon.weight / 10} kg</p>

      <h2>Statistiques de base</h2>

      {pokemon.stats.map((stat) => (
        <p key={stat.stat.name}>
          {stat.stat.name} : {stat.base_stat}
        </p>
      ))}
    </main>
  );
}
