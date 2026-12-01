"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { FaArrowLeft } from "react-icons/fa";
import { useTareas } from "../../TareasContext";

const coloresPrioridad = {
baja: "bg-emerald-100 text-emerald-800 border-emerald-300",
media: "bg-amber-100 text-amber-800 border-amber-300",
alta: "bg-rose-100 text-rose-800 border-rose-300",
};

function DetalleTareaContenido() {
const params = useParams();
const { tareas, alternarTarea } = useTareas();
const [mounted, setMounted] = useState(false);

useEffect(() => {
setMounted(true);
}, []);

if (!mounted) {
return null;
}

const id = params?.id;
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
className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
>
<FaArrowLeft />
Volver a inicio
</Link>
</div>
</main>
);
}

return (
<main className="mx-auto max-w-xl px-4 py-12">
<Link
href="/"
className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
>
<FaArrowLeft />
Volver a inicio
</Link>

<div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
<div className="mb-4 flex items-center justify-between gap-4">
<span
className={`rounded-full border px-3 py-1 text-xs font-semibold capitalize ${
coloresPrioridad[tarea.prioridad] || coloresPrioridad.media
}`}
>
Prioridad {tarea.prioridad}
</span>

<span
className={`text-xs font-medium ${
tarea.completada ? "text-emerald-600" : "text-slate-500"
}`}
>
{tarea.completada ? "Completada" : "Pendiente"}
</span>
</div>

<h1 className="mb-3 text-2xl font-bold text-slate-900">
{tarea.titulo}
</h1>

<p className="mb-6 text-slate-600">
{tarea.descripcion || "Sin descripción adicional."}
</p>

<button
onClick={() => alternarTarea(tarea.id)}
className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
>
{tarea.completada ? "Marcar como pendiente" : "Marcar como completada"}
</button>
</div>
</main>
);
}

export default function DetalleTareaPage() {
return (
<Suspense fallback={null}>
<DetalleTareaContenido />
</Suspense>
);
}