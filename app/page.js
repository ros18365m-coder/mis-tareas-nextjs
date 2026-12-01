"use client";

import { useState } from "react";
import { FaPlus } from "react-icons/fa";
import { useTareas } from "./TareasContext";
import TareaItem from "./TareasItem";
export default function HomePage() {
const { tareas, agregarTarea } = useTareas();
const [titulo, setTitulo] = useState("");
const [prioridad, setPrioridad] = useState("media");
const [filtro, setFiltro] = useState("todas");
const [error, setError] = useState("");

function handleSubmit(e) {
e.preventDefault();
const ok = agregarTarea({ titulo: titulo.trim(), prioridad });
if (!ok) {
setError("Escribe una tarea antes de agregar.");
return;
}
setError("");
setTitulo("");
setPrioridad("media");
}

const pendientesCount = tareas.filter((t) => !t.completada).length;

const tareasFiltradas = tareas.filter((t) => {
if (filtro === "pendientes") return !t.completada;
if (filtro === "hechas") return t.completada;
return true;
});

return (
<main className="mx-auto max-w-2xl px-4 py-10">
<h1 className="mb-6 text-3xl font-bold text-slate-900">Mis Tareas</h1>

<form
onSubmit={handleSubmit}
className="mb-6 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row"
>
<input
type="text"
value={titulo}
onChange={(e) => {
setTitulo(e.target.value);
if (error) setError("");
}}
placeholder="Nueva tarea..."
className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
/>

<select
value={prioridad}
onChange={(e) => setPrioridad(e.target.value)}
className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
>
<option value="baja">Prioridad baja</option>
<option value="media">Prioridad media</option>
<option value="alta">Prioridad alta</option>
</select>

<button
type="submit"
className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
>
<FaPlus size={13} />
Agregar
</button>
</form>

{error && (
<p className="mb-4 text-sm font-medium text-rose-600">{error}</p>
)}

<div className="mb-4 flex flex-wrap items-center justify-between gap-3">
<p className="text-sm font-medium text-slate-600">
{pendientesCount} pendientes de {tareas.length}
</p>

<div className="flex gap-2">
{["todas", "pendientes", "hechas"].map((estado) => (
<button
key={estado}
type="button"
onClick={() => setFiltro(estado)}
className={`rounded-lg px-3 py-1 text-xs font-semibold capitalize ${
filtro === estado
? "bg-slate-900 text-white"
: "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
}`}
>
{estado}
</button>
))}
</div>
</div>

{tareasFiltradas.length === 0 ? (
<p className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
No hay tareas para mostrar en esta vista.
</p>
) : (
<ul className="space-y-2.5">
{tareasFiltradas.map((tarea) => (
<TareaItem key={tarea.id} tarea={tarea} />
))}
</ul>
)}
</main>
);
}