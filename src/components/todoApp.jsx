// src/components/TodoApp.jsx
import React, { useState, useEffect, useMemo } from "react";

export default function TodoApp() {
    // estado para las tareas (array de objetos)
    const [tareas, setTareas] = useState([]);
    // estado para el input controlado
    const [texto, setTexto] = useState("");
    // 🔹 Bandera para saber si ya se cargaron las tareas del localStorage
    const [cargadas, setCargadas] = useState(false);

    // ---------------------------------------------------
    // 🧠 useEffect #1 → Cargar las tareas al montar el componente
    // ---------------------------------------------------
    useEffect(() => {
        const tareasGuardadas = localStorage.getItem("tareas");
        if (tareasGuardadas) {
            setTareas(JSON.parse(tareasGuardadas));
        }
        setCargadas(true); // marca que ya se hizo la carga inicial
    }, []);

    // ---------------------------------------------------
    // 💾 useEffect #2 → Guardar en localStorage cada vez que cambian las tareas
    // ---------------------------------------------------
    useEffect(() => {
        if (cargadas) {
            localStorage.setItem("tareas", JSON.stringify(tareas));
        }
    }, [tareas, cargadas]);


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
        const confirmar = window.confirm("¿Seguro que quieres eliminar esta tarea?");
        if (confirmar) {
            setTareas((prevTareas) => prevTareas.filter((t) => t.id !== id));
        }
    };

    // ✏️ Editar texto de una tarea
    const editarTarea = (id, nuevoTexto) => {
        setTareas((prevTareas) =>
            prevTareas.map((t) =>
                t.id === id ? { ...t, texto: nuevoTexto } : t
            )
        );
    };


    // 👇 Memoriza el número de tareas pendientes
    const pendientes = useMemo(() => {
        console.log("Recalculando tareas pendientes...");
        return tareas.filter((t) => !t.completada).length;
    }, [tareas]);

    return (
        <div style={{ maxWidth: "500px", margin: "2rem auto", textAlign: "center" }}>
            <h2>📝 Mi To-Do App</h2>

            {/* Formulario controlado */}
            <form onSubmit={agregarTarea}>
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

            {/* Contador de tareas */}
            <p style={{ marginTop: "1rem" }}>
                {pendientes === 0
                    ? "🎉 No tienes tareas pendientes"
                    : `Tareas pendientes: ${pendientes}`}
            </p>

            {/* Lista de tareas */}
            <ul style={{ listStyle: "none", padding: 0 }}>
                {[...tareas]
                    .sort((a, b) => a.completada - b.completada) // pendientes primero
                    .map((t) => (
                        <li
                            key={t.id}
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
                                    checked={t.completada}
                                    onChange={() => toggleTarea(t.id)}
                                />

                                {/* Campo editable con doble clic */}
                                {t.editando ? (
                                    <input
                                        type="text"
                                        value={t.texto}
                                        onChange={(e) => editarTarea(t.id, e.target.value)}
                                        onBlur={() =>
                                            setTareas((prev) =>
                                                prev.map((x) =>
                                                    x.id === t.id ? { ...x, editando: false } : x
                                                )
                                            )
                                        }
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter") {
                                                setTareas((prev) =>
                                                    prev.map((x) =>
                                                        x.id === t.id
                                                            ? { ...x, editando: false }
                                                            : x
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
                                            textDecoration: t.completada ? "line-through" : "none",
                                            color: t.completada ? "gray" : "black",
                                            cursor: "pointer",
                                        }}
                                        onDoubleClick={() =>
                                            setTareas((prev) =>
                                                prev.map((x) =>
                                                    x.id === t.id ? { ...x, editando: true } : x
                                                )
                                            )
                                        }
                                    >
                                        {t.texto}
                                    </span>
                                )}
                            </div>

                            {/* Botón de eliminar con confirmación */}
                            <button
                                onClick={() => {
                                    if (confirm("¿Seguro que deseas eliminar esta tarea?")) {
                                        eliminarTarea(t.id);
                                    }
                                }}
                                style={{
                                    marginLeft: "10px",
                                    background: "#ff5252",
                                    color: "black",
                                    fontWeight: "bold",
                                    fontSize: "1rem",
                                    border: "none",
                                    borderRadius: "4px",
                                    padding: "4px 8px",
                                    cursor: "pointer",
                                }}
                            >
                                X
                            </button>
                        </li>
                    ))}
            </ul>
        </div>
    );

}
