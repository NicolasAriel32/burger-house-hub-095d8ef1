import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { categorias, formatARS, productos } from "@/lib/burger-data";
import { Minus, Plus, Search, Store, ShoppingBag, Bike, Trash2, Percent, CreditCard } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/pos")({
  head: () => ({ meta: [{ title: "POS — Burger House" }] }),
  component: POS,
});

interface CartItem {
  id: number;
  nombre: string;
  precio: number;
  emoji: string;
  qty: number;
}

function POS() {
  const [cat, setCat] = useState("Todos");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<CartItem[]>([
    { id: 1, nombre: "Classic Cheese", precio: 7800, emoji: "🍔", qty: 2 },
    { id: 7, nombre: "Papas Clásicas", precio: 3500, emoji: "🍟", qty: 1 },
    { id: 10, nombre: "Coca-Cola 500ml", precio: 2200, emoji: "🥤", qty: 2 },
  ]);
  const [tipo, setTipo] = useState<"Local" | "Takeaway" | "Delivery">("Local");

  const filtered = useMemo(
    () =>
      productos.filter(
        (p) =>
          (cat === "Todos" || p.categoria === cat) &&
          p.nombre.toLowerCase().includes(query.toLowerCase()),
      ),
    [cat, query],
  );

  const add = (p: (typeof productos)[number]) =>
    setCart((c) => {
      const ex = c.find((i) => i.id === p.id);
      return ex
        ? c.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i))
        : [...c, { id: p.id, nombre: p.nombre, precio: p.precio, emoji: p.emoji, qty: 1 }];
    });
  const inc = (id: number) => setCart((c) => c.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)));
  const dec = (id: number) =>
    setCart((c) => c.flatMap((i) => (i.id === id ? (i.qty > 1 ? [{ ...i, qty: i.qty - 1 }] : []) : [i])));
  const remove = (id: number) => setCart((c) => c.filter((i) => i.id !== id));

  const subtotal = cart.reduce((s, i) => s + i.precio * i.qty, 0);
  const descuento = Math.round(subtotal * 0.1);
  const total = subtotal - descuento;

  return (
    <AppShell title="Punto de Venta" subtitle="Caja 1 · Turno tarde" noPadding>
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_420px] h-[calc(100vh-4rem)]">
        {/* Productos */}
        <div className="flex flex-col min-h-0 p-6 gap-4 overflow-hidden">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2 px-3 h-10 flex-1 min-w-[200px] max-w-md rounded-xl bg-card border border-border">
              <Search className="w-4 h-4 text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar producto…"
                className="bg-transparent outline-none text-sm flex-1"
              />
            </div>
            <div className="flex items-center bg-card border border-border rounded-xl p-1">
              {(["Local", "Takeaway", "Delivery"] as const).map((t) => {
                const Icon = t === "Local" ? Store : t === "Takeaway" ? ShoppingBag : Bike;
                return (
                  <button
                    key={t}
                    onClick={() => setTipo(t)}
                    className={cn(
                      "flex items-center gap-2 px-3 h-8 rounded-lg text-xs font-semibold transition",
                      tipo === t ? "bg-primary text-primary-foreground shadow-soft" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {t}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
            {categorias.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={cn(
                  "px-4 h-9 rounded-xl text-sm font-semibold whitespace-nowrap transition border",
                  cat === c
                    ? "bg-foreground text-background border-foreground"
                    : "bg-card border-border text-muted-foreground hover:text-foreground",
                )}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="overflow-y-auto -mx-1 px-1 pb-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {filtered.map((p) => (
                <button
                  key={p.id}
                  onClick={() => add(p)}
                  className="group bg-card border border-border rounded-2xl p-3 text-left hover:border-primary hover:shadow-glow transition"
                >
                  <div className={cn("aspect-square rounded-xl bg-gradient-to-br grid place-items-center text-5xl mb-3", p.color)}>
                    {p.emoji}
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                    {p.categoria}
                  </div>
                  <div className="font-semibold text-sm truncate">{p.nombre}</div>
                  <div className="mt-1 flex items-center justify-between">
                    <div className="font-display font-bold text-primary">{formatARS(p.precio)}</div>
                    <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary grid place-items-center group-hover:bg-primary group-hover:text-primary-foreground transition">
                      <Plus className="w-4 h-4" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Cart */}
        <aside className="border-t xl:border-t-0 xl:border-l border-border bg-card flex flex-col min-h-0">
          <div className="p-5 border-b border-border">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Ticket actual</div>
                <h3 className="font-display font-bold text-xl">Pedido #1292</h3>
              </div>
              <span className="text-xs font-semibold px-2 py-1 rounded-md bg-primary/10 text-primary">{tipo}</span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {cart.length === 0 ? (
              <div className="text-center text-sm text-muted-foreground py-12">Agregá productos al ticket</div>
            ) : (
              cart.map((i) => (
                <div key={i.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted/50 transition">
                  <div className="w-12 h-12 rounded-xl bg-muted grid place-items-center text-2xl shrink-0">{i.emoji}</div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm truncate">{i.nombre}</div>
                    <div className="text-xs text-muted-foreground">{formatARS(i.precio)} c/u</div>
                  </div>
                  <div className="flex items-center gap-1 bg-muted rounded-lg p-0.5">
                    <button onClick={() => dec(i.id)} className="w-6 h-6 grid place-items-center rounded-md hover:bg-card">
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-xs font-bold w-5 text-center">{i.qty}</span>
                    <button onClick={() => inc(i.id)} className="w-6 h-6 grid place-items-center rounded-md hover:bg-card">
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <div className="text-sm font-bold w-20 text-right tabular-nums">{formatARS(i.precio * i.qty)}</div>
                  <button onClick={() => remove(i.id)} className="text-muted-foreground hover:text-destructive">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="p-5 border-t border-border space-y-3 bg-muted/30">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-semibold tabular-nums">{formatARS(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground inline-flex items-center gap-1">
                <Percent className="w-3 h-3" /> Descuento (10%)
              </span>
              <span className="font-semibold text-success tabular-nums">-{formatARS(descuento)}</span>
            </div>
            <div className="h-px bg-border" />
            <div className="flex items-center justify-between">
              <span className="font-semibold">Total</span>
              <span className="font-display font-bold text-2xl text-primary tabular-nums">{formatARS(total)}</span>
            </div>
            <button className="w-full h-12 rounded-xl bg-primary text-primary-foreground font-bold flex items-center justify-center gap-2 shadow-glow hover:brightness-110 transition">
              <CreditCard className="w-4 h-4" />
              Cobrar {formatARS(total)}
            </button>
            <div className="grid grid-cols-2 gap-2">
              <button className="h-10 rounded-xl bg-card border border-border text-sm font-semibold hover:bg-muted">
                Guardar
              </button>
              <button className="h-10 rounded-xl bg-card border border-border text-sm font-semibold hover:bg-muted">
                Imprimir
              </button>
            </div>
          </div>
        </aside>
      </div>
    </AppShell>
  );
}
