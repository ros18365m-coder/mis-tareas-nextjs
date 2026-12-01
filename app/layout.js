import "./globals.css";
import { TareasProvider } from "./TareasContext";

export const metadata = {
title: "Mis Tareas",
description: "Gestor de tareas con Next.js y Tailwind CSS",
};

export default function RootLayout({ children }) {
return (
<html lang="es">
<body className="min-h-screen bg-slate-100 text-slate-900">
<TareasProvider>{children}</TareasProvider>
</body>
</html>
);
}