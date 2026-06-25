// Sample data en español, precios en pesos argentinos
export const productos = [
  { id: 1, nombre: "Classic Cheese", categoria: "Hamburguesas", precio: 7800, emoji: "🍔", color: "from-amber-400 to-orange-500", stock: 42, activo: true },
  { id: 2, nombre: "BBQ Bacon", categoria: "Hamburguesas", precio: 9200, emoji: "🥓", color: "from-orange-500 to-red-600", stock: 28, activo: true },
  { id: 3, nombre: "Doble Smash", categoria: "Hamburguesas", precio: 10500, emoji: "🍔", color: "from-red-500 to-rose-600", stock: 35, activo: true },
  { id: 4, nombre: "Veggie Deluxe", categoria: "Hamburguesas", precio: 8400, emoji: "🥬", color: "from-green-500 to-emerald-600", stock: 18, activo: true },
  { id: 5, nombre: "Pollo Crispy", categoria: "Hamburguesas", precio: 8600, emoji: "🍗", color: "from-yellow-500 to-amber-600", stock: 22, activo: true },
  { id: 6, nombre: "Mexicana Picante", categoria: "Hamburguesas", precio: 9400, emoji: "🌶️", color: "from-red-600 to-orange-600", stock: 15, activo: true },
  { id: 7, nombre: "Papas Clásicas", categoria: "Papas", precio: 3500, emoji: "🍟", color: "from-yellow-400 to-amber-500", stock: 80, activo: true },
  { id: 8, nombre: "Papas Cheddar", categoria: "Papas", precio: 4800, emoji: "🧀", color: "from-orange-400 to-yellow-600", stock: 45, activo: true },
  { id: 9, nombre: "Papas Rústicas", categoria: "Papas", precio: 4200, emoji: "🥔", color: "from-amber-500 to-orange-600", stock: 60, activo: true },
  { id: 10, nombre: "Coca-Cola 500ml", categoria: "Bebidas", precio: 2200, emoji: "🥤", color: "from-red-500 to-red-700", stock: 120, activo: true },
  { id: 11, nombre: "Sprite 500ml", categoria: "Bebidas", precio: 2200, emoji: "🥤", color: "from-green-400 to-emerald-600", stock: 95, activo: true },
  { id: 12, nombre: "Cerveza Artesanal", categoria: "Bebidas", precio: 3800, emoji: "🍺", color: "from-amber-500 to-yellow-700", stock: 40, activo: true },
  { id: 13, nombre: "Combo Classic", categoria: "Combos", precio: 12500, emoji: "🍱", color: "from-orange-500 to-red-600", stock: 50, activo: true },
  { id: 14, nombre: "Combo Doble", categoria: "Combos", precio: 15800, emoji: "🥡", color: "from-red-500 to-rose-700", stock: 38, activo: true },
  { id: 15, nombre: "Brownie con Helado", categoria: "Postres", precio: 4500, emoji: "🍫", color: "from-amber-700 to-stone-700", stock: 25, activo: true },
  { id: 16, nombre: "Cheesecake", categoria: "Postres", precio: 5200, emoji: "🍰", color: "from-pink-300 to-amber-400", stock: 12, activo: false },
];

export const categorias = ["Todos", "Hamburguesas", "Papas", "Bebidas", "Combos", "Postres"];

export const pedidosRecientes = [
  { id: "#1284", cliente: "Mesa 5", items: 4, total: 18400, estado: "Listo", hora: "14:32", metodo: "Mercado Pago" },
  { id: "#1283", cliente: "Lucía Fernández", items: 2, total: 11200, estado: "En preparación", hora: "14:28", metodo: "Efectivo" },
  { id: "#1282", cliente: "Mesa 2", items: 6, total: 26800, estado: "Entregado", hora: "14:20", metodo: "Tarjeta" },
  { id: "#1281", cliente: "Delivery PedidosYa", items: 3, total: 14600, estado: "Listo", hora: "14:15", metodo: "Online" },
  { id: "#1280", cliente: "Mesa 8", items: 5, total: 22300, estado: "Entregado", hora: "14:02", metodo: "Tarjeta" },
  { id: "#1279", cliente: "Tomás Ríos", items: 1, total: 7800, estado: "Entregado", hora: "13:55", metodo: "Efectivo" },
];

export const ventasSemana = [
  { dia: "Lun", ventas: 285000, pedidos: 42 },
  { dia: "Mar", ventas: 312000, pedidos: 51 },
  { dia: "Mié", ventas: 298000, pedidos: 48 },
  { dia: "Jue", ventas: 365000, pedidos: 58 },
  { dia: "Vie", ventas: 542000, pedidos: 86 },
  { dia: "Sáb", ventas: 685000, pedidos: 104 },
  { dia: "Dom", ventas: 612000, pedidos: 95 },
];

export const topProductos = [
  { nombre: "Classic Cheese", vendidos: 142, ingresos: 1107600 },
  { nombre: "Combo Doble", vendidos: 98, ingresos: 1548400 },
  { nombre: "Papas Cheddar", vendidos: 156, ingresos: 748800 },
  { nombre: "BBQ Bacon", vendidos: 87, ingresos: 800400 },
  { nombre: "Coca-Cola 500ml", vendidos: 234, ingresos: 514800 },
];

export const kanbanPedidos = {
  Pendiente: [
    { id: "#1290", cliente: "Mesa 12", items: ["2x Classic Cheese", "1x Papas Clásicas", "2x Coca-Cola"], tiempo: 2, tipo: "Local" },
    { id: "#1291", cliente: "Delivery Rappi", items: ["1x Combo Doble", "1x Brownie"], tiempo: 1, tipo: "Delivery" },
  ],
  "En preparación": [
    { id: "#1288", cliente: "Mesa 3", items: ["1x BBQ Bacon", "1x Veggie Deluxe", "2x Cerveza"], tiempo: 8, tipo: "Local" },
    { id: "#1287", cliente: "Sofía Méndez", items: ["1x Combo Classic", "1x Sprite"], tiempo: 12, tipo: "Takeaway" },
    { id: "#1286", cliente: "Mesa 7", items: ["3x Doble Smash", "1x Papas Cheddar"], tiempo: 15, tipo: "Local" },
  ],
  Listo: [
    { id: "#1284", cliente: "Mesa 5", items: ["2x Classic Cheese", "1x Papas", "1x Coca"], tiempo: 18, tipo: "Local" },
    { id: "#1281", cliente: "PedidosYa", items: ["1x Mexicana", "1x Cerveza"], tiempo: 22, tipo: "Delivery" },
  ],
  Entregado: [
    { id: "#1282", cliente: "Mesa 2", items: ["3x Combo Classic"], tiempo: 35, tipo: "Local" },
    { id: "#1280", cliente: "Mesa 8", items: ["2x BBQ", "1x Papas", "2x Sprite"], tiempo: 42, tipo: "Local" },
  ],
};

export const insumos = [
  { id: 1, nombre: "Pan brioche", stockActual: 240, stockMinimo: 100, unidad: "unid", proveedor: "Panadería Don Pepe", costo: 380 },
  { id: 2, nombre: "Medallón de carne 150g", stockActual: 85, stockMinimo: 120, unidad: "unid", proveedor: "Frigorífico Sur", costo: 920 },
  { id: 3, nombre: "Queso cheddar feteado", stockActual: 12, stockMinimo: 20, unidad: "kg", proveedor: "Lácteos La Serenísima", costo: 6500 },
  { id: 4, nombre: "Papas congeladas", stockActual: 45, stockMinimo: 30, unidad: "kg", proveedor: "McCain Foods", costo: 2800 },
  { id: 5, nombre: "Panceta ahumada", stockActual: 8, stockMinimo: 15, unidad: "kg", proveedor: "Frigorífico Sur", costo: 8200 },
  { id: 6, nombre: "Lechuga francesa", stockActual: 18, stockMinimo: 10, unidad: "kg", proveedor: "Verdulería Central", costo: 1200 },
  { id: 7, nombre: "Tomate redondo", stockActual: 22, stockMinimo: 15, unidad: "kg", proveedor: "Verdulería Central", costo: 1450 },
  { id: 8, nombre: "Coca-Cola 500ml", stockActual: 120, stockMinimo: 60, unidad: "unid", proveedor: "Coca-Cola FEMSA", costo: 850 },
  { id: 9, nombre: "Aceite girasol 5L", stockActual: 6, stockMinimo: 8, unidad: "unid", proveedor: "Molinos Río", costo: 12500 },
  { id: 10, nombre: "Salsa BBQ casera", stockActual: 14, stockMinimo: 10, unidad: "L", proveedor: "Producción interna", costo: 2200 },
];

export const mesas = Array.from({ length: 16 }, (_, i) => {
  const estados = ["libre", "ocupada", "reservada", "ocupada", "libre", "ocupada"] as const;
  const estado = estados[i % estados.length];
  return {
    id: i + 1,
    capacidad: [2, 4, 4, 6, 2, 8][i % 6],
    estado,
    mozo: estado === "ocupada" ? ["Diego", "Carla", "Federico", "Romina"][i % 4] : null,
    desde: estado === "ocupada" ? `${15 + (i % 4) * 7} min` : null,
    consumo: estado === "ocupada" ? 8500 + i * 1200 : 0,
  };
});

export const formatARS = (n: number) =>
  new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(n);
