"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { FaArrowLeft } from "react-icons/fa";
import { useTareas } from "../../TareasContext";

const coloresPrioridad = {
baja: "bg-emerald-100 text-emerald-800 border-emerald-300",
media: "bg-amber-100 text-amber-800 border-amber-300",
alta: "bg-rose-100 text-rose-800 border-rose-300",
};

export default function DetalleTareaPage() {
const { id } = useParams();
const { tareas, alternarTarea } = useTareas();

const tarea = tareas.find((t) => String(t.id) === String(id));

if (!tarea) {
return (
<main className="mx-auto max-w-xl px-4 py-12">
<div className="rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm">
<h1 className="mb-2 text-xl font-bold text-slate-900">
Tarea no encontrada
</h1>
<p className="mb-6 text-sm text-slate-600">
Es posible que se haya eliminado o que hayas recargado la página.
</p>
<Link
href="/"
className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
>
<FaArrowLeft size={13} />
Volver
</Link>
</div>
</main>
);
}

return (
<main className="mx-auto max-w-xl px-4 py-12">
<div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
<div className="mb-4 flex items-center justify-between gap-2">
<span
className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${
coloresPrioridad[tarea.prioridad] || coloresPrioridad.media
}`}
>
Prioridad {tarea.prioridad}
</span>

<span
className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
tarea.completada
? "bg-emerald-100 text-emerald-800"
: "bg-amber-100 text-amber-800"
}`}
>
{tarea.completada ? "Hecha" : "Pendiente"}
</span>
</div>

<h1
className={`mb-4 text-2xl font-bold ${
tarea.completada ? "line-through text-slate-400" : "text-slate-900"
}`}
>
{tarea.titulo}
</h1>

<p className="mb-6 text-sm text-slate-600">
<strong className="text-slate-800">Creada el:</strong> {tarea.creadaEn}
</p>

<div className="flex flex-wrap items-center gap-3">
<Link
href="/"
className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
>
<FaArrowLeft size={13} />
Volver
</Link>

<button
type="button"
onClick={() => alternarTarea(tarea.id)}
className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
>
Marcar como {tarea.completada ? "pendiente" : "hecha"}
</button>
</div>
</div>
</main>
);
}