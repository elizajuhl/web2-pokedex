import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const LIMIT = 20

export default function Pokedex() {
    const [pokemon, setPokemon] = useState([])
    const [offset, setOffset] = useState(0)
    const [total, setTotal] = useState(0)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const navigate = useNavigate()

    useEffect(() => {
        setLoading(true)
        setError(null)

        fetch(`https://pokeapi.co/api/v2/pokemon?limit=${LIMIT}&offset=${offset}`)
            .then((res) => {
                if (!res.ok) {
                    throw new Error('Failed to fetch Pokémon')
                }
                return res.json()
            })
            .then((data) => {
                setTotal(data.count)

                return Promise.all(
                    data.results.map((p) =>
                        fetch(p.url).then((response) => response.json())
                    )
                )
            })
            .then((details) => {
                setPokemon(details)
                setLoading(false)
            })
            .catch((err) => {
                setError(err.message)
                setLoading(false)
            })
    }, [offset])

    if (loading) {
        return <p className="status">Loading Pokémon...</p>
    }

    if (error) {
        return <p className="status error">Error: {error}</p>
    }

    return (
        <div>
            <h1>Pokédex</h1>

            <div className="pokemon-grid">
                {pokemon.map((p) => (
                    <div
                        key={p.id}
                        className="pokemon-card"
                        onClick={() => navigate(`/pokemon/${p.name}`)}
                    >
                        <img src={p.sprites.front_default} alt={p.name} />
                        <p className="pokemon-id">#{String(p.id).padStart(3, '0')}</p>
                        <p className="pokemon-name">{p.name}</p>
                    </div>
                ))}
            </div>

            <div className="pagination">
                <button
                    onClick={() => setOffset((currentOffset) => currentOffset - LIMIT)}
                    disabled={offset === 0}
                >
                    ← Previous
                </button>

                <span>
                    {offset + 1}–{Math.min(offset + LIMIT, total)} of {total}
                </span>

                <button
                    onClick={() => setOffset((currentOffset) => currentOffset + LIMIT)}
                    disabled={offset + LIMIT >= total}
                >
                    Next →
                </button>
            </div>
        </div>
    )
}