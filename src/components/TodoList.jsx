// src/components/TodoList.jsx
import React from "react";
import TodoItem from "./TodoItem";

export default function TodoList({
  tareas,
  toggleTarea,
  eliminarTarea,
  editarTarea,
  setTareas,
}) {
  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {[...tareas]
        .sort((a, b) => a.completada - b.completada)
        .map((t) => (
          <TodoItem
            key={t.id}
            tarea={t}
            toggleTarea={toggleTarea}
            eliminarTarea={eliminarTarea}
            editarTarea={editarTarea}
            setTareas={setTareas}
          />
        ))}
    </ul>
  );
}
