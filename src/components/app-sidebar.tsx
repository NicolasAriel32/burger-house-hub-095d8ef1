import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  ShoppingCart,
  ClipboardList,
  UtensilsCrossed,
  Package,
  LayoutGrid,
  BarChart3,
  Settings,
  LogOut,
  Beef,
} from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/pos", label: "Punto de Venta", icon: ShoppingCart },
  { to: "/pedidos", label: "Pedidos", icon: ClipboardList, badge: 8 },
  { to: "/menu", label: "Menú", icon: UtensilsCrossed },
  { to: "/inventario", label: "Inventario", icon: Package, badge: 3, badgeTone: "warning" as const },
  { to: "/mesas", label: "Mesas", icon: LayoutGrid },
  { to: "/reportes", label: "Reportes", icon: BarChart3 },
];

export function AppSidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <aside className="hidden lg:flex w-64 shrink-0 flex-col bg-sidebar text-sidebar-foreground border-r border-sidebar-border">
      <div className="flex items-center gap-3 px-6 h-16 border-b border-sidebar-border">
        <div className="grid place-items-center w-9 h-9 rounded-xl bg-primary text-primary-foreground shadow-glow">
          <Beef className="w-5 h-5" />
        </div>
        <div className="leading-tight">
          <div className="font-display font-bold text-base text-white">Burger House</div>
          <div className="text-[10px] uppercase tracking-widest text-sidebar-foreground/60">Admin Suite</div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
        <div className="px-3 py-2 text-[10px] font-semibold uppercase tracking-widest text-sidebar-foreground/40">
          General
        </div>
        {nav.map((item) => {
          const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                active
                  ? "bg-primary text-primary-foreground shadow-glow"
                  : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-white",
              )}
            >
              <Icon className="w-[18px] h-[18px] shrink-0" />
              <span className="flex-1 truncate">{item.label}</span>
              {item.badge && (
                <span
                  className={cn(
                    "text-[10px] font-bold px-1.5 py-0.5 rounded-md min-w-[18px] text-center",
                    item.badgeTone === "warning"
                      ? "bg-warning text-warning-foreground"
                      : active
                        ? "bg-white/20 text-white"
                        : "bg-primary text-primary-foreground",
                  )}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-sidebar-border space-y-1">
        <Link
          to="/"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-white"
        >
          <Settings className="w-[18px] h-[18px]" />
          Configuración
        </Link>
        <Link
          to="/login"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-white"
        >
          <LogOut className="w-[18px] h-[18px]" />
          Cerrar sesión
        </Link>
      </div>
    </aside>
  );
}
