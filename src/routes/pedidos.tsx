import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { kanbanPedidos } from "@/lib/burger-data";
import { Clock, Store, ShoppingBag, Bike, ChevronRight, Filter } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/pedidos")({
  head: () => ({ meta: [{ title: "Pedidos — Burger House" }] }),
  component: Pedidos,
});

const columnasMeta = [
  { key: "Pendiente", color: "bg-muted-foreground", tint: "bg-muted/60", border: "border-border" },
  { key: "En preparación", color: "bg-warning", tint: "bg-warning/10", border: "border-warning/30" },
  { key: "Listo", color: "bg-info", tint: "bg-info/10", border: "border-info/30" },
  { key: "Entregado", color: "bg-success", tint: "bg-success/10", border: "border-success/30" },
] as const;

function Pedidos() {
  return (
    <AppShell title="Cocina · Kanban de pedidos" subtitle="Arrastrá entre columnas para actualizar el estado">
      <div className="max-w-[1600px] mx-auto">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2 text-sm">
            <button className="inline-flex items-center gap-2 px-3 h-9 rounded-lg bg-card border border-border text-sm font-medium">
              <Filter className="w-3.5 h-3.5" /> Todos los tipos
            </button>
            <button className="inline-flex items-center gap-2 px-3 h-9 rounded-lg bg-card border border-border text-sm font-medium">
              Hoy
            </button>
          </div>
          <div className="text-sm text-muted-foreground">
            Tiempo promedio:{" "}
            <span className="font-bold text-foreground">12 min</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {columnasMeta.map((col) => {
            const items = kanbanPedidos[col.key as keyof typeof kanbanPedidos];
            return (
              <div key={col.key} className={cn("rounded-2xl border p-3 flex flex-col gap-3", col.tint, col.border)}>
                <div className="flex items-center justify-between px-2 pt-1">
                  <div className="flex items-center gap-2">
                    <span className={cn("w-2 h-2 rounded-full", col.color)} />
                    <h3 className="font-display font-bold">{col.key}</h3>
                    <span className="text-xs font-semibold bg-card px-2 py-0.5 rounded-md text-muted-foreground">
                      {items.length}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  {items.map((p) => {
                    const Icon = p.tipo === "Local" ? Store : p.tipo === "Takeaway" ? ShoppingBag : Bike;
                    const tiempoColor =
                      p.tiempo > 15 ? "text-destructive" : p.tiempo > 8 ? "text-warning-foreground" : "text-success";
                    return (
                      <article
                        key={p.id}
                        className="bg-card rounded-xl p-4 shadow-soft hover:shadow-md transition border border-border cursor-grab"
                      >
                        <header className="flex items-center justify-between mb-2">
                          <span className="font-mono text-xs font-bold text-muted-foreground">{p.id}</span>
                          <span className={cn("inline-flex items-center gap-1 text-xs font-bold tabular-nums", tiempoColor)}>
                            <Clock className="w-3 h-3" />
                            {p.tiempo} min
                          </span>
                        </header>
                        <div className="flex items-center gap-2 mb-3">
                          <div className="w-7 h-7 rounded-lg bg-muted grid place-items-center">
                            <Icon className="w-3.5 h-3.5 text-muted-foreground" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm font-bold truncate">{p.cliente}</div>
                            <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                              {p.tipo}
                            </div>
                          </div>
                        </div>
                        <ul className="space-y-1 mb-3">
                          {p.items.map((it, i) => (
                            <li key={i} className="text-xs flex items-start gap-2">
                              <span className="w-1 h-1 rounded-full bg-primary mt-1.5 shrink-0" />
                              <span className="text-foreground/80">{it}</span>
                            </li>
                          ))}
                        </ul>
                        <button className="w-full inline-flex items-center justify-between text-xs font-bold text-primary bg-primary/10 hover:bg-primary hover:text-primary-foreground rounded-lg px-3 py-2 transition">
                          Avanzar estado
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
