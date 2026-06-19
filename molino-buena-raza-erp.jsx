import { useState, useMemo } from "react";

// ============================================================
// THEME
// ============================================================
const COLORS = {
  darkGreen: "#2E5D34",
  medGreen: "#4F8A42",
  beige: "#E8D8B5",
  brown: "#8B5E3C",
  lightBeige: "#F5EDD8",
  paleGreen: "#EAF3DE",
  red: "#A32D2D",
  redBg: "#FCEBEB",
  redBorder: "#F7C1C1",
  amber: "#633806",
  amberBg: "#FAEEDA",
  blue: "#0C447C",
  blueBg: "#E6F1FB",
  teal: "#085041",
  tealBg: "#E1F5EE",
};

// ============================================================
// SEED DATA
// ============================================================
const WAREHOUSES = [
  { id: 1, name: "Almacén Central - Trujillo" },
  { id: 2, name: "Almacén Norte - Chepén" },
];

const initialProducts = [
  { id: 1, name: "Inicio Medicado", price: 135, category: "Aves", status: "Activo", minStock: 30 },
  { id: 2, name: "Crecimiento", price: 87, category: "Aves", status: "Activo", minStock: 40 },
  { id: 3, name: "Engorde", price: 86, category: "Aves", status: "Activo", minStock: 60 },
  { id: 4, name: "Postura", price: 81, category: "Aves", status: "Activo", minStock: 40 },
  { id: 5, name: "Prepostura", price: 80, category: "Aves", status: "Activo", minStock: 30 },
  { id: 6, name: "Maíz Granulado", price: 83, category: "Maíz", status: "Activo", minStock: 80 },
  { id: 7, name: "Maíz Molido", price: 73, category: "Maíz", status: "Activo", minStock: 70 },
];

let _mid = 1;
const initialMovements = [
  { id: _mid++, type: "Entrada", productId: 1, warehouseId: 1, qty: 100, date: "2025-06-01", ref: "OC-1001", note: "Compra a proveedor" },
  { id: _mid++, type: "Entrada", productId: 1, warehouseId: 2, qty: 30, date: "2025-06-01", ref: "OC-1001", note: "Compra a proveedor" },
  { id: _mid++, type: "Salida", productId: 1, warehouseId: 1, qty: 10, date: "2025-06-10", ref: "Pedido #1", note: "Venta a cliente" },
  { id: _mid++, type: "Entrada", productId: 2, warehouseId: 1, qty: 75, date: "2025-06-02", ref: "OC-1002", note: "Compra a proveedor" },
  { id: _mid++, type: "Entrada", productId: 2, warehouseId: 2, qty: 20, date: "2025-06-02", ref: "OC-1002", note: "Compra a proveedor" },
  { id: _mid++, type: "Salida", productId: 2, warehouseId: 1, qty: 15, date: "2025-06-12", ref: "Pedido #2", note: "Venta a cliente" },
  { id: _mid++, type: "Entrada", productId: 3, warehouseId: 1, qty: 220, date: "2025-06-02", ref: "OC-1003", note: "Compra a proveedor" },
  { id: _mid++, type: "Salida", productId: 3, warehouseId: 1, qty: 20, date: "2025-06-10", ref: "Pedido #1", note: "Venta a cliente" },
  { id: _mid++, type: "Transferencia", productId: 3, warehouseId: 1, qty: -50, date: "2025-06-05", ref: "TR-001", note: "A Almacén Norte" },
  { id: _mid++, type: "Transferencia", productId: 3, warehouseId: 2, qty: 50, date: "2025-06-05", ref: "TR-001", note: "Desde Almacén Central" },
  { id: _mid++, type: "Entrada", productId: 4, warehouseId: 1, qty: 118, date: "2025-06-03", ref: "OC-1004", note: "Compra a proveedor" },
  { id: _mid++, type: "Entrada", productId: 4, warehouseId: 2, qty: 40, date: "2025-06-03", ref: "OC-1004", note: "Compra a proveedor" },
  { id: _mid++, type: "Salida", productId: 4, warehouseId: 1, qty: 8, date: "2025-06-12", ref: "Pedido #2", note: "Venta a cliente" },
  { id: _mid++, type: "Entrada", productId: 5, warehouseId: 1, qty: 72, date: "2025-06-03", ref: "OC-1005", note: "Compra a proveedor" },
  { id: _mid++, type: "Entrada", productId: 5, warehouseId: 2, qty: 20, date: "2025-06-03", ref: "OC-1005", note: "Compra a proveedor" },
  { id: _mid++, type: "Ajuste", productId: 5, warehouseId: 1, qty: -2, date: "2025-06-08", ref: "AJ-001", note: "Merma por humedad" },
  { id: _mid++, type: "Entrada", productId: 6, warehouseId: 1, qty: 270, date: "2025-06-03", ref: "OC-1006", note: "Compra a proveedor" },
  { id: _mid++, type: "Entrada", productId: 6, warehouseId: 2, qty: 80, date: "2025-06-03", ref: "OC-1006", note: "Compra a proveedor" },
  { id: _mid++, type: "Salida", productId: 6, warehouseId: 1, qty: 50, date: "2025-06-14", ref: "Pedido #3", note: "Venta a cliente" },
  { id: _mid++, type: "Entrada", productId: 7, warehouseId: 1, qty: 210, date: "2025-06-04", ref: "OC-1007", note: "Compra a proveedor" },
  { id: _mid++, type: "Entrada", productId: 7, warehouseId: 2, qty: 70, date: "2025-06-04", ref: "OC-1007", note: "Compra a proveedor" },
  { id: _mid++, type: "Salida", productId: 7, warehouseId: 2, qty: 30, date: "2025-06-15", ref: "Pedido #4", note: "Venta a cliente" },
  { id: _mid++, type: "Salida", productId: 5, warehouseId: 2, qty: 12, date: "2025-06-15", ref: "Pedido #4", note: "Venta a cliente" },
];

const initialClients = [
  { id: 1, code: "MBR-001", comercial: "Agroveterinaria El Campo", owner: "Carlos Ríos", doc: "20512345678", phone: "944123456", email: "campo@email.com", address: "Av. Agraria 123", city: "Trujillo", status: "Activo", creditLimit: 5000, paymentTermDays: 15, since: "2024-02-10" },
  { id: 2, code: "MBR-002", comercial: "Tienda La Granja", owner: "María López", doc: "10987654321", phone: "955234567", email: "granja@email.com", address: "Jr. Rural 456", city: "Chepén", status: "Activo", creditLimit: 3000, paymentTermDays: 10, since: "2024-05-22" },
  { id: 3, code: "MBR-003", comercial: "Distribuidora Avícola Norte", owner: "Pedro Sánchez", doc: "20698765432", phone: "966345678", email: "avicola@email.com", address: "Calle Principal 789", city: "Pacasmayo", status: "Activo", creditLimit: 8000, paymentTermDays: 30, since: "2023-11-03" },
  { id: 4, code: "MBR-004", comercial: "Agro Shop Premium", owner: "Ana Torres", doc: "10456789123", phone: "977456789", email: "agropremium@email.com", address: "Av. Campo 321", city: "Trujillo", status: "Activo", creditLimit: 2000, paymentTermDays: 7, since: "2025-01-15" },
];

const initialSpecialPrices = [
  { id: 1, clientId: 1, productId: 1, price: 128 },
  { id: 2, clientId: 1, productId: 3, price: 82 },
  { id: 3, clientId: 3, productId: 6, price: 79 },
];

const initialOrders = [
  { id: 1, clientId: 1, warehouseId: 1, date: "2025-06-10", items: [{ productId: 1, qty: 10, price: 128 }, { productId: 3, qty: 20, price: 82 }], total: 2920, status: "Entregado" },
  { id: 2, clientId: 2, warehouseId: 1, date: "2025-06-12", items: [{ productId: 2, qty: 15, price: 87 }, { productId: 4, qty: 8, price: 81 }], total: 1953, status: "Despachado" },
  { id: 3, clientId: 3, warehouseId: 1, date: "2025-06-14", items: [{ productId: 6, qty: 50, price: 79 }], total: 3950, status: "Aprobado" },
  { id: 4, clientId: 1, warehouseId: 2, date: "2025-06-15", items: [{ productId: 5, qty: 12, price: 80 }, { productId: 7, qty: 30, price: 73 }], total: 3150, status: "Pendiente" },
  { id: 5, clientId: 4, warehouseId: 1, date: "2025-06-16", items: [{ productId: 1, qty: 5, price: 135 }], total: 675, status: "Pendiente" },
];

const initialAccounts = [
  { id: 1, clientId: 1, orderId: 1, amount: 2920, issued: "2025-06-10", due: "2025-06-25", payments: [{ date: "2025-06-11", amount: 1000, method: "Transferencia" }] },
  { id: 2, clientId: 2, orderId: 2, amount: 1953, issued: "2025-06-12", due: "2025-06-18", payments: [] },
  { id: 3, clientId: 3, orderId: 3, amount: 3950, issued: "2025-06-14", due: "2025-06-10", payments: [{ date: "2025-06-09", amount: 2000, method: "Efectivo" }] },
];

const TODAY = new Date("2025-06-17T00:00:00");
const todayStr = TODAY.toISOString().split("T")[0];

// ============================================================
// DOMAIN HELPERS
// ============================================================
const fmt = n => `S/ ${Number(n || 0).toLocaleString("es-PE", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
const daysBetween = (a, b) => Math.round((new Date(b) - new Date(a)) / 86400000);

function computeStock(movements, products, warehouses) {
  const map = {};
  products.forEach(p => { map[p.id] = {}; warehouses.forEach(w => map[p.id][w.id] = 0); });
  movements.forEach(m => {
    if (!map[m.productId]) return;
    if (!(m.warehouseId in map[m.productId])) map[m.productId][m.warehouseId] = 0;
    map[m.productId][m.warehouseId] += m.qty;
  });
  return map;
}
const stockTotal = (stockMap, productId) => stockMap[productId] ? Object.values(stockMap[productId]).reduce((a, b) => a + b, 0) : 0;

function getClientPrice(specialPrices, clientId, productId, listPrice) {
  const sp = specialPrices.find(s => s.clientId === +clientId && s.productId === +productId);
  return sp ? sp.price : listPrice;
}

function accountPending(acc) { return acc.amount - acc.payments.reduce((s, p) => s + p.amount, 0); }
function accountStatus(acc) {
  const pending = accountPending(acc);
  if (pending <= 0) return "Pagado";
  const d = daysBetween(todayStr, acc.due);
  if (d < 0) return "Vencido";
  if (d <= 5) return "Próximo a vencer";
  return "Al día";
}

function buildAlerts({ accounts, products, stockMap, orders, clients }) {
  const alerts = [];
  accounts.forEach(a => {
    const st = accountStatus(a);
    const cl = clients.find(c => c.id === a.clientId);
    if (st === "Vencido") alerts.push({ id: `acc-${a.id}`, type: "danger", area: "Cobranzas", title: `Cuenta vencida — ${cl?.comercial || "Cliente"}`, detail: `${fmt(accountPending(a))} vencido desde ${a.due}` });
    else if (st === "Próximo a vencer") alerts.push({ id: `acc-${a.id}`, type: "warning", area: "Cobranzas", title: `Vence pronto — ${cl?.comercial || "Cliente"}`, detail: `${fmt(accountPending(a))} vence el ${a.due}` });
  });
  products.forEach(p => {
    const total = stockTotal(stockMap, p.id);
    if (total <= 0) alerts.push({ id: `stock-${p.id}`, type: "danger", area: "Inventario", title: `Sin stock — ${p.name}`, detail: `0 sacos disponibles` });
    else if (total < p.minStock) alerts.push({ id: `stock-${p.id}`, type: "warning", area: "Inventario", title: `Stock bajo — ${p.name}`, detail: `${total} sacos (mínimo ${p.minStock})` });
  });
  orders.filter(o => o.status === "Pendiente").forEach(o => {
    const cl = clients.find(c => c.id === o.clientId);
    const d = daysBetween(o.date, todayStr);
    if (d >= 2) alerts.push({ id: `ord-${o.id}`, type: "warning", area: "Pedidos", title: `Pedido sin aprobar — ${cl?.comercial || "Cliente"}`, detail: `Pedido #${String(o.id).slice(-4)} lleva ${d} día(s) pendiente` });
  });
  clients.forEach(c => {
    const used = accounts.filter(a => a.clientId === c.id).reduce((s, a) => s + accountPending(a), 0);
    if (c.creditLimit && used > c.creditLimit) alerts.push({ id: `credit-${c.id}`, type: "danger", area: "Crédito", title: `Límite de crédito excedido — ${c.comercial}`, detail: `Deuda ${fmt(used)} / límite ${fmt(c.creditLimit)}` });
  });
  return alerts;
}

// ============================================================
// UTILITY COMPONENTS
// ============================================================
const Badge = ({ status }) => {
  const map = {
    "Activo": { bg: COLORS.paleGreen, color: "#27500A" },
    "Inactivo": { bg: "#F1EFE8", color: "#444441" },
    "Pendiente": { bg: COLORS.amberBg, color: COLORS.amber },
    "Aprobado": { bg: COLORS.blueBg, color: COLORS.blue },
    "Despachado": { bg: COLORS.tealBg, color: COLORS.teal },
    "Entregado": { bg: COLORS.paleGreen, color: "#27500A" },
    "Cancelado": { bg: COLORS.redBg, color: COLORS.red },
    "Al día": { bg: COLORS.paleGreen, color: "#27500A" },
    "Próximo a vencer": { bg: COLORS.amberBg, color: COLORS.amber },
    "Vencido": { bg: COLORS.redBg, color: COLORS.red },
    "Pagado": { bg: COLORS.paleGreen, color: "#27500A" },
    "Entrada": { bg: COLORS.paleGreen, color: "#27500A" },
    "Salida": { bg: COLORS.redBg, color: COLORS.red },
    "Ajuste": { bg: COLORS.amberBg, color: COLORS.amber },
    "Transferencia": { bg: COLORS.blueBg, color: COLORS.blue },
  };
  const style = map[status] || { bg: "#F1EFE8", color: "#444441" };
  return <span style={{ background: style.bg, color: style.color, padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 500, whiteSpace: "nowrap" }}>{status}</span>;
};

const AlertDot = ({ type }) => (
  <span style={{ width: 7, height: 7, borderRadius: "50%", background: type === "danger" ? COLORS.red : COLORS.amber, display: "inline-block", flexShrink: 0 }} />
);

const Modal = ({ title, onClose, children, wide }) => (
  <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
    <div style={{ background: "#fff", borderRadius: 16, width: "100%", maxWidth: wide ? 720 : 560, maxHeight: "90vh", overflow: "auto", boxShadow: "0 8px 40px rgba(0,0,0,0.18)" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 24px", borderBottom: "1px solid #eee", position: "sticky", top: 0, background: "#fff", zIndex: 1 }}>
        <h3 style={{ margin: 0, fontSize: 18, fontWeight: 600, color: COLORS.darkGreen }}>{title}</h3>
        <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer", color: "#888", lineHeight: 1 }}>×</button>
      </div>
      <div style={{ padding: "24px" }}>{children}</div>
    </div>
  </div>
);

const Input = ({ label, hint, ...props }) => (
  <div style={{ marginBottom: 16 }}>
    {label && <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "#555", marginBottom: 6 }}>{label}</label>}
    <input style={{ width: "100%", padding: "9px 12px", border: "1.5px solid #ddd", borderRadius: 8, fontSize: 14, outline: "none", boxSizing: "border-box" }} {...props} />
    {hint && <div style={{ fontSize: 11, color: "#aaa", marginTop: 4 }}>{hint}</div>}
  </div>
);

const Select = ({ label, children, ...props }) => (
  <div style={{ marginBottom: 16 }}>
    {label && <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "#555", marginBottom: 6 }}>{label}</label>}
    <select style={{ width: "100%", padding: "9px 12px", border: "1.5px solid #ddd", borderRadius: 8, fontSize: 14, outline: "none", boxSizing: "border-box", background: "#fff" }} {...props}>{children}</select>
  </div>
);

const Btn = ({ children, variant = "primary", small, ...props }) => {
  const styles = {
    primary: { background: COLORS.darkGreen, color: "#fff", border: "none" },
    secondary: { background: "#fff", color: COLORS.darkGreen, border: `1.5px solid ${COLORS.darkGreen}` },
    danger: { background: COLORS.red, color: "#fff", border: "none" },
    ghost: { background: "transparent", color: COLORS.darkGreen, border: "1.5px solid #ddd" },
  };
  return (
    <button style={{ ...styles[variant], padding: small ? "6px 14px" : "9px 20px", borderRadius: 8, fontSize: small ? 13 : 14, fontWeight: 500, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 6, opacity: props.disabled ? 0.5 : 1 }} {...props}>
      {children}
    </button>
  );
};

const Card = ({ children, style }) => <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #eee", padding: "20px 24px", ...style }}>{children}</div>;

const StatCard = ({ icon, value, label, color, onClick }) => (
  <div onClick={onClick} style={{ background: "#fff", borderRadius: 14, padding: "18px 20px", border: "1px solid #eee", borderLeft: `4px solid ${color}`, cursor: onClick ? "pointer" : "default" }}>
    <div style={{ fontSize: 22, marginBottom: 8 }}>{icon}</div>
    <div style={{ fontSize: 21, fontWeight: 700, color }}>{value}</div>
    <div style={{ fontSize: 12, color: "#888", marginTop: 4 }}>{label}</div>
  </div>
);

const EmptyState = ({ text }) => <div style={{ textAlign: "center", padding: 40, color: "#aaa" }}>{text}</div>;

// ============================================================
// LOGIN
// ============================================================
const LoginPage = ({ onLogin }) => {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  const handleLogin = () => {
    if (user === "admin" && pass === "admin123") onLogin();
    else setErr("Usuario o contraseña incorrectos");
  };
  return (
    <div style={{ minHeight: "100vh", background: `linear-gradient(135deg, ${COLORS.darkGreen} 0%, ${COLORS.medGreen} 100%)`, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div style={{ background: "#fff", borderRadius: 20, padding: "40px 36px", width: "100%", maxWidth: 420, boxShadow: "0 20px 60px rgba(0,0,0,0.25)" }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ width: 64, height: 64, background: COLORS.darkGreen, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", fontSize: 28 }}>🌾</div>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: COLORS.darkGreen }}>Molino Buena Raza</h1>
          <p style={{ margin: "6px 0 0", color: "#888", fontSize: 14 }}>ERP de Distribución</p>
        </div>
        {err && <div style={{ background: COLORS.redBg, color: COLORS.red, padding: "10px 14px", borderRadius: 8, fontSize: 13, marginBottom: 16 }}>{err}</div>}
        <Input label="Usuario" value={user} onChange={e => setUser(e.target.value)} placeholder="admin" onKeyDown={e => e.key === "Enter" && handleLogin()} />
        <Input label="Contraseña" type="password" value={pass} onChange={e => setPass(e.target.value)} placeholder="••••••••" onKeyDown={e => e.key === "Enter" && handleLogin()} />
        <Btn style={{ width: "100%", justifyContent: "center", padding: "12px", marginTop: 8 }} onClick={handleLogin}>Ingresar al Sistema</Btn>
        <p style={{ textAlign: "center", fontSize: 12, color: "#aaa", marginTop: 20 }}>Usuario: admin / Contraseña: admin123</p>
      </div>
    </div>
  );
};

// ============================================================
// SIDEBAR
// ============================================================
const NAV = [
  { id: "dashboard", icon: "📊", label: "Dashboard" },
  { id: "clients", icon: "👥", label: "Clientes" },
  { id: "products", icon: "📦", label: "Productos" },
  { id: "inventory", icon: "🏭", label: "Inventario" },
  { id: "orders", icon: "📋", label: "Pedidos" },
  { id: "sales", icon: "💰", label: "Ventas" },
  { id: "accounts", icon: "📑", label: "Cuentas x Cobrar" },
  { id: "reports", icon: "📈", label: "Reportes" },
  { id: "settings", icon: "⚙️", label: "Configuración" },
];

const Sidebar = ({ active, setActive, open, setOpen }) => (
  <>
    {open && <div onClick={() => setOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", zIndex: 99, display: window.innerWidth < 768 ? "block" : "none" }} />}
    <div style={{ position: "fixed", top: 0, left: open || window.innerWidth >= 768 ? 0 : -260, width: 240, height: "100vh", background: COLORS.darkGreen, zIndex: 100, transition: "left 0.28s ease", display: "flex", flexDirection: "column", overflowY: "auto" }}>
      <div style={{ padding: "24px 20px 20px", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 42, height: 42, background: COLORS.beige, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🌾</div>
          <div>
            <div style={{ color: "#fff", fontWeight: 700, fontSize: 13, lineHeight: 1.3 }}>Molino Buena Raza</div>
            <div style={{ color: "rgba(255,255,255,0.55)", fontSize: 11 }}>ERP v2.0</div>
          </div>
        </div>
      </div>
      <nav style={{ flex: 1, padding: "12px 0" }}>
        {NAV.map(n => (
          <button key={n.id} onClick={() => { setActive(n.id); setOpen(false); }} style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "12px 20px", background: active === n.id ? "rgba(255,255,255,0.15)" : "transparent", border: "none", color: active === n.id ? "#fff" : "rgba(255,255,255,0.7)", fontSize: 14, fontWeight: active === n.id ? 600 : 400, cursor: "pointer", textAlign: "left", borderLeft: active === n.id ? `3px solid ${COLORS.beige}` : "3px solid transparent" }}>
            <span style={{ fontSize: 18 }}>{n.icon}</span>{n.label}
          </button>
        ))}
      </nav>
      <div style={{ padding: "16px 20px", borderTop: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.5)", fontSize: 11 }}>© 2025 Molino Buena Raza</div>
    </div>
  </>
);

// ============================================================
// NOTIFICATION CENTER
// ============================================================
const NotificationBell = ({ alerts, setActive }) => {
  const [open, setOpen] = useState(false);
  const dangerCount = alerts.filter(a => a.type === "danger").length;
  const areaTarget = { "Cobranzas": "accounts", "Inventario": "inventory", "Pedidos": "orders", "Crédito": "clients" };
  return (
    <div style={{ position: "relative" }}>
      <button onClick={() => setOpen(!open)} style={{ background: "none", border: "none", cursor: "pointer", position: "relative", fontSize: 20, color: COLORS.darkGreen, padding: 6 }}>
        🔔
        {alerts.length > 0 && (
          <span style={{ position: "absolute", top: 0, right: 0, background: dangerCount > 0 ? COLORS.red : COLORS.amber, color: "#fff", borderRadius: "50%", width: 17, height: 17, fontSize: 10, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>
            {alerts.length > 9 ? "9+" : alerts.length}
          </span>
        )}
      </button>
      {open && (
        <>
          <div onClick={() => setOpen(false)} style={{ position: "fixed", inset: 0, zIndex: 199 }} />
          <div style={{ position: "absolute", top: 38, right: 0, width: 320, maxHeight: 420, overflowY: "auto", background: "#fff", borderRadius: 12, boxShadow: "0 8px 30px rgba(0,0,0,0.18)", border: "1px solid #eee", zIndex: 200 }}>
            <div style={{ padding: "14px 16px", borderBottom: "1px solid #f0f0f0", fontWeight: 600, color: COLORS.darkGreen, fontSize: 14 }}>Notificaciones ({alerts.length})</div>
            {alerts.length === 0 && <div style={{ padding: 24, textAlign: "center", color: "#aaa", fontSize: 13 }}>Sin alertas activas 🎉</div>}
            {alerts.map(a => (
              <div key={a.id} onClick={() => { setActive(areaTarget[a.area] || "dashboard"); setOpen(false); }} style={{ padding: "12px 16px", borderBottom: "1px solid #f5f5f5", cursor: "pointer", display: "flex", gap: 10, alignItems: "flex-start" }}>
                <div style={{ marginTop: 5 }}><AlertDot type={a.type} /></div>
                <div>
                  <div style={{ fontSize: 11, color: "#999", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.3 }}>{a.area}</div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: "#333" }}>{a.title}</div>
                  <div style={{ fontSize: 12, color: "#888" }}>{a.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const AlertBanner = ({ alerts, area }) => {
  const filtered = alerts.filter(a => a.area === area);
  if (filtered.length === 0) return null;
  const hasDanger = filtered.some(a => a.type === "danger");
  return (
    <div style={{ background: hasDanger ? COLORS.redBg : COLORS.amberBg, border: `1px solid ${hasDanger ? COLORS.redBorder : "#F0DBA8"}`, borderRadius: 10, padding: "12px 16px", marginBottom: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: filtered.length > 1 ? 8 : 0 }}>
        <span style={{ fontSize: 18 }}>{hasDanger ? "⚠️" : "🔔"}</span>
        <span style={{ color: hasDanger ? COLORS.red : COLORS.amber, fontSize: 13, fontWeight: 600 }}>{filtered.length} alerta(s) en {area}</span>
      </div>
      {filtered.slice(0, 4).map(a => (
        <div key={a.id} style={{ fontSize: 12.5, color: hasDanger ? "#791F1F" : COLORS.amber, paddingLeft: 28, marginBottom: 2 }}>• {a.title} — {a.detail}</div>
      ))}
    </div>
  );
};

// ============================================================
// DASHBOARD EJECUTIVO
// ============================================================
const Dashboard = ({ clients, products, orders, accounts, stockMap, alerts, setActive }) => {
  const deliveredOrders = orders.filter(o => o.status === "Entregado");
  const monthRevenue = deliveredOrders.reduce((s, o) => s + o.total, 0);
  const pendingOrders = orders.filter(o => o.status === "Pendiente").length;
  const totalReceivable = accounts.reduce((s, a) => s + accountPending(a), 0);
  const overdueReceivable = accounts.filter(a => accountStatus(a) === "Vencido").reduce((s, a) => s + accountPending(a), 0);
  const inventoryValue = products.reduce((s, p) => s + stockTotal(stockMap, p.id) * p.price, 0);
  const totalSacks = products.reduce((s, p) => s + stockTotal(stockMap, p.id), 0);

  const avgTicket = deliveredOrders.length ? monthRevenue / deliveredOrders.length : 0;
  const lowStockCount = products.filter(p => stockTotal(stockMap, p.id) < p.minStock).length;

  const monthlySales = [42000, 38000, 55000, 61000, 49000, monthRevenue || 67000];
  const months = ["Ene", "Feb", "Mar", "Abr", "May", "Jun"];
  const maxSale = Math.max(...monthlySales);

  const productSales = products.map(p => ({
    name: p.name.split(" ")[0],
    qty: orders.reduce((s, o) => s + o.items.filter(i => i.productId === p.id).reduce((ss, i) => ss + i.qty, 0), 0)
  })).sort((a, b) => b.qty - a.qty).slice(0, 5);
  const maxQty = Math.max(...productSales.map(p => p.qty), 1);

  const topClients = clients.map(c => ({
    name: c.comercial,
    total: orders.filter(o => o.clientId === c.id && o.status === "Entregado").reduce((s, o) => s + o.total, 0)
  })).sort((a, b) => b.total - a.total).slice(0, 4);

  const stats = [
    { label: "Ventas del Mes", value: fmt(monthRevenue), icon: "💰", color: COLORS.darkGreen, onClick: () => setActive("sales") },
    { label: "Cuentas por Cobrar", value: fmt(totalReceivable), icon: "📑", color: COLORS.red, onClick: () => setActive("accounts") },
    { label: "Valor de Inventario", value: fmt(inventoryValue), icon: "🏭", color: COLORS.brown, onClick: () => setActive("inventory") },
    { label: "Ticket Promedio", value: fmt(avgTicket), icon: "🧾", color: COLORS.blue, onClick: () => setActive("sales") },
    { label: "Pedidos Pendientes", value: pendingOrders, icon: "📋", color: COLORS.blue, onClick: () => setActive("orders") },
    { label: "Productos con Stock Bajo", value: lowStockCount, icon: "⚠️", color: COLORS.amber, onClick: () => setActive("inventory") },
  ];

  return (
    <div>
      <h2 style={{ margin: "0 0 4px", fontSize: 22, fontWeight: 700, color: COLORS.darkGreen }}>Dashboard Ejecutivo</h2>
      <p style={{ margin: "0 0 20px", fontSize: 13, color: "#888" }}>Resumen general del negocio — {todayStr}</p>

      {alerts.length > 0 && (
        <div style={{ background: COLORS.amberBg, border: "1px solid #F0DBA8", borderRadius: 10, padding: "12px 16px", marginBottom: 20, display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 18 }}>🔔</span>
            <span style={{ color: COLORS.amber, fontSize: 13, fontWeight: 600 }}>
              {alerts.length} alerta(s) activa(s): {alerts.filter(a => a.type === "danger").length} crítica(s), {alerts.filter(a => a.type === "warning").length} de atención
            </span>
          </div>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 14, marginBottom: 24 }}>
        {stats.map((s, i) => <StatCard key={i} {...s} />)}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
        <Card>
          <h3 style={{ margin: "0 0 20px", fontSize: 15, fontWeight: 600, color: COLORS.darkGreen }}>Ventas Mensuales (S/)</h3>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 140 }}>
            {monthlySales.map((v, i) => (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <div style={{ width: "100%", background: i === 5 ? COLORS.darkGreen : COLORS.beige, borderRadius: "4px 4px 0 0", height: `${(v / maxSale) * 120}px`, border: `1px solid ${i === 5 ? COLORS.medGreen : "#ddd"}` }} />
                <div style={{ fontSize: 10, color: "#888" }}>{months[i]}</div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 style={{ margin: "0 0 20px", fontSize: 15, fontWeight: 600, color: COLORS.darkGreen }}>Productos más Vendidos</h3>
          {productSales.map((p, i) => (
            <div key={i} style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
                <span style={{ color: "#555" }}>{p.name}</span>
                <span style={{ fontWeight: 600, color: COLORS.darkGreen }}>{p.qty} sacos</span>
              </div>
              <div style={{ background: "#f0f0f0", borderRadius: 99, height: 8 }}>
                <div style={{ background: COLORS.medGreen, height: 8, borderRadius: 99, width: `${(p.qty / maxQty) * 100}%` }} />
              </div>
            </div>
          ))}
        </Card>

        <Card>
          <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 600, color: COLORS.darkGreen }}>Mejores Clientes</h3>
          {topClients.map((c, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #f5f5f5" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 26, height: 26, borderRadius: "50%", background: COLORS.lightBeige, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: COLORS.darkGreen, fontSize: 12 }}>{i + 1}</div>
                <span style={{ fontSize: 13 }}>{c.name}</span>
              </div>
              <span style={{ fontSize: 13, fontWeight: 700, color: COLORS.darkGreen }}>{fmt(c.total)}</span>
            </div>
          ))}
        </Card>

        <Card>
          <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 600, color: COLORS.red }}>Cobranza Crítica</h3>
          <div style={{ fontSize: 26, fontWeight: 800, color: COLORS.red, marginBottom: 4 }}>{fmt(overdueReceivable)}</div>
          <div style={{ fontSize: 12, color: "#888", marginBottom: 14 }}>en {accounts.filter(a => accountStatus(a) === "Vencido").length} cuenta(s) vencida(s)</div>
          {accounts.filter(a => accountStatus(a) === "Vencido").map(a => {
            const cl = clients.find(c => c.id === a.clientId);
            return (
              <div key={a.id} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #f5f5f5", fontSize: 12.5 }}>
                <span>{cl?.comercial}</span>
                <span style={{ fontWeight: 700, color: COLORS.red }}>{fmt(accountPending(a))}</span>
              </div>
            );
          })}
          {accounts.filter(a => accountStatus(a) === "Vencido").length === 0 && <div style={{ fontSize: 13, color: "#aaa" }}>Sin cuentas vencidas 🎉</div>}
        </Card>

        <Card>
          <h3 style={{ margin: "0 0 4px", fontSize: 15, fontWeight: 600, color: COLORS.darkGreen }}>Inventario General</h3>
          <div style={{ fontSize: 12, color: "#888", marginBottom: 14 }}>{totalSacks.toLocaleString()} sacos en {WAREHOUSES.length} almacenes</div>
          {WAREHOUSES.map(w => {
            const wTotal = products.reduce((s, p) => s + (stockMap[p.id]?.[w.id] || 0), 0);
            return (
              <div key={w.id} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #f5f5f5", fontSize: 13 }}>
                <span style={{ color: "#555" }}>{w.name}</span>
                <span style={{ fontWeight: 600, color: COLORS.darkGreen }}>{wTotal.toLocaleString()} sacos</span>
              </div>
            );
          })}
        </Card>

        <Card>
          <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 600, color: COLORS.darkGreen }}>Pedidos Recientes</h3>
          {orders.slice(-4).reverse().map(o => {
            const cl = clients.find(c => c.id === o.clientId);
            return (
              <div key={o.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #f5f5f5" }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{cl?.comercial}</div>
                  <div style={{ fontSize: 11, color: "#aaa" }}>{o.date}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.darkGreen }}>{fmt(o.total)}</div>
                  <Badge status={o.status} />
                </div>
              </div>
            );
          })}
        </Card>
      </div>
    </div>
  );
};

// ============================================================
// CLIENTS MODULE (con ficha 360°: historial + precios especiales)
// ============================================================
const ClientDetail = ({ client, onClose, orders, accounts, products, specialPrices, setSpecialPrices }) => {
  const clOrders = orders.filter(o => o.clientId === client.id).sort((a, b) => b.date.localeCompare(a.date));
  const clAccounts = accounts.filter(a => a.clientId === client.id);
  const totalSpent = clOrders.filter(o => o.status === "Entregado").reduce((s, o) => s + o.total, 0);
  const totalDebt = clAccounts.reduce((s, a) => s + accountPending(a), 0);
  const creditUsedPct = client.creditLimit ? Math.min(100, (totalDebt / client.creditLimit) * 100) : 0;
  const clPrices = specialPrices.filter(s => s.clientId === client.id);

  const [newPrice, setNewPrice] = useState({ productId: "", price: "" });
  const addPrice = () => {
    if (!newPrice.productId || !newPrice.price) return;
    setSpecialPrices([...specialPrices.filter(s => !(s.clientId === client.id && s.productId === +newPrice.productId)), { id: Date.now(), clientId: client.id, productId: +newPrice.productId, price: +newPrice.price }]);
    setNewPrice({ productId: "", price: "" });
  };
  const removePrice = id => setSpecialPrices(specialPrices.filter(s => s.id !== id));

  return (
    <Modal title={`${client.comercial} — Ficha de Cliente`} onClose={onClose} wide>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 10, marginBottom: 20 }}>
        <div style={{ background: COLORS.paleGreen, borderRadius: 10, padding: "12px 14px" }}>
          <div style={{ fontSize: 11, color: "#27500A" }}>Total Comprado</div>
          <div style={{ fontSize: 17, fontWeight: 700, color: "#27500A" }}>{fmt(totalSpent)}</div>
        </div>
        <div style={{ background: totalDebt > 0 ? COLORS.redBg : COLORS.paleGreen, borderRadius: 10, padding: "12px 14px" }}>
          <div style={{ fontSize: 11, color: totalDebt > 0 ? COLORS.red : "#27500A" }}>Deuda Actual</div>
          <div style={{ fontSize: 17, fontWeight: 700, color: totalDebt > 0 ? COLORS.red : "#27500A" }}>{fmt(totalDebt)}</div>
        </div>
        <div style={{ background: COLORS.lightBeige, borderRadius: 10, padding: "12px 14px" }}>
          <div style={{ fontSize: 11, color: COLORS.brown }}>Pedidos Totales</div>
          <div style={{ fontSize: 17, fontWeight: 700, color: COLORS.brown }}>{clOrders.length}</div>
        </div>
        <div style={{ background: COLORS.blueBg, borderRadius: 10, padding: "12px 14px" }}>
          <div style={{ fontSize: 11, color: COLORS.blue }}>Cliente desde</div>
          <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.blue }}>{client.since}</div>
        </div>
      </div>

      <div style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#888", marginBottom: 4 }}>
          <span>Línea de Crédito</span>
          <span>{fmt(totalDebt)} / {fmt(client.creditLimit)}</span>
        </div>
        <div style={{ background: "#f0f0f0", borderRadius: 99, height: 9 }}>
          <div style={{ background: creditUsedPct > 90 ? COLORS.red : creditUsedPct > 60 ? COLORS.amber : COLORS.medGreen, height: 9, borderRadius: 99, width: `${creditUsedPct}%` }} />
        </div>
        <div style={{ fontSize: 11, color: "#aaa", marginTop: 4 }}>Plazo de pago: {client.paymentTermDays} días</div>
      </div>

      <h4 style={{ fontSize: 14, color: COLORS.darkGreen, margin: "0 0 10px" }}>💲 Precios Especiales</h4>
      <div style={{ marginBottom: 10 }}>
        {clPrices.length === 0 && <div style={{ fontSize: 12.5, color: "#aaa", marginBottom: 10 }}>Sin precios especiales — usa lista de precios general.</div>}
        {clPrices.map(sp => {
          const p = products.find(pr => pr.id === sp.productId);
          return (
            <div key={sp.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 10px", background: COLORS.lightBeige, borderRadius: 8, marginBottom: 6 }}>
              <span style={{ fontSize: 13 }}>{p?.name} <span style={{ color: "#aaa" }}>(lista: {fmt(p?.price)})</span></span>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontWeight: 700, color: COLORS.darkGreen, fontSize: 13 }}>{fmt(sp.price)}</span>
                <button onClick={() => removePrice(sp.id)} style={{ background: "none", border: "none", color: COLORS.red, cursor: "pointer", fontSize: 16 }}>×</button>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ display: "flex", gap: 8, marginBottom: 24, alignItems: "flex-end" }}>
        <select value={newPrice.productId} onChange={e => setNewPrice({ ...newPrice, productId: e.target.value })} style={{ flex: 2, padding: "8px 10px", border: "1.5px solid #ddd", borderRadius: 8, fontSize: 13 }}>
          <option value="">— Producto —</option>
          {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
        <input type="number" placeholder="Precio S/" value={newPrice.price} onChange={e => setNewPrice({ ...newPrice, price: e.target.value })} style={{ width: 100, padding: "8px 10px", border: "1.5px solid #ddd", borderRadius: 8, fontSize: 13 }} />
        <Btn small onClick={addPrice}>+ Agregar</Btn>
      </div>

      <h4 style={{ fontSize: 14, color: COLORS.darkGreen, margin: "0 0 10px" }}>📋 Historial de Pedidos</h4>
      <div style={{ maxHeight: 200, overflowY: "auto", marginBottom: 16 }}>
        {clOrders.length === 0 && <div style={{ fontSize: 12.5, color: "#aaa" }}>Sin pedidos registrados.</div>}
        {clOrders.map(o => (
          <div key={o.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid #f5f5f5" }}>
            <div>
              <span style={{ fontSize: 13, fontWeight: 600, color: COLORS.medGreen }}>#{String(o.id).slice(-4)}</span>
              <span style={{ fontSize: 12, color: "#aaa", marginLeft: 8 }}>{o.date}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 13, fontWeight: 600 }}>{fmt(o.total)}</span>
              <Badge status={o.status} />
            </div>
          </div>
        ))}
      </div>

      <h4 style={{ fontSize: 14, color: COLORS.darkGreen, margin: "0 0 10px" }}>📑 Cuentas por Cobrar</h4>
      <div>
        {clAccounts.length === 0 && <div style={{ fontSize: 12.5, color: "#aaa" }}>Sin cuentas registradas.</div>}
        {clAccounts.map(a => (
          <div key={a.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid #f5f5f5" }}>
            <div style={{ fontSize: 12.5 }}>Vence {a.due} <span style={{ color: "#aaa" }}>· {fmt(accountPending(a))} pendiente</span></div>
            <Badge status={accountStatus(a)} />
          </div>
        ))}
      </div>
    </Modal>
  );
};

const ClientsModule = ({ clients, setClients, orders, accounts, products, specialPrices, setSpecialPrices }) => {
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const [detailClient, setDetailClient] = useState(null);

  const filtered = clients.filter(c => c.comercial.toLowerCase().includes(search.toLowerCase()) || c.code.toLowerCase().includes(search.toLowerCase()) || c.city.toLowerCase().includes(search.toLowerCase()));

  const nextCode = () => {
    const max = clients.reduce((m, c) => Math.max(m, parseInt(c.code.split("-")[1])), 0);
    return `MBR-${String(max + 1).padStart(3, "0")}`;
  };

  const openNew = () => { setForm({ code: nextCode(), status: "Activo", creditLimit: 2000, paymentTermDays: 15, since: todayStr }); setModal("new"); };
  const openEdit = c => { setForm({ ...c }); setModal("edit"); };
  const save = () => {
    if (modal === "new") setClients([...clients, { ...form, id: Date.now(), creditLimit: +form.creditLimit || 0, paymentTermDays: +form.paymentTermDays || 0 }]);
    else setClients(clients.map(c => c.id === form.id ? { ...form, creditLimit: +form.creditLimit || 0, paymentTermDays: +form.paymentTermDays || 0 } : c));
    setModal(null);
  };
  const del = id => { if (confirm("¿Eliminar cliente?")) setClients(clients.filter(c => c.id !== id)); };

  const debtFor = clientId => accounts.filter(a => a.clientId === clientId).reduce((s, a) => s + accountPending(a), 0);

  const F = ({ label, field, ...rest }) => <Input label={label} value={form[field] || ""} onChange={e => setForm({ ...form, [field]: e.target.value })} {...rest} />;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 10 }}>
        <h2 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: COLORS.darkGreen }}>Clientes</h2>
        <Btn onClick={openNew}>+ Nuevo Cliente</Btn>
      </div>

      <Card style={{ marginBottom: 16 }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍  Buscar por nombre, código o ciudad..." style={{ width: "100%", padding: "10px 14px", border: "1.5px solid #ddd", borderRadius: 8, fontSize: 14, outline: "none", boxSizing: "border-box" }} />
      </Card>

      <Card style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 700 }}>
          <thead>
            <tr style={{ background: COLORS.lightBeige }}>
              {["Código", "Nombre Comercial", "Ciudad", "Deuda Actual", "Crédito", "Estado", "Acciones"].map(h => (
                <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: 12, fontWeight: 600, color: COLORS.darkGreen, whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(c => {
              const debt = debtFor(c.id);
              return (
                <tr key={c.id} style={{ borderBottom: "1px solid #f5f5f5" }}>
                  <td style={{ padding: "12px 14px", fontSize: 13, fontWeight: 600, color: COLORS.medGreen, cursor: "pointer" }} onClick={() => setDetailClient(c)}>{c.code}</td>
                  <td style={{ padding: "12px 14px", fontSize: 13, cursor: "pointer" }} onClick={() => setDetailClient(c)}>{c.comercial}</td>
                  <td style={{ padding: "12px 14px", fontSize: 13 }}>{c.city}</td>
                  <td style={{ padding: "12px 14px", fontSize: 13, fontWeight: 600, color: debt > c.creditLimit ? COLORS.red : "#444" }}>{fmt(debt)}</td>
                  <td style={{ padding: "12px 14px", fontSize: 12, color: "#888" }}>{fmt(c.creditLimit)}</td>
                  <td style={{ padding: "12px 14px" }}><Badge status={c.status} /></td>
                  <td style={{ padding: "12px 14px" }}>
                    <div style={{ display: "flex", gap: 6 }}>
                      <Btn variant="ghost" small onClick={() => setDetailClient(c)}>👁️</Btn>
                      <Btn variant="ghost" small onClick={() => openEdit(c)}>✏️</Btn>
                      <Btn variant="danger" small onClick={() => del(c.id)}>🗑️</Btn>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && <EmptyState text="No se encontraron clientes" />}
      </Card>

      {modal && (
        <Modal title={modal === "new" ? "Nuevo Cliente" : "Editar Cliente"} onClose={() => setModal(null)}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 16px" }}>
            <F label="Código" field="code" readOnly />
            <F label="Nombre Comercial" field="comercial" />
            <F label="Propietario" field="owner" />
            <F label="Documento (RUC/DNI)" field="doc" />
            <F label="Teléfono" field="phone" />
            <F label="Correo" field="email" type="email" />
            <div style={{ gridColumn: "1 / -1" }}><F label="Dirección" field="address" /></div>
            <F label="Ciudad" field="city" />
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "#555", marginBottom: 6 }}>Estado</label>
              <select value={form.status || "Activo"} onChange={e => setForm({ ...form, status: e.target.value })} style={{ width: "100%", padding: "9px 12px", border: "1.5px solid #ddd", borderRadius: 8, fontSize: 14, boxSizing: "border-box" }}>
                <option>Activo</option><option>Inactivo</option>
              </select>
            </div>
            <Input label="Límite de Crédito (S/)" type="number" value={form.creditLimit ?? ""} onChange={e => setForm({ ...form, creditLimit: e.target.value })} />
            <Input label="Plazo de Pago (días)" type="number" value={form.paymentTermDays ?? ""} onChange={e => setForm({ ...form, paymentTermDays: e.target.value })} />
          </div>
          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
            <Btn variant="secondary" onClick={() => setModal(null)}>Cancelar</Btn>
            <Btn onClick={save}>Guardar</Btn>
          </div>
        </Modal>
      )}

      {detailClient && (
        <ClientDetail client={detailClient} onClose={() => setDetailClient(null)} orders={orders} accounts={accounts} products={products} specialPrices={specialPrices} setSpecialPrices={setSpecialPrices} />
      )}
    </div>
  );
};

// ============================================================
// PRODUCTS MODULE
// ============================================================
const ProductsModule = ({ products, setProducts, stockMap, setActive }) => {
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});

  const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase()));

  const openNew = () => { setForm({ status: "Activo", category: "Aves", minStock: 30 }); setModal("new"); };
  const openEdit = p => { setForm({ ...p }); setModal("edit"); };
  const save = () => {
    if (modal === "new") setProducts([...products, { ...form, id: Date.now(), price: +form.price, minStock: +form.minStock || 0 }]);
    else setProducts(products.map(p => p.id === form.id ? { ...form, price: +form.price, minStock: +form.minStock || 0 } : p));
    setModal(null);
  };
  const del = id => { if (confirm("¿Eliminar producto? Esto no elimina su historial de movimientos.")) setProducts(products.filter(p => p.id !== id)); };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 10 }}>
        <h2 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: COLORS.darkGreen }}>Productos</h2>
        <Btn onClick={openNew}>+ Nuevo Producto</Btn>
      </div>

      <Card style={{ marginBottom: 16 }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍  Buscar producto..." style={{ width: "100%", padding: "10px 14px", border: "1.5px solid #ddd", borderRadius: 8, fontSize: 14, outline: "none", boxSizing: "border-box" }} />
      </Card>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 14 }}>
        {filtered.map(p => {
          const total = stockTotal(stockMap, p.id);
          const low = total < p.minStock;
          return (
            <div key={p.id} style={{ background: "#fff", borderRadius: 14, border: "1px solid #eee", padding: 20, borderTop: `4px solid ${low ? COLORS.amber : COLORS.medGreen}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                <span style={{ fontSize: 11, background: COLORS.lightBeige, color: COLORS.brown, padding: "3px 10px", borderRadius: 20, fontWeight: 500 }}>{p.category}</span>
                <Badge status={p.status} />
              </div>
              <div style={{ fontSize: 20, marginBottom: 6 }}>🌾</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: COLORS.darkGreen, marginBottom: 4 }}>{p.name}</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.medGreen, marginBottom: 8 }}>{fmt(p.price)}</div>
              <div onClick={() => setActive("inventory")} style={{ fontSize: 13, color: "#888", marginBottom: 4, cursor: "pointer" }}>
                Stock total: <strong style={{ color: low ? COLORS.red : COLORS.darkGreen }}>{total} sacos</strong>
              </div>
              <div style={{ fontSize: 11, color: "#aaa", marginBottom: 14 }}>Mínimo: {p.minStock} sacos {low && <span style={{ color: COLORS.red, fontWeight: 600 }}>· BAJO</span>}</div>
              <div style={{ display: "flex", gap: 8 }}>
                <Btn variant="ghost" small onClick={() => openEdit(p)}>✏️ Editar</Btn>
                <Btn variant="danger" small onClick={() => del(p.id)}>🗑️</Btn>
              </div>
            </div>
          );
        })}
      </div>

      {modal && (
        <Modal title={modal === "new" ? "Nuevo Producto" : "Editar Producto"} onClose={() => setModal(null)}>
          <Input label="Nombre del Producto" value={form.name || ""} onChange={e => setForm({ ...form, name: e.target.value })} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 16px" }}>
            <Input label="Precio de Lista (S/)" type="number" value={form.price || ""} onChange={e => setForm({ ...form, price: e.target.value })} />
            <Input label="Stock Mínimo (sacos)" type="number" value={form.minStock ?? ""} onChange={e => setForm({ ...form, minStock: e.target.value })} hint="Genera alerta si el stock total cae debajo" />
          </div>
          <Select label="Categoría" value={form.category || "Aves"} onChange={e => setForm({ ...form, category: e.target.value })}>
            <option>Aves</option><option>Maíz</option>
          </Select>
          <Select label="Estado" value={form.status || "Activo"} onChange={e => setForm({ ...form, status: e.target.value })}>
            <option>Activo</option><option>Inactivo</option>
          </Select>
          {modal === "new" && <div style={{ fontSize: 12, color: "#aaa", marginBottom: 16 }}>El stock inicial se registra luego desde el módulo de Inventario (Entrada).</div>}
          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
            <Btn variant="secondary" onClick={() => setModal(null)}>Cancelar</Btn>
            <Btn onClick={save}>Guardar</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ============================================================
// INVENTORY MODULE (movimientos: Entrada/Salida/Ajuste/Transferencia)
// ============================================================
const InventoryModule = ({ movements, setMovements, products, stockMap, alerts }) => {
  const [tab, setTab] = useState("resumen");
  const [modal, setModal] = useState(null);
  const [filterProduct, setFilterProduct] = useState("");
  const [filterType, setFilterType] = useState("Todos");
  const [form, setForm] = useState({ type: "Entrada", productId: "", warehouseId: WAREHOUSES[0].id, qty: "", date: todayStr, ref: "", note: "", toWarehouseId: WAREHOUSES[1]?.id });

  const movTypes = ["Entrada", "Salida", "Ajuste", "Transferencia"];

  const sortedMovements = [...movements].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
  const filteredMovements = sortedMovements.filter(m =>
    (filterProduct === "" || m.productId === +filterProduct) && (filterType === "Todos" || m.type === filterType)
  );

  const resetForm = () => setForm({ type: "Entrada", productId: "", warehouseId: WAREHOUSES[0].id, qty: "", date: todayStr, ref: "", note: "", toWarehouseId: WAREHOUSES[1]?.id });

  const currentAvailable = () => {
    if (!form.productId || !form.warehouseId) return null;
    return stockMap[+form.productId]?.[+form.warehouseId] ?? 0;
  };

  const save = () => {
    if (!form.productId || !form.qty || +form.qty <= 0) return;
    const qty = +form.qty;
    const newId = Date.now();
    let newMoves = [];
    if (form.type === "Entrada") {
      newMoves = [{ id: newId, type: "Entrada", productId: +form.productId, warehouseId: +form.warehouseId, qty, date: form.date, ref: form.ref || "Manual", note: form.note }];
    } else if (form.type === "Salida") {
      const avail = stockMap[+form.productId]?.[+form.warehouseId] ?? 0;
      if (qty > avail) { alert(`Stock insuficiente. Disponible: ${avail} sacos.`); return; }
      newMoves = [{ id: newId, type: "Salida", productId: +form.productId, warehouseId: +form.warehouseId, qty: -qty, date: form.date, ref: form.ref || "Manual", note: form.note }];
    } else if (form.type === "Ajuste") {
      // qty can represent a positive or negative correction; user enters signed value via separate field
      newMoves = [{ id: newId, type: "Ajuste", productId: +form.productId, warehouseId: +form.warehouseId, qty: form.adjustDirection === "Reducir" ? -qty : qty, date: form.date, ref: form.ref || "Ajuste manual", note: form.note }];
    } else if (form.type === "Transferencia") {
      const avail = stockMap[+form.productId]?.[+form.warehouseId] ?? 0;
      if (qty > avail) { alert(`Stock insuficiente en almacén origen. Disponible: ${avail} sacos.`); return; }
      if (+form.toWarehouseId === +form.warehouseId) { alert("El almacén destino debe ser diferente al origen."); return; }
      const ref = form.ref || `TR-${newId}`;
      newMoves = [
        { id: newId, type: "Transferencia", productId: +form.productId, warehouseId: +form.warehouseId, qty: -qty, date: form.date, ref, note: `A ${WAREHOUSES.find(w => w.id === +form.toWarehouseId)?.name}` },
        { id: newId + 1, type: "Transferencia", productId: +form.productId, warehouseId: +form.toWarehouseId, qty, date: form.date, ref, note: `Desde ${WAREHOUSES.find(w => w.id === +form.warehouseId)?.name}` },
      ];
    }
    setMovements([...movements, ...newMoves]);
    setModal(false);
    resetForm();
  };

  const stockAlerts = alerts.filter(a => a.area === "Inventario");

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 10 }}>
        <h2 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: COLORS.darkGreen }}>Inventario</h2>
        <Btn onClick={() => { resetForm(); setModal(true); }}>+ Registrar Movimiento</Btn>
      </div>

      <AlertBanner alerts={alerts} area="Inventario" />

      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {[["resumen", "📊 Resumen por Almacén"], ["movimientos", "🔄 Historial de Movimientos"]].map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)} style={{ padding: "9px 16px", borderRadius: 20, border: "1.5px solid", borderColor: tab === id ? COLORS.darkGreen : "#ddd", background: tab === id ? COLORS.darkGreen : "#fff", color: tab === id ? "#fff" : "#666", fontSize: 13, cursor: "pointer", fontWeight: tab === id ? 600 : 400 }}>{label}</button>
        ))}
      </div>

      {tab === "resumen" && (
        <Card style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 600 }}>
            <thead>
              <tr style={{ background: COLORS.lightBeige }}>
                <th style={{ padding: "10px 14px", textAlign: "left", fontSize: 12, fontWeight: 600, color: COLORS.darkGreen }}>Producto</th>
                {WAREHOUSES.map(w => <th key={w.id} style={{ padding: "10px 14px", textAlign: "right", fontSize: 12, fontWeight: 600, color: COLORS.darkGreen }}>{w.name}</th>)}
                <th style={{ padding: "10px 14px", textAlign: "right", fontSize: 12, fontWeight: 600, color: COLORS.darkGreen }}>Total</th>
                <th style={{ padding: "10px 14px", textAlign: "left", fontSize: 12, fontWeight: 600, color: COLORS.darkGreen }}>Estado</th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => {
                const total = stockTotal(stockMap, p.id);
                const low = total < p.minStock;
                const zero = total <= 0;
                return (
                  <tr key={p.id} style={{ borderBottom: "1px solid #f5f5f5" }}>
                    <td style={{ padding: "12px 14px", fontSize: 13, fontWeight: 500 }}>{p.name}</td>
                    {WAREHOUSES.map(w => <td key={w.id} style={{ padding: "12px 14px", fontSize: 13, textAlign: "right", color: "#666" }}>{(stockMap[p.id]?.[w.id] ?? 0).toLocaleString()}</td>)}
                    <td style={{ padding: "12px 14px", fontSize: 14, fontWeight: 700, textAlign: "right", color: zero ? COLORS.red : low ? COLORS.amber : COLORS.darkGreen }}>{total.toLocaleString()}</td>
                    <td style={{ padding: "12px 14px" }}>
                      {zero ? <Badge status="Vencido" /> : low ? <span style={{ background: COLORS.amberBg, color: COLORS.amber, padding: "3px 10px", borderRadius: 20, fontSize: 12 }}>Stock bajo</span> : <Badge status="Activo" />}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Card>
      )}

      {tab === "movimientos" && (
        <>
          <Card style={{ marginBottom: 16, display: "flex", gap: 10, flexWrap: "wrap" }}>
            <select value={filterProduct} onChange={e => setFilterProduct(e.target.value)} style={{ padding: "8px 12px", border: "1.5px solid #ddd", borderRadius: 8, fontSize: 13 }}>
              <option value="">Todos los productos</option>
              {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
            <select value={filterType} onChange={e => setFilterType(e.target.value)} style={{ padding: "8px 12px", border: "1.5px solid #ddd", borderRadius: 8, fontSize: 13 }}>
              <option>Todos</option>
              {movTypes.map(t => <option key={t}>{t}</option>)}
            </select>
          </Card>
          <Card style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 700 }}>
              <thead>
                <tr style={{ background: COLORS.lightBeige }}>
                  {["Fecha", "Tipo", "Producto", "Almacén", "Cantidad", "Referencia", "Nota"].map(h => (
                    <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: 12, fontWeight: 600, color: COLORS.darkGreen, whiteSpace: "nowrap" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredMovements.map(m => {
                  const p = products.find(pr => pr.id === m.productId);
                  const w = WAREHOUSES.find(ww => ww.id === m.warehouseId);
                  return (
                    <tr key={m.id} style={{ borderBottom: "1px solid #f5f5f5" }}>
                      <td style={{ padding: "11px 14px", fontSize: 13 }}>{m.date}</td>
                      <td style={{ padding: "11px 14px" }}><Badge status={m.type} /></td>
                      <td style={{ padding: "11px 14px", fontSize: 13 }}>{p?.name || "—"}</td>
                      <td style={{ padding: "11px 14px", fontSize: 13, color: "#666" }}>{w?.name || "—"}</td>
                      <td style={{ padding: "11px 14px", fontSize: 13, fontWeight: 700, color: m.qty >= 0 ? COLORS.darkGreen : COLORS.red }}>{m.qty >= 0 ? "+" : ""}{m.qty}</td>
                      <td style={{ padding: "11px 14px", fontSize: 12, color: "#888" }}>{m.ref}</td>
                      <td style={{ padding: "11px 14px", fontSize: 12, color: "#888" }}>{m.note}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {filteredMovements.length === 0 && <EmptyState text="No hay movimientos con estos filtros" />}
          </Card>
        </>
      )}

      {modal && (
        <Modal title="Registrar Movimiento de Inventario" onClose={() => setModal(false)}>
          <Select label="Tipo de Movimiento" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
            {movTypes.map(t => <option key={t}>{t}</option>)}
          </Select>
          <Select label="Producto" value={form.productId} onChange={e => setForm({ ...form, productId: e.target.value })}>
            <option value="">— Seleccionar producto —</option>
            {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </Select>
          <Select label={form.type === "Transferencia" ? "Almacén Origen" : "Almacén"} value={form.warehouseId} onChange={e => setForm({ ...form, warehouseId: e.target.value })}>
            {WAREHOUSES.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
          </Select>
          {form.type === "Transferencia" && (
            <Select label="Almacén Destino" value={form.toWarehouseId} onChange={e => setForm({ ...form, toWarehouseId: e.target.value })}>
              {WAREHOUSES.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
            </Select>
          )}
          {form.type === "Ajuste" && (
            <Select label="Dirección del Ajuste" value={form.adjustDirection || "Reducir"} onChange={e => setForm({ ...form, adjustDirection: e.target.value })}>
              <option value="Reducir">Reducir stock (merma, daño, conteo)</option>
              <option value="Aumentar">Aumentar stock (corrección, conteo)</option>
            </Select>
          )}
          {form.productId && form.warehouseId && (
            <div style={{ fontSize: 12, color: "#888", marginBottom: 16, marginTop: -8 }}>Disponible actualmente: <strong>{currentAvailable()} sacos</strong></div>
          )}
          <Input label="Cantidad (sacos)" type="number" min="1" value={form.qty} onChange={e => setForm({ ...form, qty: e.target.value })} />
          <Input label="Fecha" type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
          <Input label="Referencia" placeholder="Ej: OC-1010, Pedido #5" value={form.ref} onChange={e => setForm({ ...form, ref: e.target.value })} />
          <Input label="Nota (opcional)" value={form.note} onChange={e => setForm({ ...form, note: e.target.value })} />
          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
            <Btn variant="secondary" onClick={() => setModal(false)}>Cancelar</Btn>
            <Btn onClick={save}>Registrar</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ============================================================
// ORDERS MODULE
// ============================================================
const OrdersModule = ({ orders, setOrders, clients, products, specialPrices, stockMap, movements, setMovements, alerts }) => {
  const [filter, setFilter] = useState("Todos");
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ clientId: "", warehouseId: WAREHOUSES[0].id, date: todayStr, items: [{ productId: "", qty: 1 }], status: "Pendiente" });

  const statuses = ["Todos", "Pendiente", "Aprobado", "Despachado", "Entregado", "Cancelado"];
  const filtered = orders.filter(o => filter === "Todos" || o.status === filter);

  const addItem = () => setForm({ ...form, items: [...form.items, { productId: "", qty: 1 }] });
  const updateItem = (i, field, val) => { const items = [...form.items]; items[i] = { ...items[i], [field]: val }; setForm({ ...form, items }); };
  const removeItem = i => setForm({ ...form, items: form.items.filter((_, idx) => idx !== i) });

  const priceFor = productId => {
    const p = products.find(pp => pp.id === +productId);
    if (!p || !form.clientId) return p?.price || 0;
    return getClientPrice(specialPrices, form.clientId, productId, p.price);
  };

  const calcTotal = () => form.items.reduce((s, item) => s + (item.productId ? priceFor(item.productId) * (+item.qty || 0) : 0), 0);

  const saveOrder = () => {
    if (!form.clientId || form.items.some(i => !i.productId)) return;
    const items = form.items.map(i => ({ productId: +i.productId, qty: +i.qty, price: priceFor(i.productId) }));
    setOrders([...orders, { id: Date.now(), clientId: +form.clientId, warehouseId: +form.warehouseId, date: form.date, items, total: calcTotal(), status: form.status }]);
    setModal(false);
    setForm({ clientId: "", warehouseId: WAREHOUSES[0].id, date: todayStr, items: [{ productId: "", qty: 1 }], status: "Pendiente" });
  };

  // Al pasar a "Despachado" se generan movimientos de Salida automáticamente (una sola vez)
  const changeStatus = (order, status) => {
    if (status === "Despachado" && order.status !== "Despachado") {
      for (const item of order.items) {
        const avail = stockMap[item.productId]?.[order.warehouseId] ?? 0;
        if (item.qty > avail) {
          const p = products.find(pp => pp.id === item.productId);
          alert(`Stock insuficiente de "${p?.name}" en el almacén del pedido. Disponible: ${avail}, requerido: ${item.qty}.`);
          return;
        }
      }
      const newMoves = order.items.map((item, idx) => ({
        id: Date.now() + idx, type: "Salida", productId: item.productId, warehouseId: order.warehouseId, qty: -item.qty, date: todayStr, ref: `Pedido #${String(order.id).slice(-4)}`, note: "Despacho de pedido"
      }));
      setMovements([...movements, ...newMoves]);
    }
    setOrders(orders.map(o => o.id === order.id ? { ...o, status } : o));
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 10 }}>
        <h2 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: COLORS.darkGreen }}>Pedidos</h2>
        <Btn onClick={() => setModal(true)}>+ Nuevo Pedido</Btn>
      </div>

      <AlertBanner alerts={alerts} area="Pedidos" />

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
        {statuses.map(s => (
          <button key={s} onClick={() => setFilter(s)} style={{ padding: "7px 16px", borderRadius: 20, border: "1.5px solid", borderColor: filter === s ? COLORS.darkGreen : "#ddd", background: filter === s ? COLORS.darkGreen : "#fff", color: filter === s ? "#fff" : "#666", fontSize: 13, cursor: "pointer", fontWeight: filter === s ? 600 : 400 }}>{s}</button>
        ))}
      </div>

      <Card style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 700 }}>
          <thead>
            <tr style={{ background: COLORS.lightBeige }}>
              {["# Pedido", "Cliente", "Almacén", "Fecha", "Productos", "Total", "Estado", "Acción"].map(h => (
                <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: 12, fontWeight: 600, color: COLORS.darkGreen }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(o => {
              const cl = clients.find(c => c.id === o.clientId);
              const w = WAREHOUSES.find(ww => ww.id === o.warehouseId);
              return (
                <tr key={o.id} style={{ borderBottom: "1px solid #f5f5f5" }}>
                  <td style={{ padding: "12px 14px", fontSize: 13, fontWeight: 600, color: COLORS.medGreen }}>#{String(o.id).slice(-4)}</td>
                  <td style={{ padding: "12px 14px", fontSize: 13 }}>{cl?.comercial || "—"}</td>
                  <td style={{ padding: "12px 14px", fontSize: 12, color: "#888" }}>{w?.name || "—"}</td>
                  <td style={{ padding: "12px 14px", fontSize: 13, color: "#666" }}>{o.date}</td>
                  <td style={{ padding: "12px 14px", fontSize: 13, color: "#666" }}>{o.items.length} línea(s)</td>
                  <td style={{ padding: "12px 14px", fontSize: 13, fontWeight: 700, color: COLORS.darkGreen }}>{fmt(o.total)}</td>
                  <td style={{ padding: "12px 14px" }}><Badge status={o.status} /></td>
                  <td style={{ padding: "12px 14px" }}>
                    <select value={o.status} onChange={e => changeStatus(o, e.target.value)} style={{ padding: "5px 8px", border: "1.5px solid #ddd", borderRadius: 6, fontSize: 12, cursor: "pointer" }}>
                      {["Pendiente", "Aprobado", "Despachado", "Entregado", "Cancelado"].map(s => <option key={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && <EmptyState text="No hay pedidos" />}
      </Card>

      {modal && (
        <Modal title="Nuevo Pedido" onClose={() => setModal(false)}>
          <Select label="Cliente" value={form.clientId} onChange={e => setForm({ ...form, clientId: e.target.value })}>
            <option value="">— Seleccionar cliente —</option>
            {clients.map(c => <option key={c.id} value={c.id}>{c.comercial}</option>)}
          </Select>
          {form.clientId && specialPrices.some(s => s.clientId === +form.clientId) && (
            <div style={{ fontSize: 12, color: COLORS.darkGreen, background: COLORS.paleGreen, padding: "8px 12px", borderRadius: 8, marginTop: -10, marginBottom: 16 }}>💲 Este cliente tiene precios especiales — se aplican automáticamente.</div>
          )}
          <Select label="Almacén de Despacho" value={form.warehouseId} onChange={e => setForm({ ...form, warehouseId: e.target.value })}>
            {WAREHOUSES.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
          </Select>
          <Input label="Fecha" type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
          <Select label="Estado" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
            {["Pendiente", "Aprobado", "Despachado", "Entregado", "Cancelado"].map(s => <option key={s}>{s}</option>)}
          </Select>

          <div style={{ marginBottom: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <label style={{ fontSize: 13, fontWeight: 500, color: "#555" }}>Productos</label>
              <Btn variant="ghost" small onClick={addItem}>+ Agregar línea</Btn>
            </div>
            {form.items.map((item, i) => {
              const avail = item.productId && form.warehouseId ? (stockMap[+item.productId]?.[+form.warehouseId] ?? 0) : null;
              const exceeds = avail !== null && +item.qty > avail;
              const price = item.productId ? priceFor(item.productId) : null;
              const p = item.productId ? products.find(pp => pp.id === +item.productId) : null;
              const isSpecial = p && form.clientId && price !== p.price;
              return (
                <div key={i} style={{ marginBottom: 8 }}>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <select value={item.productId} onChange={e => updateItem(i, "productId", e.target.value)} style={{ flex: 2, padding: "8px 10px", border: "1.5px solid #ddd", borderRadius: 8, fontSize: 13 }}>
                      <option value="">— Producto —</option>
                      {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                    <input type="number" min="1" value={item.qty} onChange={e => updateItem(i, "qty", e.target.value)} style={{ width: 70, padding: "8px 10px", border: `1.5px solid ${exceeds ? COLORS.red : "#ddd"}`, borderRadius: 8, fontSize: 13 }} placeholder="Cant." />
                    <button onClick={() => removeItem(i)} style={{ background: "none", border: "none", color: COLORS.red, cursor: "pointer", fontSize: 18, lineHeight: 1 }}>×</button>
                  </div>
                  {item.productId && (
                    <div style={{ fontSize: 11, color: exceeds ? COLORS.red : "#aaa", marginTop: 3, marginLeft: 2 }}>
                      Precio: {fmt(price)} {isSpecial && <span style={{ color: COLORS.darkGreen, fontWeight: 600 }}>(especial)</span>} · Disponible: {avail} sacos {exceeds && "⚠️ excede stock"}
                    </div>
                  )}
                </div>
              );
            })}
            <div style={{ textAlign: "right", fontWeight: 700, color: COLORS.darkGreen, marginTop: 10, fontSize: 16 }}>Total: {fmt(calcTotal())}</div>
          </div>

          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
            <Btn variant="secondary" onClick={() => setModal(false)}>Cancelar</Btn>
            <Btn onClick={saveOrder}>Guardar Pedido</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ============================================================
// SALES MODULE
// ============================================================
const SalesModule = ({ orders, clients }) => {
  const [period, setPeriod] = useState("Mes");
  const sales = orders.filter(o => o.status === "Entregado");
  const total = sales.reduce((s, o) => s + o.total, 0);
  const avg = sales.length ? total / sales.length : 0;

  return (
    <div>
      <h2 style={{ margin: "0 0 24px", fontSize: 22, fontWeight: 700, color: COLORS.darkGreen }}>Ventas</h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 14, marginBottom: 20 }}>
        <StatCard icon="💰" value={fmt(total)} label="Total Ventas" color={COLORS.darkGreen} />
        <StatCard icon="🧾" value={sales.length} label="N° de Ventas" color={COLORS.medGreen} />
        <StatCard icon="📊" value={fmt(avg.toFixed(0))} label="Ticket Promedio" color={COLORS.brown} />
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
        {["Día", "Semana", "Mes", "Año"].map(p => (
          <button key={p} onClick={() => setPeriod(p)} style={{ padding: "7px 16px", borderRadius: 20, border: "1.5px solid", borderColor: period === p ? COLORS.darkGreen : "#ddd", background: period === p ? COLORS.darkGreen : "#fff", color: period === p ? "#fff" : "#666", fontSize: 13, cursor: "pointer" }}>{p}</button>
        ))}
      </div>

      <Card style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 500 }}>
          <thead>
            <tr style={{ background: COLORS.lightBeige }}>
              {["Fecha", "Cliente", "Productos", "Total", "Estado"].map(h => (
                <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: 12, fontWeight: 600, color: COLORS.darkGreen }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sales.map(o => {
              const cl = clients.find(c => c.id === o.clientId);
              return (
                <tr key={o.id} style={{ borderBottom: "1px solid #f5f5f5" }}>
                  <td style={{ padding: "12px 14px", fontSize: 13 }}>{o.date}</td>
                  <td style={{ padding: "12px 14px", fontSize: 13 }}>{cl?.comercial || "—"}</td>
                  <td style={{ padding: "12px 14px", fontSize: 13, color: "#666" }}>{o.items.length} línea(s)</td>
                  <td style={{ padding: "12px 14px", fontSize: 14, fontWeight: 700, color: COLORS.darkGreen }}>{fmt(o.total)}</td>
                  <td style={{ padding: "12px 14px" }}><Badge status="Pagado" /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {sales.length === 0 && <EmptyState text="No hay ventas registradas" />}
      </Card>
    </div>
  );
};

// ============================================================
// ACCOUNTS MODULE (avanzado: pagos parciales + historial)
// ============================================================
const PaymentModal = ({ account, client, onClose, onSave }) => {
  const pending = accountPending(account);
  const [amount, setAmount] = useState(pending);
  const [method, setMethod] = useState("Efectivo");
  const [date, setDate] = useState(todayStr);

  const submit = () => {
    if (!amount || +amount <= 0) return;
    onSave({ date, amount: Math.min(+amount, pending), method });
    onClose();
  };

  return (
    <Modal title={`Registrar Pago — ${client?.comercial || ""}`} onClose={onClose}>
      <div style={{ background: COLORS.lightBeige, borderRadius: 10, padding: "12px 16px", marginBottom: 18, display: "flex", justifyContent: "space-between" }}>
        <span style={{ fontSize: 13, color: "#666" }}>Saldo pendiente</span>
        <span style={{ fontSize: 16, fontWeight: 700, color: COLORS.darkGreen }}>{fmt(pending)}</span>
      </div>
      <Input label="Monto a pagar (S/)" type="number" max={pending} value={amount} onChange={e => setAmount(e.target.value)} />
      <Select label="Método de Pago" value={method} onChange={e => setMethod(e.target.value)}>
        <option>Efectivo</option><option>Transferencia</option><option>Depósito</option><option>Yape/Plin</option><option>Cheque</option>
      </Select>
      <Input label="Fecha de Pago" type="date" value={date} onChange={e => setDate(e.target.value)} />
      <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
        <Btn variant="secondary" onClick={onClose}>Cancelar</Btn>
        <Btn onClick={submit}>Registrar Pago</Btn>
      </div>
    </Modal>
  );
};

const AccountHistoryModal = ({ account, client, onClose }) => (
  <Modal title={`Historial de Pagos — ${client?.comercial || ""}`} onClose={onClose}>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 18 }}>
      <div style={{ background: COLORS.lightBeige, borderRadius: 10, padding: "12px 14px" }}>
        <div style={{ fontSize: 11, color: "#888" }}>Monto Original</div>
        <div style={{ fontSize: 16, fontWeight: 700, color: COLORS.darkGreen }}>{fmt(account.amount)}</div>
      </div>
      <div style={{ background: COLORS.redBg, borderRadius: 10, padding: "12px 14px" }}>
        <div style={{ fontSize: 11, color: COLORS.red }}>Saldo Pendiente</div>
        <div style={{ fontSize: 16, fontWeight: 700, color: COLORS.red }}>{fmt(accountPending(account))}</div>
      </div>
    </div>
    <div style={{ fontSize: 12, color: "#888", marginBottom: 12 }}>Emitido: {account.issued} · Vence: {account.due}</div>
    <h4 style={{ fontSize: 14, color: COLORS.darkGreen, margin: "0 0 10px" }}>Pagos Registrados</h4>
    {account.payments.length === 0 && <div style={{ fontSize: 13, color: "#aaa" }}>Sin pagos registrados aún.</div>}
    {account.payments.map((p, i) => (
      <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #f5f5f5" }}>
        <div>
          <div style={{ fontSize: 13 }}>{p.date}</div>
          <div style={{ fontSize: 11, color: "#aaa" }}>{p.method}</div>
        </div>
        <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.medGreen }}>{fmt(p.amount)}</div>
      </div>
    ))}
  </Modal>
);

const AccountsModule = ({ accounts, setAccounts, clients, alerts }) => {
  const [payModal, setPayModal] = useState(null);
  const [historyModal, setHistoryModal] = useState(null);
  const [filter, setFilter] = useState("Todos");

  const total = accounts.reduce((s, a) => s + accountPending(a), 0);
  const overdue = accounts.filter(a => accountStatus(a) === "Vencido").reduce((s, a) => s + accountPending(a), 0);
  const near = accounts.filter(a => accountStatus(a) === "Próximo a vencer").reduce((s, a) => s + accountPending(a), 0);

  const statuses = ["Todos", "Al día", "Próximo a vencer", "Vencido", "Pagado"];
  const filtered = accounts.filter(a => filter === "Todos" || accountStatus(a) === filter);

  const registerPayment = (accountId, payment) => {
    setAccounts(accounts.map(a => a.id === accountId ? { ...a, payments: [...a.payments, payment] } : a));
  };

  return (
    <div>
      <h2 style={{ margin: "0 0 24px", fontSize: 22, fontWeight: 700, color: COLORS.darkGreen }}>Cuentas por Cobrar</h2>

      <AlertBanner alerts={alerts} area="Cobranzas" />
      <AlertBanner alerts={alerts} area="Crédito" />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 14, marginBottom: 20 }}>
        <StatCard icon="📑" value={fmt(total)} label="Total Pendiente" color={COLORS.darkGreen} />
        <StatCard icon="⚠️" value={fmt(overdue)} label="Vencido" color={COLORS.red} />
        <StatCard icon="⏰" value={fmt(near)} label="Próximo a Vencer" color={COLORS.amber} />
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
        {statuses.map(s => (
          <button key={s} onClick={() => setFilter(s)} style={{ padding: "7px 16px", borderRadius: 20, border: "1.5px solid", borderColor: filter === s ? COLORS.darkGreen : "#ddd", background: filter === s ? COLORS.darkGreen : "#fff", color: filter === s ? "#fff" : "#666", fontSize: 13, cursor: "pointer", fontWeight: filter === s ? 600 : 400 }}>{s}</button>
        ))}
      </div>

      <Card style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 680 }}>
          <thead>
            <tr style={{ background: COLORS.lightBeige }}>
              {["Cliente", "Monto Total", "Pagado", "Pendiente", "Vencimiento", "Estado", "Acciones"].map(h => (
                <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: 12, fontWeight: 600, color: COLORS.darkGreen }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(a => {
              const cl = clients.find(c => c.id === a.clientId);
              const paid = a.payments.reduce((s, p) => s + p.amount, 0);
              const pending = accountPending(a);
              const status = accountStatus(a);
              return (
                <tr key={a.id} style={{ borderBottom: "1px solid #f5f5f5" }}>
                  <td style={{ padding: "12px 14px", fontSize: 13, fontWeight: 500 }}>{cl?.comercial || "—"}</td>
                  <td style={{ padding: "12px 14px", fontSize: 13 }}>{fmt(a.amount)}</td>
                  <td style={{ padding: "12px 14px", fontSize: 13, color: COLORS.medGreen }}>{fmt(paid)}</td>
                  <td style={{ padding: "12px 14px", fontSize: 13, fontWeight: 700, color: pending > 0 ? COLORS.red : "#aaa" }}>{fmt(pending)}</td>
                  <td style={{ padding: "12px 14px", fontSize: 13 }}>{a.due}</td>
                  <td style={{ padding: "12px 14px" }}><Badge status={status} /></td>
                  <td style={{ padding: "12px 14px" }}>
                    <div style={{ display: "flex", gap: 6 }}>
                      {pending > 0 && <Btn variant="ghost" small onClick={() => setPayModal(a)}>💳 Pagar</Btn>}
                      <Btn variant="ghost" small onClick={() => setHistoryModal(a)}>📜</Btn>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && <EmptyState text="No hay cuentas con este filtro" />}
      </Card>

      {payModal && (
        <PaymentModal account={payModal} client={clients.find(c => c.id === payModal.clientId)} onClose={() => setPayModal(null)} onSave={p => registerPayment(payModal.id, p)} />
      )}
      {historyModal && (
        <AccountHistoryModal account={historyModal} client={clients.find(c => c.id === historyModal.clientId)} onClose={() => setHistoryModal(null)} />
      )}
    </div>
  );
};

// ============================================================
// REPORTS MODULE
// ============================================================
const ReportsModule = ({ orders, clients, products, accounts, movements, stockMap }) => {
  const [type, setType] = useState("ventas");

  const clientSales = clients.map(c => ({ name: c.comercial, total: orders.filter(o => o.clientId === c.id && o.status === "Entregado").reduce((s, o) => s + o.total, 0) })).sort((a, b) => b.total - a.total);
  const productSales = products.map(p => ({
    name: p.name,
    qty: orders.reduce((s, o) => s + o.items.filter(i => i.productId === p.id).reduce((ss, i) => ss + i.qty, 0), 0),
    revenue: orders.reduce((s, o) => s + o.items.filter(i => i.productId === p.id).reduce((ss, i) => ss + i.qty * i.price, 0), 0)
  })).sort((a, b) => b.revenue - a.revenue);

  const types = [
    { id: "ventas", label: "Ventas por Fecha" },
    { id: "clientes", label: "Clientes Rentables" },
    { id: "productos", label: "Productos Vendidos" },
    { id: "inventario", label: "Valorización de Inventario" },
    { id: "cobranza", label: "Cobranza" },
  ];

  const inventoryValue = products.map(p => ({ name: p.name, qty: stockTotal(stockMap, p.id), value: stockTotal(stockMap, p.id) * p.price }));
  const totalInvValue = inventoryValue.reduce((s, i) => s + i.value, 0);

  return (
    <div>
      <h2 style={{ margin: "0 0 24px", fontSize: 22, fontWeight: 700, color: COLORS.darkGreen }}>Reportes</h2>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
        {types.map(t => (
          <button key={t.id} onClick={() => setType(t.id)} style={{ padding: "9px 18px", borderRadius: 20, border: "1.5px solid", borderColor: type === t.id ? COLORS.darkGreen : "#ddd", background: type === t.id ? COLORS.darkGreen : "#fff", color: type === t.id ? "#fff" : "#666", fontSize: 13, cursor: "pointer" }}>{t.label}</button>
        ))}
      </div>

      <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
        <Btn variant="secondary" small>📄 Exportar PDF</Btn>
        <Btn variant="ghost" small>📊 Exportar Excel</Btn>
      </div>

      {type === "ventas" && (
        <Card style={{ overflowX: "auto" }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 600, color: COLORS.darkGreen }}>Ventas por Fecha</h3>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 500 }}>
            <thead><tr style={{ background: COLORS.lightBeige }}>{["Fecha", "# Pedido", "Cliente", "Total", "Estado"].map(h => <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: 12, fontWeight: 600, color: COLORS.darkGreen }}>{h}</th>)}</tr></thead>
            <tbody>
              {orders.map(o => {
                const cl = clients.find(c => c.id === o.clientId);
                return (
                  <tr key={o.id} style={{ borderBottom: "1px solid #f5f5f5" }}>
                    <td style={{ padding: "10px 14px", fontSize: 13 }}>{o.date}</td>
                    <td style={{ padding: "10px 14px", fontSize: 13, fontWeight: 600, color: COLORS.medGreen }}>#{String(o.id).slice(-4)}</td>
                    <td style={{ padding: "10px 14px", fontSize: 13 }}>{cl?.comercial}</td>
                    <td style={{ padding: "10px 14px", fontSize: 13, fontWeight: 700, color: COLORS.darkGreen }}>{fmt(o.total)}</td>
                    <td style={{ padding: "10px 14px" }}><Badge status={o.status} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Card>
      )}

      {type === "clientes" && (
        <Card>
          <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 600, color: COLORS.darkGreen }}>Clientes más Rentables</h3>
          {clientSales.map((c, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid #f5f5f5" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: COLORS.lightBeige, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: COLORS.darkGreen, fontSize: 13 }}>{i + 1}</div>
                <span style={{ fontSize: 14 }}>{c.name}</span>
              </div>
              <span style={{ fontSize: 16, fontWeight: 700, color: COLORS.darkGreen }}>{fmt(c.total)}</span>
            </div>
          ))}
        </Card>
      )}

      {type === "productos" && (
        <Card>
          <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 600, color: COLORS.darkGreen }}>Productos más Vendidos</h3>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead><tr style={{ background: COLORS.lightBeige }}>{["Producto", "Cantidad (sacos)", "Ingresos"].map(h => <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: 12, fontWeight: 600, color: COLORS.darkGreen }}>{h}</th>)}</tr></thead>
            <tbody>
              {productSales.map((p, i) => (
                <tr key={i} style={{ borderBottom: "1px solid #f5f5f5" }}>
                  <td style={{ padding: "12px 14px", fontSize: 13 }}>{p.name}</td>
                  <td style={{ padding: "12px 14px", fontSize: 13, fontWeight: 600 }}>{p.qty}</td>
                  <td style={{ padding: "12px 14px", fontSize: 13, fontWeight: 700, color: COLORS.darkGreen }}>{fmt(p.revenue)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {type === "inventario" && (
        <Card>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, color: COLORS.darkGreen }}>Valorización de Inventario</h3>
            <span style={{ fontSize: 18, fontWeight: 800, color: COLORS.darkGreen }}>{fmt(totalInvValue)}</span>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead><tr style={{ background: COLORS.lightBeige }}>{["Producto", "Stock (sacos)", "Valor"].map(h => <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: 12, fontWeight: 600, color: COLORS.darkGreen }}>{h}</th>)}</tr></thead>
            <tbody>
              {inventoryValue.map((p, i) => (
                <tr key={i} style={{ borderBottom: "1px solid #f5f5f5" }}>
                  <td style={{ padding: "12px 14px", fontSize: 13 }}>{p.name}</td>
                  <td style={{ padding: "12px 14px", fontSize: 13 }}>{p.qty}</td>
                  <td style={{ padding: "12px 14px", fontSize: 13, fontWeight: 700, color: COLORS.darkGreen }}>{fmt(p.value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {type === "cobranza" && (
        <Card>
          <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 600, color: COLORS.darkGreen }}>Estado de Cobranza</h3>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead><tr style={{ background: COLORS.lightBeige }}>{["Cliente", "Monto", "Pagado", "Pendiente", "Estado"].map(h => <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: 12, fontWeight: 600, color: COLORS.darkGreen }}>{h}</th>)}</tr></thead>
            <tbody>
              {accounts.map(a => {
                const cl = clients.find(c => c.id === a.clientId);
                const paid = a.payments.reduce((s, p) => s + p.amount, 0);
                return (
                  <tr key={a.id} style={{ borderBottom: "1px solid #f5f5f5" }}>
                    <td style={{ padding: "12px 14px", fontSize: 13 }}>{cl?.comercial}</td>
                    <td style={{ padding: "12px 14px", fontSize: 13 }}>{fmt(a.amount)}</td>
                    <td style={{ padding: "12px 14px", fontSize: 13, color: COLORS.medGreen }}>{fmt(paid)}</td>
                    <td style={{ padding: "12px 14px", fontSize: 13, fontWeight: 700, color: COLORS.red }}>{fmt(accountPending(a))}</td>
                    <td style={{ padding: "12px 14px" }}><Badge status={accountStatus(a)} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );
};

// ============================================================
// SETTINGS MODULE
// ============================================================
const SettingsModule = () => {
  const [config, setConfig] = useState({ name: "Molino Buena Raza", ruc: "20789654321", address: "Av. Industrial 123, Trujillo", phone: "(044) 456-789", email: "ventas@molinobuena.com", web: "www.molinobuena.com" });
  const [saved, setSaved] = useState(false);
  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };
  const F = ({ label, field, ...rest }) => <Input label={label} value={config[field] || ""} onChange={e => setConfig({ ...config, [field]: e.target.value })} {...rest} />;

  return (
    <div>
      <h2 style={{ margin: "0 0 24px", fontSize: 22, fontWeight: 700, color: COLORS.darkGreen }}>Configuración</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
        <Card>
          <h3 style={{ margin: "0 0 20px", fontSize: 16, fontWeight: 600, color: COLORS.darkGreen }}>🏢 Datos de la Empresa</h3>
          <F label="Razón Social" field="name" />
          <F label="RUC" field="ruc" />
          <F label="Dirección" field="address" />
          <F label="Teléfono" field="phone" />
          <F label="Correo" field="email" type="email" />
          <F label="Sitio Web" field="web" />
          {saved && <div style={{ background: COLORS.paleGreen, color: "#27500A", padding: "10px 14px", borderRadius: 8, fontSize: 13, marginBottom: 12, fontWeight: 500 }}>✅ Cambios guardados correctamente</div>}
          <Btn onClick={save}>💾 Guardar Cambios</Btn>
        </Card>

        <Card>
          <h3 style={{ margin: "0 0 20px", fontSize: 16, fontWeight: 600, color: COLORS.darkGreen }}>🏭 Almacenes</h3>
          {WAREHOUSES.map(w => (
            <div key={w.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 0", borderBottom: "1px solid #f5f5f5" }}>
              <span style={{ fontSize: 18 }}>🏬</span>
              <span style={{ fontSize: 13 }}>{w.name}</span>
            </div>
          ))}
          <div style={{ fontSize: 11, color: "#aaa", marginTop: 10 }}>Gestión de almacenes disponible próximamente.</div>
        </Card>

        <Card>
          <h3 style={{ margin: "0 0 20px", fontSize: 16, fontWeight: 600, color: COLORS.darkGreen }}>👤 Cuenta de Usuario</h3>
          <Input label="Nombre de usuario" defaultValue="admin" />
          <Input label="Correo" defaultValue="admin@molinobuena.com" type="email" />
          <Input label="Nueva contraseña" type="password" placeholder="Dejar vacío para no cambiar" />
          <Input label="Confirmar contraseña" type="password" />
          <Btn>Actualizar Cuenta</Btn>
        </Card>

        <Card>
          <h3 style={{ margin: "0 0 20px", fontSize: 16, fontWeight: 600, color: COLORS.darkGreen }}>ℹ️ Información del Sistema</h3>
          {[["Versión", "2.0.0 (ERP)"], ["Framework", "React + Tailwind CSS"], ["Backend", "Laravel 12 API"], ["Base de datos", "MySQL 8.0"], ["Autenticación", "Laravel Sanctum"], ["Última actualización", "Jun 2025"]].map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #f5f5f5", fontSize: 13 }}>
              <span style={{ color: "#888" }}>{k}</span>
              <span style={{ fontWeight: 500 }}>{v}</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
};

// ============================================================
// MAIN APP
// ============================================================
export default function App() {
  const [logged, setLogged] = useState(false);
  const [active, setActive] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [clients, setClients] = useState(initialClients);
  const [products, setProducts] = useState(initialProducts);
  const [movements, setMovements] = useState(initialMovements);
  const [orders, setOrders] = useState(initialOrders);
  const [accounts, setAccounts] = useState(initialAccounts);
  const [specialPrices, setSpecialPrices] = useState(initialSpecialPrices);

  const stockMap = useMemo(() => computeStock(movements, products, WAREHOUSES), [movements, products]);
  const alerts = useMemo(() => buildAlerts({ accounts, products, stockMap, orders, clients }), [accounts, products, stockMap, orders, clients]);

  if (!logged) return <LoginPage onLogin={() => setLogged(true)} />;

  const pageContent = {
    dashboard: <Dashboard clients={clients} products={products} orders={orders} accounts={accounts} stockMap={stockMap} alerts={alerts} setActive={setActive} />,
    clients: <ClientsModule clients={clients} setClients={setClients} orders={orders} accounts={accounts} products={products} specialPrices={specialPrices} setSpecialPrices={setSpecialPrices} />,
    products: <ProductsModule products={products} setProducts={setProducts} stockMap={stockMap} setActive={setActive} />,
    inventory: <InventoryModule movements={movements} setMovements={setMovements} products={products} stockMap={stockMap} alerts={alerts} />,
    orders: <OrdersModule orders={orders} setOrders={setOrders} clients={clients} products={products} specialPrices={specialPrices} stockMap={stockMap} movements={movements} setMovements={setMovements} alerts={alerts} />,
    sales: <SalesModule orders={orders} clients={clients} />,
    accounts: <AccountsModule accounts={accounts} setAccounts={setAccounts} clients={clients} alerts={alerts} />,
    reports: <ReportsModule orders={orders} clients={clients} products={products} accounts={accounts} movements={movements} stockMap={stockMap} />,
    settings: <SettingsModule />,
  };

  return (
    <div style={{ minHeight: "100vh", background: "#F8F9FA", fontFamily: "system-ui, -apple-system, sans-serif" }}>
      <Sidebar active={active} setActive={setActive} open={sidebarOpen} setOpen={setSidebarOpen} />

      <div style={{ marginLeft: typeof window !== "undefined" && window.innerWidth >= 768 ? 240 : 0, minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <div style={{ background: "#fff", borderBottom: "1px solid #eee", padding: "0 20px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 50 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer", color: COLORS.darkGreen }}>☰</button>
            <span style={{ fontSize: 15, fontWeight: 600, color: COLORS.darkGreen }}>{NAV.find(n => n.id === active)?.label}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <NotificationBell alerts={alerts} setActive={setActive} />
            <div style={{ fontSize: 12, color: "#888" }}>{TODAY.toLocaleDateString("es-PE", { weekday: "short", day: "numeric", month: "short", year: "numeric" })}</div>
            <div style={{ width: 36, height: 36, background: COLORS.darkGreen, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 14 }}>A</div>
          </div>
        </div>

        <div style={{ flex: 1, padding: "24px 20px" }}>
          {pageContent[active]}
        </div>
      </div>
    </div>
  );
}
