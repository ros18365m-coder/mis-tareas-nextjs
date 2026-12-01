"use client";

import { createContext, useContext, useState, useEffect } from "react";

const TareasContext = createContext();

const TAREAS_INICIALES = [
{
id: "1",
titulo: "Configurar proyecto Next.js",
descripcion: "Instalar dependencias, Tailwind CSS y react-icons.",
completada: true,
prioridad: "alta",
},
{
id: "2",
titulo: "Crear rutas dinámicas",
descripcion: "Implementar la vista de detalle en /tarea/[id].",
completada: false,
prioridad: "media",
},
];

export function TareasProvider({ children }) {
const [tareas, setTareas] = useState(TAREAS_INICIALES);

useEffect(() => {
const guardadas = localStorage.getItem("mis_tareas_next");
if (guardadas) {
try {
setTareas(JSON.parse(guardadas));
} catch {
setTareas(TAREAS_INICIALES);
}
}
}, []);

useEffect(() => {
localStorage.setItem("mis_tareas_next", JSON.stringify(tareas));
}, [tareas]);

const agregarTarea = (nuevaTarea) => {
if (!nuevaTarea?.titulo || !nuevaTarea.titulo.trim()) return false;

const tarea = {
id: Date.now().toString(),
completada: false,
prioridad: "media",
...nuevaTarea,
titulo: nuevaTarea.titulo.trim(),
};
setTareas((prev) => [tarea, ...prev]);
return true;
};
const toggleTarea = (id) => {
setTareas((prev) =>
prev.map((t) =>
t.id === id ? { ...t, completada: !t.completada } : t
)
);
};

const editarTarea = (id, datosActualizados) => {
setTareas((prev) =>
prev.map((t) => (t.id === id ? { ...t, ...datosActualizados } : t))
);
};

const eliminarTarea = (id) => {
setTareas((prev) => prev.filter((t) => t.id !== id));
};

return (
<TareasContext.Provider
value={{
tareas,
agregarTarea,
toggleTarea,
editarTarea,
eliminarTarea,
}}
>
{children}
</TareasContext.Provider>
);
}

export function useTareas() {
return useContext(TareasContext);
}