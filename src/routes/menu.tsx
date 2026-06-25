import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { productos, formatARS, categorias } from "@/lib/burger-data";
import { Plus, Pencil, Trash2, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

export const Route = createFileRoute("/menu")({
  head: () => ({ meta: [{ title: "Menú — Burger House" }] }),
  component: Menu,
});

function Menu() {
  const [cat, setCat] = useState("Todos");
  const filtered = productos.filter((p) => cat === "Todos" || p.categoria === cat);

  return (
    <AppShell title="Menú & Productos" subtitle="Gestioná tu carta digital y precios">
      <div className="max-w-[1400px] mx-auto space-y-5">
        <div className="flex flex-wrap items-center gap-3 justify-between">
          <div className="flex items-center gap-2 px-3 h-10 w-full sm:w-80 rounded-xl bg-card border border-border">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input placeholder="Buscar producto…" className="bg-transparent outline-none text-sm flex-1" />
          </div>
          <button className="inline-flex items-center gap-2 px-4 h-10 bg-primary text-primary-foreground rounded-xl font-semibold shadow-glow hover:brightness-110">
            <Plus className="w-4 h-4" /> Nuevo producto
          </button>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          {categorias.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={cn(
                "px-4 h-9 rounded-xl text-sm font-semibold whitespace-nowrap border",
                cat === c
                  ? "bg-foreground text-background border-foreground"
                  : "bg-card border-border text-muted-foreground hover:text-foreground",
              )}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="bg-card border border-border rounded-2xl shadow-soft overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground bg-muted/50">
                  <th className="px-5 py-3 font-semibold">Producto</th>
                  <th className="px-5 py-3 font-semibold">Categoría</th>
                  <th className="px-5 py-3 font-semibold text-right">Precio</th>
                  <th className="px-5 py-3 font-semibold text-right">Stock</th>
                  <th className="px-5 py-3 font-semibold">Estado</th>
                  <th className="px-5 py-3 font-semibold text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((p) => (
                  <tr key={p.id} className="hover:bg-muted/40 transition">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className={cn("w-11 h-11 rounded-xl bg-gradient-to-br grid place-items-center text-2xl shrink-0", p.color)}>
                          {p.emoji}
                        </div>
                        <div>
                          <div className="font-semibold">{p.nombre}</div>
                          <div className="text-xs text-muted-foreground font-mono">SKU-{1000 + p.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <span className="inline-block text-xs font-semibold px-2 py-1 rounded-md bg-accent text-accent-foreground">
                        {p.categoria}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right font-bold tabular-nums">{formatARS(p.precio)}</td>
                    <td className="px-5 py-3 text-right tabular-nums">{p.stock}</td>
                    <td className="px-5 py-3">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 text-xs font-semibold px-2 py-1 rounded-md",
                          p.activo ? "bg-success/15 text-success" : "bg-muted text-muted-foreground",
                        )}
                      >
                        <span className={cn("w-1.5 h-1.5 rounded-full", p.activo ? "bg-success" : "bg-muted-foreground")} />
                        {p.activo ? "Activo" : "Inactivo"}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <button className="w-8 h-8 grid place-items-center rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground">
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button className="w-8 h-8 grid place-items-center rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
