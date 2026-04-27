export default function About() {
    return (
        <div className="about-page">
            <h1>About This App</h1>

            <p>
                This Pokédex app was built with React, Vite, and React Router.
                Pokémon data is fetched from the free{' '}
                <a href="https://pokeapi.co" target="_blank" rel="noreferrer">
                    PokéAPI
                </a>.
            </p>

            <h2>Features</h2>
            <ul>
                <li>Browse Pokémon with pagination</li>
                <li>Click a Pokémon to see detailed information</li>
                <li>View types, stats, abilities, height, weight, and image</li>
                <li>Navigate between multiple pages using React Router</li>
            </ul>

            <h2>Tech Stack</h2>
            <ul>
                <li>React</li>
                <li>Vite</li>
                <li>React Router with createHashRouter</li>
                <li>PokéAPI</li>
            </ul>
        </div>
    )
}