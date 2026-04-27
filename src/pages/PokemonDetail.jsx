import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

export default function PokemonDetail() {
    const { name } = useParams()
    const navigate = useNavigate()

    const [pokemon, setPokemon] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        setLoading(true)
        setError(null)

        fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
            .then((res) => {
                if (!res.ok) {
                    throw new Error('Pokémon not found')
                }
                return res.json()
            })
            .then((data) => {
                setPokemon(data)
                setLoading(false)
            })
            .catch((err) => {
                setError(err.message)
                setLoading(false)
            })
    }, [name])

    if (loading) {
        return <p className="status">Loading...</p>
    }

    if (error) {
        return <p className="status error">Error: {error}</p>
    }

    return (
        <div className="detail-page">
            <button className="back-btn" onClick={() => navigate(-1)}>
                ← Back
            </button>

            <div className="detail-card">
                <img
                    src={
                        pokemon.sprites.other['official-artwork'].front_default ||
                        pokemon.sprites.front_default
                    }
                    alt={pokemon.name}
                    className="detail-image"
                />

                <div className="detail-info">
                    <h2>
                        #{String(pokemon.id).padStart(3, '0')} {pokemon.name}
                    </h2>

                    <div className="detail-row">
                        <span>
                            <strong>Height:</strong> {pokemon.height / 10} m
                        </span>
                        <span>
                            <strong>Weight:</strong> {pokemon.weight / 10} kg
                        </span>
                    </div>

                    <div className="types">
                        {pokemon.types.map((t) => (
                            <span key={t.type.name} className={`type-badge type-${t.type.name}`}>
                                {t.type.name}
                            </span>
                        ))}
                    </div>

                    <h3>Abilities</h3>
                    <ul>
                        {pokemon.abilities.map((a) => (
                            <li key={a.ability.name}>
                                {a.ability.name}
                                {a.is_hidden ? ' (hidden)' : ''}
                            </li>
                        ))}
                    </ul>

                    <h3>Base Stats</h3>
                    <div className="stats">
                        {pokemon.stats.map((s) => (
                            <div key={s.stat.name} className="stat-row">
                                <span className="stat-name">{s.stat.name}</span>

                                <div className="stat-bar-bg">
                                    <div
                                        className="stat-bar"
                                        style={{ width: `${Math.min((s.base_stat / 255) * 100, 100)}%` }}
                                    />
                                </div>

                                <span className="stat-value">{s.base_stat}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}