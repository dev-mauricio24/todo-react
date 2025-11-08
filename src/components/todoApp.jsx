// src/components/TodoApp.jsx
import React, { useState, useMemo } from "react";

export default function TodoApp() {
    // estado para las tareas (array de objetos)
    const [tareas, setTareas] = useState([]);
    // estado para el input controlado
    const [texto, setTexto] = useState("");

    // función que crea y agrega una nueva tarea
    const agregarTarea = (e) => {
        e.preventDefault();                // evita que el form haga refresh
        const textoLimpio = texto.trim();  // quitar espacios al inicio/fin
        if (!textoLimpio) return;          // no agregar strings vacíos

        const nuevaTarea = {
            id: Date.now(),                  // id simple y único (para este ejercicio)
            texto: textoLimpio,
            completada: false,
        };

        // actualizamos el estado (inmutable): copiamos y añadimos la nueva tarea
        setTareas((prev) => [...prev, nuevaTarea]);

        // reseteamos el input
        setTexto("");
    };

    // ✅ NUEVA FUNCIÓN: cambia el estado completada
    const toggleTarea = (id) => {
        setTareas((prevTareas) =>
            prevTareas.map((t) =>
                t.id === id ? { ...t, completada: !t.completada } : t
            )
        );
    };

    const eliminarTarea = (id) => {
        setTareas((prevTareas) => prevTareas.filter((t) => t.id !== id));
    };

    // 👇 Memoriza el número de tareas pendientes
    const pendientes = useMemo(() => {
        console.log("Recalculando tareas pendientes...");
        return tareas.filter((t) => !t.completada).length;
    }, [tareas]);

    return (
        <div>
            <form onSubmit={agregarTarea}>
                <input
                    type="text"
                    placeholder="Escribe una tarea..."
                    value={texto}                 // input controlado: value proviene del estado
                    onChange={(e) => setTexto(e.target.value)} // actualizamos el estado
                />
                <button type="submit">Agregar</button>
            </form>

            <ul>
                {tareas.map((t) => (
                    <li key={t.id}>
                        {/* casilla para marcar como completada */}
                        <input
                            type="checkbox"
                            checked={t.completada}
                            onChange={() => toggleTarea(t.id)}
                        />

                        {/* texto dinámico: tachado si está completada */}
                        <span
                            style={{
                                textDecoration: t.completada ? "line-through" : "none",
                                color: t.completada ? "gray" : "black",
                            }}
                        >
                            {t.texto}
                        </span>
                        {/* botón eliminar */}
                        <button onClick={() => eliminarTarea(t.id)}>❌</button>
                    </li>
                ))}
            </ul>
            {/* Contador de tareas pendientes */}
            <div style={{ marginTop: "1rem", fontWeight: "bold" }}>
                {tareas.length === 0
                    ? "No tienes tareas pendientes 💤"
                    : `Tienes ${pendientes} tareas pendientes`}
            </div>
        </div>
    );
}
