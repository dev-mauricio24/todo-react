// src/components/TodoForm.jsx
import React, { useState } from "react";

export default function TodoForm({ agregarTarea }) {
  const [texto, setTexto] = useState("");

  const manejarSubmit = (e) => {
    e.preventDefault();
    const limpio = texto.trim();
    if (!limpio) return;
    agregarTarea(limpio);
    setTexto("");
  };

  return (
    <form onSubmit={manejarSubmit}>
      <input
        type="text"
        placeholder="Escribe una tarea..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        style={{
          padding: "8px",
          width: "70%",
          marginRight: "8px",
        }}
      />
      <button type="submit">Agregar</button>
    </form>
  );
}
