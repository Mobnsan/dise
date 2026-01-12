import React from "react";

export default function Voiture() {
  const myVoiture = {
    matricule: "19873X9",
    marque: "Toyota",
    chevaux: 8
  };

  return (
    <div>
      <h1 style={{ color: "green" }}>Information voiture</h1>
      <h4>
        Voiture matricule: <span>{myVoiture.matricule}</span>
      </h4>
      <h5>
        Marque: {myVoiture.marque} | Nombre de chevaux: {myVoiture.chevaux}
      </h5>
    </div>
  );
}

