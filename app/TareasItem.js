"use client";

import Link from "next/link";
import { FaTrash, FaChevronRight } from "react-icons/fa";
import { useTareas } from "./TareasContext";

const coloresPrioridad = {
baja: "bg-emerald-100 text-emerald-800 border-emerald-300",
media: "bg-amber-100 text-amber-800 border-amber-300",
alta: "bg-rose-100 text-rose-800 border-rose-300",
};

export default function TareaItem({ tarea }) {
const { alternarTarea, eliminarTarea } = useTareas();

return (
<li className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
<div className="flex min-w-0 flex-1 items-center gap-3">
<input
type="checkbox"
checked={tarea.completada}
onChange={() => alternarTarea(tarea.id)}
className="h-4 w-4 cursor-pointer accent-blue-600"
/>

<Link
href={`/tarea/${tarea.id}`}
className={`truncate font-medium hover:underline ${
tarea.completada ? "line-through text-slate-400" : "text-slate-800"
}`}
>
{tarea.titulo}
</Link>

<span
className={`shrink-0 rounded-full border px-2 py-0.5 text-xs font-semibold capitalize ${
coloresPrioridad[tarea.prioridad] || coloresPrioridad.media
}`}
>
{tarea.prioridad}
</span>
</div>

<div className="flex items-center gap-2">
<Link
href={`/tarea/${tarea.id}`}
title="Ver detalle"
className="rounded p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
>
<FaChevronRight size={14} />
</Link>

<button
type="button"
onClick={() => eliminarTarea(tarea.id)}
title="Eliminar tarea"
className="rounded p-1.5 text-rose-600 hover:bg-rose-50"
>
<FaTrash size={14} />
</button>
</div>
</li>
);
}