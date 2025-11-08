// src/components/TodoApp.jsx
import React, { useState, useEffect } from "react";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";

export default function TodoApp() {
  const [tareas, setTareas] = useState([]);
  const [cargadas, setCargadas] = useState(false);

  // Cargar desde localStorage al iniciar
  useEffect(() => {
    const guardadas = localStorage.getItem("tareas");
    if (guardadas) setTareas(JSON.parse(guardadas));
    setCargadas(true);
  }, []);

  // Guardar en localStorage cada vez que cambian
  useEffect(() => {
    if (cargadas) {
      localStorage.setItem("tareas", JSON.stringify(tareas));
    }
  }, [tareas, cargadas]);

  const agregarTarea = (texto) => {
    const nueva = { id: Date.now(), texto, completada: false };
    setTareas((prev) => [...prev, nueva]);
  };

  const toggleTarea = (id) => {
    setTareas((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completada: !t.completada } : t
      )
    );
  };

  const eliminarTarea = (id) => {
    setTareas((prev) => prev.filter((t) => t.id !== id));
  };

  const editarTarea = (id, nuevoTexto) => {
    setTareas((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, texto: nuevoTexto } : t
      )
    );
  };

  const pendientes = tareas.filter((t) => !t.completada).length;

  return (
    <div style={{ maxWidth: "500px", margin: "2rem auto", textAlign: "center" }}>
      <h2>📝 Mi To-Do App</h2>

      {/* Formulario controlado */}
      <TodoForm agregarTarea={agregarTarea} />

      <p style={{ marginTop: "1rem" }}>
        {pendientes === 0
          ? "🎉 No tienes tareas pendientes"
          : `Tareas pendientes: ${pendientes}`}
      </p>

      <TodoList
        tareas={tareas}
        toggleTarea={toggleTarea}
        eliminarTarea={eliminarTarea}
        editarTarea={editarTarea}
        setTareas={setTareas}
      />
    </div>
  );
}
