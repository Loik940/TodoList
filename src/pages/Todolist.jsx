import { useState } from "react";
import AddTaches from "../components/ajouttaches";
function TodoList() {
    const [taches, setTaches] = useState([]);
    const [filtre, setFiltre] = useState("Toutes"); // filtre simple
    const ajouterTache = (texte) => {
        setTaches((anciennestaches) => [
            {
                id: Date.now(),
                texte: texte,
                terminee: false
            },
            ...anciennestaches
        ]);
    };

  // Supprimer une tâche
  const supprimerTache = (id) => {
    setTaches(taches.filter((t) => t.id !== id));
  };

  // Marquer comme terminée / active
  const toggleTerminee = (id) => {
    setTaches(
      taches.map((t) =>
        t.id === id ? { ...t, terminee: !t.terminee } : t
      )
    );
  };

  // Filtrer les tâches
  let tachesAffichees = taches;
  if (filtre === "Actives") {
    tachesAffichees = taches.filter((t) => !t.terminee);
  } else if (filtre === "Terminees") {
    tachesAffichees = taches.filter((t) => t.terminee);
  }
    return (
        <div style={{ maxWidth: "500px", margin: "50px auto", fontFamily: "Arial, sans-serif" }}>
           
            <h1 style={{ textAlign: "center", color: "#333", marginBottom: "20px" }}>Ma Todolist</h1>

            <AddTaches ajouterTache={ajouterTache} />

{/* Filtre des tâches */}

      <select value={filtre} onChange={(e) => setFiltre(e.target.value)} style={{
    padding: "6px 10px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    marginBottom: "20px",
    cursor: "pointer",
    fontSize: "16px"
  }}>
        <option value="Toutes">Toutes</option>
        <option value="Actives">Actives</option>
        <option value="Terminees">Terminées</option>
      </select>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {tachesAffichees.map((t) => (
          <li key={t.id}
          style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "8px",
        borderBottom: "1px solid #ddd",
      }}>
            <span style={{ textDecoration: t.terminee ? "line-through" : "none" }}>
              {t.texte}
            </span>

            {/* Terminé */}

            <button onClick={() => toggleTerminee(t.id)}
             title="Marquer comme terminée"
                 style={{
            marginRight: "5px",
            background: "#4CAF50",
            color: "white",
            border: "none",
            padding: "5px 8px",
            cursor: "pointer",
            borderRadius: "3px",
          }}>Terminé</button>


         {/* Supprimer */}

            <button onClick={() => supprimerTache(t.id)}
             title="Supprimer cette tâche"
                style={{
            background: "#f44336",
            color: "white",
            border: "none",
            padding: "5px 8px",
            cursor: "pointer",
            borderRadius: "3px",
          }}>Supprimer</button>
          </li>
        ))}
      </ul>

{/* Compteur de tâches restantes */}
      <p style={{ marginTop: "15px", fontWeight: "bold", color: "#555" }}>Tâches restantes : {taches.filter((t) => !t.terminee).length}</p>
        </div>
    );
}

export default TodoList;