import { createFileRoute, Link } from "@tanstack/react-router";
import { Beef, Lock, Mail, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Ingresar — Burger House" }] }),
  component: Login,
});

function Login() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background">
      <div className="flex items-center justify-center p-8">
        <div className="w-full max-w-sm space-y-8">
          <div>
            <div className="inline-flex items-center gap-3 mb-8">
              <div className="grid place-items-center w-11 h-11 rounded-2xl bg-primary text-primary-foreground shadow-glow">
                <Beef className="w-5 h-5" />
              </div>
              <div className="leading-tight">
                <div className="font-display font-bold text-lg">Burger House</div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Admin Suite</div>
              </div>
            </div>
            <h1 className="font-display font-bold text-3xl tracking-tight">Bienvenido de vuelta 👋</h1>
            <p className="text-sm text-muted-foreground mt-2">
              Ingresá a tu cuenta para gestionar la operación del local.
            </p>
          </div>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <label className="block">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Email</span>
              <div className="mt-1.5 flex items-center gap-2 px-3 h-12 rounded-xl bg-card border border-border focus-within:border-primary transition">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <input
                  type="email"
                  defaultValue="martin@burgerhouse.com.ar"
                  className="bg-transparent outline-none text-sm flex-1"
                />
              </div>
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Contraseña</span>
              <div className="mt-1.5 flex items-center gap-2 px-3 h-12 rounded-xl bg-card border border-border focus-within:border-primary transition">
                <Lock className="w-4 h-4 text-muted-foreground" />
                <input type="password" defaultValue="••••••••" className="bg-transparent outline-none text-sm flex-1" />
              </div>
            </label>

            <div className="flex items-center justify-between text-sm">
              <label className="inline-flex items-center gap-2 text-muted-foreground cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded accent-primary" />
                Recordarme
              </label>
              <a className="text-primary font-semibold hover:underline" href="#">
                Olvidé mi contraseña
              </a>
            </div>

            <Link
              to="/"
              className="w-full h-12 rounded-xl bg-primary text-primary-foreground font-bold flex items-center justify-center gap-2 shadow-glow hover:brightness-110 transition"
            >
              Ingresar al panel <ArrowRight className="w-4 h-4" />
            </Link>
          </form>

          <p className="text-xs text-center text-muted-foreground">
            ¿Necesitás una cuenta? Contactá al administrador de tu sucursal.
          </p>
        </div>
      </div>

      <div className="hidden lg:block relative bg-sidebar overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-transparent to-amber-500/20" />
        <div className="absolute inset-0 grid place-items-center p-12">
          <div className="text-center space-y-6 text-white max-w-md">
            <div className="text-[160px] leading-none">🍔</div>
            <h2 className="font-display font-bold text-4xl tracking-tight">
              Toda tu operación, <span className="text-primary">en un solo lugar.</span>
            </h2>
            <p className="text-white/70">
              POS, cocina, inventario, mesas y reportes en tiempo real. Diseñado para que tu equipo sea más rápido en cada
              servicio.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
              <Stat label="Pedidos / mes" value="12.4k" />
              <Stat label="Sucursales" value="3" />
              <Stat label="Uptime" value="99.9%" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="font-display font-bold text-2xl text-white">{value}</div>
      <div className="text-[11px] uppercase tracking-wider text-white/50">{label}</div>
    </div>
  );
}
