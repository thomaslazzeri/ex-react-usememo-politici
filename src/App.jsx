//Milestone 1

/* import { useState, useEffect } from "react";

export default function App() {
    const [politicians, setPoliticians] = useState([]);

    useEffect(() => {
        fetch("http://localhost:3333/politicians")
            .then((res) => res.json())
            .then((data) => {
                console.log("Dati ricevuti:", data);
                setPoliticians(data);
            })
            .catch((err) => console.error("Errore nel fetch:", err));
    }, []);

    return (
        <main className="container">
            <h1>Lista di Politici</h1>

            <section className="politicians-grid">
                {politicians.map((politician) => (
                    <article key={politician.id} className="card">
                        <img src={politician.image} alt={politician.name} />
                        <h2>{politician.name}</h2>
                        <p><strong>Posizione:</strong>{politician.position}</p>
                        <p>{politician.biography}</p>
                    </article>
                ))}
            </section>
        </main>
    );
}; */

//Milestone 2

import { useState, useEffect } from "react";

export default function App() {
    const [politicians, setPoliticians] = useState([]);

    useEffect(() => {
        fetch("http://localhost:3333/politicians")
            .then((res) => res.json())
            .then((data) => {
                console.log("Dati ricevuti:", data);
                setPoliticians(data);
            })
            .catch((err) => console.error("Errore nel fetch:", err));
    }, []);

    return (
        <main className="container">
            <h1>Lista di Politici</h1>

            <section className="politicians-grid">
                {politicians.map((politician) => (
                    <article key={politician.id} className="card">
                        <img src={politician.image} alt={politician.name} />
                        <h2>{politician.name}</h2>
                        <p><strong>Posizione:</strong>{politician.position}</p>
                        <p>{politician.biography}</p>
                    </article>
                ))}
            </section>
        </main>
    );
};