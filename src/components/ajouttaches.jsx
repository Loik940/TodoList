import { useState } from "react";

function AddTaches({ ajouterTache }) {
    const [texte, setTexte] = useState("");
  const handleAjouter = (e) => {
        e.preventDefault();           // empêche le rechargement de la page
        if (texte.trim() === "") return; // ne rien faire si vide
        ajouterTache(texte);          // ajoute la tâche
        setTexte("");                 // vide l'input
    };

    return (
        <form onSubmit={handleAjouter} style={{ display: "flex", justifyContent: "center", marginBottom: "20px" }}>
            <input type="text"
            placeholder="Ajouter une tâche"
             value={texte} 
             onChange={(e) => setTexte(e.target.value)}
              style={{
          padding: "8px",
          width: "70%",
          marginRight: "10px",
          border: "1px solid #ccc",
          borderRadius: "4px",
          fontSize: "16px"
        }} />

             <button type="submit"
             title="Ajouter une tâche"
              style={{
          padding: "8px 16px",
          backgroundColor: "Blue",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          fontSize: "16px"
        }}>Ajouter</button>

        </form>
    );
}

export default AddTaches;