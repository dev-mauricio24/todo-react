// src/components/TodoItem.jsx
import React from "react";

export default function TodoItem({
  tarea,
  toggleTarea,
  eliminarTarea,
  editarTarea,
  setTareas,
}) {
  return (
    <li
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        margin: "0.5rem 0",
        backgroundColor: "#f8f8f8",
        padding: "8px 12px",
        borderRadius: "6px",
      }}
    >
      <div style={{ flex: 1, textAlign: "left" }}>
        <input
          type="checkbox"
          checked={tarea.completada}
          onChange={() => toggleTarea(tarea.id)}
        />

        {tarea.editando ? (
          <input
            type="text"
            value={tarea.texto}
            onChange={(e) => editarTarea(tarea.id, e.target.value)}
            onBlur={() =>
              setTareas((prev) =>
                prev.map((x) =>
                  x.id === tarea.id ? { ...x, editando: false } : x
                )
              )
            }
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                setTareas((prev) =>
                  prev.map((x) =>
                    x.id === tarea.id ? { ...x, editando: false } : x
                  )
                );
              }
            }}
            autoFocus
            style={{
              marginLeft: "8px",
              padding: "4px",
              borderRadius: "4px",
              border: "1px solid #ccc",
            }}
          />
        ) : (
          <span
            style={{
              marginLeft: "8px",
              textDecoration: tarea.completada ? "line-through" : "none",
              color: tarea.completada ? "gray" : "black",
              cursor: "pointer",
            }}
            onDoubleClick={() =>
              setTareas((prev) =>
                prev.map((x) =>
                  x.id === tarea.id ? { ...x, editando: true } : x
                )
              )
            }
          >
            {tarea.texto}
          </span>
        )}
      </div>

      <button
        onClick={() => {
          if (confirm("¿Seguro que deseas eliminar esta tarea?")) {
            eliminarTarea(tarea.id);
          }
        }}
        style={{
          marginLeft: "10px",
          background: "#ff5252",
          color: "white",
          border: "none",
          borderRadius: "4px",
          padding: "4px 8px",
          cursor: "pointer",
        }}
      >
        ❌
      </button>
    </li>
  );
}
