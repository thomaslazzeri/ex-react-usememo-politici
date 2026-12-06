//Milestone 1

/* import './App.css';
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
}; */

//Milestone 2

/* import './App.css';
import { useState, useEffect, useMemo } from "react";

export default function App() {
    const [politicians, setPoliticians] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetch("http://localhost:3333/politicians")
            .then((res) => res.json())
            .then((data) => {
                console.log("Dati ricevuti:", data);
                setPoliticians(data);
            })
            .catch((err) => console.error("Errore nel fetch:", err));
    }, []);

    const filteredPoliticians = useMemo(() => {
        return politicians.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()) ||
            p.biography.toLowerCase().includes(search.toLowerCase())
        );
    }, [politicians, search]);

    return (
        <main className="container">
            <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <h1>Lista di Politici</h1>

            <section className="politicians-grid">
                {filteredPoliticians.map((politician) => (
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

//Milestone 3
import './App.css';
import { useState, useEffect, useMemo, memo } from "react";

const Card = memo(({ politician }) => {
    console.log("render card", politician.name);

    return (
        <article className="card">
            <img src={politician.image} alt={politician.name} />
            <h2>{politician.name}</h2>
            <p><strong>Posizione:</strong>{politician.position}</p>
            <p>{politician.biography}</p>
        </article>
    );
});

export default function App() {
    const [politicians, setPoliticians] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetch("http://localhost:3333/politicians")
            .then((res) => res.json())
            .then((data) => {
                console.log("Dati ricevuti:", data);
                setPoliticians(data);
            })
            .catch((err) => console.error("Errore nel fetch:", err));
    }, []);

    const filteredPoliticians = useMemo(() => {
        return politicians.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()) ||
            p.biography.toLowerCase().includes(search.toLowerCase())
        );
    }, [politicians, search]);

    return (
        <main className="container">
            <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <h1>Lista di Politici</h1>

            <section className="politicians-grid">
                {filteredPoliticians.map((politician) => (
                    <Card key={politician.id} politician={politician} />
                ))}
            </section>
        </main>
    );
};