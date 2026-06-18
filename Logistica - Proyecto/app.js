const roles = [
  "Solicitante",
  "Aprobador de Área",
  "Finanzas / Tesorería",
  "Compras",
  "Almacén",
  "Activos Fijos",
  "Transporte",
  "Legal",
  "Gerencia",
  "Administrador del Sistema"
];

const modules = [
  ["dashboard", "Dashboard", "Resumen operativo del proceso de compras", "▦"],
  ["solicitudes", "Solicitudes", "Registro y seguimiento de requerimientos", "□"],
  ["aprobaciones", "Aprobaciones", "Jefatura y validación financiera", "✓"],
  ["stock", "Catálogo de Stock", "Disponibilidad, reserva y derivación", "▤"],
  ["compras", "Programación de Compras", "Asignación, prioridad y seguimiento", "◴"],
  ["proveedores", "Proveedores", "Registro y condiciones comerciales", "◇"],
  ["cotizaciones", "Cotizaciones", "Comparativo y selección de proveedor", "≡"],
  ["ordenes", "Órdenes de Compra", "Generación, envío y aceptación", "№"],
  ["contratos", "Contratos", "Legal, proveedor, gerencia y archivo", "§"],
  ["recepcion", "Recepción", "Ingreso de materiales y conformidad", "⇣"],
  ["entregas", "Entregas", "Livianas, pesadas y conformidad", "⇢"],
  ["activos", "Activos Fijos", "Código patrimonial y activación", "⌑"],
  ["transporte", "Transporte", "Rutas, vehículos y traslado pesado", "↬"],
  ["devoluciones", "Devoluciones", "No conformidades y cambios", "↺"],
  ["reportes", "Reportes", "Indicadores y exportación", "▧"],
  ["admin", "Administración", "Parámetros, roles y auditoría", "⚙"]
];

const roleAccess = {
  "Solicitante": ["dashboard", "solicitudes", "reportes"],
  "Aprobador de Área": ["dashboard", "solicitudes", "aprobaciones", "reportes"],
  "Finanzas / Tesorería": ["dashboard", "aprobaciones", "reportes"],
  "Compras": ["dashboard", "compras", "proveedores", "cotizaciones", "ordenes", "contratos", "devoluciones", "reportes"],
  "Almacén": ["dashboard", "stock", "recepcion", "entregas", "devoluciones", "reportes"],
  "Activos Fijos": ["dashboard", "activos", "entregas", "reportes"],
  "Transporte": ["dashboard", "transporte", "entregas", "reportes"],
  "Legal": ["dashboard", "contratos", "reportes"],
  "Gerencia": ["dashboard", "contratos", "reportes"],
  "Administrador del Sistema": modules.map(([id]) => id)
};

const stateTone = {
  "Borrador": "warn",
  "Enviado": "info",
  "En revisión de Jefatura": "info",
  "Observado por Jefatura": "warn",
  "Rechazado por Jefatura": "danger",
  "Aprobado por Jefatura": "ok",
  "En validación financiera": "info",
  "Observado por Tesorería": "warn",
  "Rechazado por Tesorería": "danger",
  "Aprobado financieramente": "ok",
  "En verificación de stock": "info",
  "Stock disponible": "ok",
  "Stock reservado": "ok",
  "Sin stock": "warn",
  "Derivado a compra": "warn",
  "En programación de compra": "info",
  "En cotización": "info",
  "Proveedor seleccionado": "ok",
  "Orden de compra generada": "ok",
  "En contrato": "info",
  "Contrato aprobado": "ok",
  "En espera de entrega del proveedor": "warn",
  "Recepcionado": "ok",
  "En preparación de entrega": "info",
  "En entrega": "info",
  "Entregado": "ok",
  "En activación de activo": "warn",
  "Completado": "ok",
  "En devolución": "danger",
  "Cancelado": "danger"
};

const initialData = {
  session: null,
  activeView: "dashboard",
  parameters: {
    ocMinimum: 1500,
    currency: "PEN",
    approvalsRequireReason: true,
    deliveryEvidenceRequired: true
  },
  products: [
    { id: "P-001", name: "Laptop empresarial 14 pulgadas", unit: "Unidad", available: 0, reserved: 0, min: 3, location: "A-01", active: true, heavy: false },
    { id: "P-002", name: "Tóner negro HP 206A", unit: "Unidad", available: 18, reserved: 3, min: 5, location: "B-12", active: false, heavy: false },
    { id: "P-003", name: "Silla ergonómica operativa", unit: "Unidad", available: 2, reserved: 0, min: 4, location: "C-04", active: true, heavy: true },
    { id: "P-004", name: "Servicio de mantenimiento eléctrico", unit: "Servicio", available: 0, reserved: 0, min: 0, location: "No aplica", active: false, heavy: false }
  ],
  providers: [
    { id: "PR-001", ruc: "20547896321", name: "Tecnología Andina SAC", contact: "Lucía Paredes", phone: "999 421 887", email: "ventas@tecandina.pe", bank: "BCP", credit: 15, line: "Tecnología", status: "Activo" },
    { id: "PR-002", ruc: "20614578210", name: "Equipamiento Integral SRL", contact: "Renato Díaz", phone: "988 321 543", email: "comercial@equipaintegral.pe", bank: "Interbank", credit: 30, line: "Mobiliario", status: "Activo" },
    { id: "PR-003", ruc: "20441022987", name: "Logística Norte EIRL", contact: "Carla Medina", phone: "955 782 333", email: "operaciones@lognorte.pe", bank: "BBVA", credit: 7, line: "Transporte", status: "Activo" }
  ],
  requests: [
    {
      id: "REQ-2026-0001",
      date: "2026-06-12",
      area: "Dirección de Tecnología",
      requester: "Patricia Ramos",
      phone: "987 654 321",
      costCenter: "CC-DTI-001",
      type: "Bien",
      priority: "Alta",
      justification: "Renovación de equipo para soporte de servicios críticos.",
      status: "Derivado a compra",
      treasuryLocked: true,
      estimatedAmount: 4200,
      requiresContract: true,
      buyer: "Marcos Vega",
      purchaseType: "Compra directa",
      dueDate: "2026-06-20",
      items: [{ productId: "P-001", name: "Laptop empresarial 14 pulgadas", qty: 2, unit: "Unidad", spec: "Core i7, 16GB RAM, SSD 512GB" }],
      docs: ["Informe técnico.pdf"],
      history: [
        auditItem("Patricia Ramos", "Solicitante", "Solicitud creada", "Borrador", "Enviado", "Registro inicial"),
        auditItem("Rosa Salas", "Aprobador de Área", "Aprobación de jefatura", "En revisión de Jefatura", "Aprobado por Jefatura", "Conforme"),
        auditItem("Mario Castro", "Finanzas / Tesorería", "Validación presupuestal", "En validación financiera", "Aprobado financieramente", "Presupuesto disponible"),
        auditItem("Elena Torres", "Almacén", "Verificación de stock", "En verificación de stock", "Derivado a compra", "Sin stock disponible")
      ]
    },
    {
      id: "REQ-2026-0002",
      date: "2026-06-13",
      area: "Laboratorio Central",
      requester: "Diego Navarro",
      phone: "944 118 220",
      costCenter: "CC-LAB-003",
      type: "Bien",
      priority: "Media",
      justification: "Reposición de insumos de impresión para reportes de laboratorio.",
      status: "Stock reservado",
      treasuryLocked: true,
      estimatedAmount: 560,
      requiresContract: false,
      buyer: "",
      purchaseType: "",
      dueDate: "2026-06-21",
      items: [{ productId: "P-002", name: "Tóner negro HP 206A", qty: 4, unit: "Unidad", spec: "Original o compatible certificado" }],
      docs: [],
      history: [
        auditItem("Diego Navarro", "Solicitante", "Solicitud creada", "Borrador", "Enviado", "Registro inicial"),
        auditItem("Rosa Salas", "Aprobador de Área", "Aprobación de jefatura", "En revisión de Jefatura", "Aprobado por Jefatura", "Conforme"),
        auditItem("Mario Castro", "Finanzas / Tesorería", "Validación presupuestal", "En validación financiera", "Aprobado financieramente", "Presupuesto disponible"),
        auditItem("Elena Torres", "Almacén", "Reserva de stock", "En verificación de stock", "Stock reservado", "Reserva generada")
      ]
    },
    {
      id: "REQ-2026-0003",
      date: "2026-06-17",
      area: "Servicios Generales",
      requester: "Andrea Ruiz",
      phone: "933 441 200",
      costCenter: "CC-SG-002",
      type: "Servicio",
      priority: "Crítica",
      justification: "Corrección de tablero eléctrico con riesgo operativo.",
      status: "En revisión de Jefatura",
      treasuryLocked: false,
      estimatedAmount: 980,
      requiresContract: false,
      buyer: "",
      purchaseType: "",
      dueDate: "2026-06-18",
      items: [{ productId: "P-004", name: "Servicio de mantenimiento eléctrico", qty: 1, unit: "Servicio", spec: "Diagnóstico, reparación y pruebas" }],
      docs: ["Solicitud de emergencia.pdf"],
      history: [auditItem("Andrea Ruiz", "Solicitante", "Solicitud creada", "Borrador", "Enviado", "Emergencia operativa")]
    }
  ],
  quotes: [
    { id: "COT-001", requestId: "REQ-2026-0001", providerId: "PR-001", amount: 4050, deliveryDays: 5, warranty: "12 meses", payment: "Crédito 15 días", selected: true },
    { id: "COT-002", requestId: "REQ-2026-0001", providerId: "PR-002", amount: 4380, deliveryDays: 7, warranty: "24 meses", payment: "Contado", selected: false }
  ],
  orders: [
    { id: "OC-2026-0001", requestId: "REQ-2026-0001", providerId: "PR-001", subtotal: 3432.2, igv: 617.8, total: 4050, status: "Orden enviada al proveedor", payment: "Crédito 15 días", accepted: false }
  ],
  contracts: [
    { id: "CON-2026-0001", orderId: "OC-2026-0001", providerId: "PR-001", type: "Suministro", object: "Adquisición de laptops empresariales", amount: 4050, status: "En revisión legal", version: 1, legal: "Pendiente", providerSign: "Pendiente", managementSign: "Pendiente" }
  ],
  receptions: [],
  deliveries: [
    { id: "ENT-001", requestId: "REQ-2026-0002", type: "Liviana", status: "Pendiente de preparación", assignee: "Operario A", destination: "Laboratorio Central", evidence: "" }
  ],
  assets: [],
  transports: [],
  returns: [],
  audit: []
};

let state = loadState();

function auditItem(user, role, action, from, to, comment) {
  const stamp = new Date().toISOString();
  return { user, role, action, from, to, comment, stamp };
}

function loadState() {
  const stored = localStorage.getItem("comprasMvpState");
  if (!stored) {
    const seeded = structuredClone(initialData);
    seeded.audit = seeded.requests.flatMap((request) => request.history.map((item) => ({ ...item, requestId: request.id })));
    return seeded;
  }
  return JSON.parse(stored);
}

function saveState() {
  localStorage.setItem("comprasMvpState", JSON.stringify(state));
}

function money(value) {
  return `S/ ${Number(value || 0).toLocaleString("es-PE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function fmtDate(value) {
  return new Intl.DateTimeFormat("es-PE", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}

function byId(id) {
  return document.getElementById(id);
}

function chip(status) {
  return `<span class="chip ${stateTone[status] || ""}">${status}</span>`;
}

function priorityChip(priority) {
  const tone = priority === "Crítica" ? "danger" : priority === "Alta" ? "warn" : "info";
  return `<span class="chip ${tone}">${priority}</span>`;
}

function providerName(id) {
  return state.providers.find((p) => p.id === id)?.name || "Sin proveedor";
}

function requestById(id) {
  return state.requests.find((request) => request.id === id);
}

function addAudit(request, action, from, to, comment = "") {
  const item = auditItem(state.session?.user || "Sistema", state.session?.role || "Sistema", action, from, to, comment);
  if (request) {
    request.history.unshift(item);
    state.audit.unshift({ ...item, requestId: request.id });
  } else {
    state.audit.unshift({ ...item, requestId: "Sistema" });
  }
}

function setRequestStatus(request, to, action, comment) {
  const from = request.status;
  request.status = to;
  addAudit(request, action, from, to, comment);
  saveState();
  render();
}

function can(view) {
  const role = state.session?.role;
  return role && roleAccess[role]?.includes(view);
}

function init() {
  byId("roleSelect").innerHTML = roles.map((role) => `<option>${role}</option>`).join("");
  byId("loginForm").addEventListener("submit", (event) => {
    event.preventDefault();
    state.session = { role: byId("roleSelect").value, user: byId("userName").value || "Usuario Demo" };
    state.activeView = "dashboard";
    saveState();
    renderShell();
  });
  byId("logoutBtn").addEventListener("click", () => {
    state.session = null;
    saveState();
    renderShell();
  });
  byId("menuToggle").addEventListener("click", () => document.querySelector(".sidebar").classList.toggle("open"));
  byId("modalClose").addEventListener("click", closeModal);
  byId("modal").addEventListener("click", (event) => {
    if (event.target.id === "modal") closeModal();
  });
  renderShell();
}

function renderShell() {
  const logged = Boolean(state.session);
  byId("login").classList.toggle("hidden", logged);
  byId("app").classList.toggle("hidden", !logged);
  if (!logged) return;
  byId("sessionRole").textContent = `${state.session.user} · ${state.session.role}`;
  renderNav();
  render();
}

function renderNav() {
  const allowed = modules.filter(([id]) => can(id));
  byId("nav").innerHTML = allowed.map(([id, label, , icon]) => `
    <button class="nav-button ${state.activeView === id ? "active" : ""}" data-view="${id}" type="button">
      <span>${icon}</span><span>${label}</span>
    </button>
  `).join("");
  document.querySelectorAll(".nav-button").forEach((button) => {
    button.addEventListener("click", () => {
      state.activeView = button.dataset.view;
      document.querySelector(".sidebar").classList.remove("open");
      saveState();
      render();
    });
  });
}

function render() {
  if (!can(state.activeView)) state.activeView = "dashboard";
  const module = modules.find(([id]) => id === state.activeView);
  byId("viewTitle").textContent = module[1];
  byId("viewSubtitle").textContent = module[2];
  renderAlerts();
  const renderers = {
    dashboard: renderDashboard,
    solicitudes: renderRequests,
    aprobaciones: renderApprovals,
    stock: renderStock,
    compras: renderPurchases,
    proveedores: renderProviders,
    cotizaciones: renderQuotes,
    ordenes: renderOrders,
    contratos: renderContracts,
    recepcion: renderReception,
    entregas: renderDeliveries,
    activos: renderAssets,
    transporte: renderTransport,
    devoluciones: renderReturns,
    reportes: renderReports,
    admin: renderAdmin
  };
  byId("content").innerHTML = renderers[state.activeView]();
  bindViewActions();
  renderNav();
}

function renderAlerts() {
  const late = state.requests.filter((request) => request.status !== "Completado" && new Date(request.dueDate) < new Date(today()));
  const pendingContracts = state.contracts.filter((contract) => contract.status !== "Firmado" && contract.status !== "Archivado").length;
  byId("alerts").innerHTML = `
    ${late.length ? `<div class="notice"><strong>${late.length} requerimiento(s) con alerta de atraso.</strong><span>${late.map((r) => r.id).join(", ")}</span></div>` : ""}
    ${pendingContracts ? `<div class="notice"><strong>${pendingContracts} contrato(s) pendientes de aprobación o firma.</strong><span>Revise Legal y Gerencia.</span></div>` : ""}
  `;
}

function renderDashboard() {
  const total = state.requests.length;
  const pending = state.requests.filter((r) => !["Completado", "Cancelado"].includes(r.status)).length;
  const approved = state.requests.filter((r) => r.status.includes("Aprobado") || r.treasuryLocked).length;
  const rejected = state.requests.filter((r) => r.status.includes("Rechazado")).length;
  const purchases = state.requests.filter((r) => ["Derivado a compra", "En programación de compra", "En cotización", "Proveedor seleccionado", "Orden de compra generada", "En contrato"].includes(r.status));
  const done = state.requests.filter((r) => r.status === "Completado").length;
  const late = state.requests.filter((r) => r.status !== "Completado" && new Date(r.dueDate) < new Date(today())).length;
  const metrics = [
    ["Requerimientos", total],
    ["Pendientes", pending],
    ["Aprobados", approved],
    ["Rechazados", rejected],
    ["Compras pendientes", purchases.length],
    ["Compras finalizadas", done],
    ["Entregas pendientes", state.deliveries.filter((d) => d.status !== "Conforme").length],
    ["Contratos pendientes", state.contracts.filter((c) => c.status !== "Firmado" && c.status !== "Archivado").length],
    ["Activos pendientes", state.assets.filter((a) => a.status !== "Activado").length],
    ["Devoluciones", state.returns.length],
    ["Compras atrasadas", late],
    ["OC emitidas", state.orders.length]
  ];
  return `
    <div class="grid">
      ${metrics.map(([label, value]) => `<article class="card metric span-3"><span>${label}</span><strong>${value}</strong><div class="kpi-bar"><span style="width:${Math.min(100, value * 14)}%"></span></div></article>`).join("")}
      <section class="panel span-8">
        <div class="toolbar"><h3>Seguimiento ejecutivo</h3><button class="secondary" data-action="export">Exportar resumen</button></div>
        ${requestTable(state.requests.slice(0, 6))}
      </section>
      <section class="panel span-4">
        <h3>Trazabilidad reciente</h3>
        <div class="timeline">
          ${state.audit.slice(0, 5).map(timelineItem).join("") || `<div class="empty">Sin auditoría registrada.</div>`}
        </div>
      </section>
    </div>
  `;
}

function renderRequests() {
  return `
    <section class="panel">
      <div class="toolbar">
        <div>
          <h3>Bandeja de solicitudes</h3>
          <p class="muted">Cree requerimientos y consulte expediente, historial y documentos.</p>
        </div>
        <button class="primary" data-action="new-request">Nueva solicitud</button>
      </div>
      ${requestTable(state.requests)}
    </section>
  `;
}

function requestTable(requests) {
  if (!requests.length) return `<div class="empty">No hay registros para mostrar.</div>`;
  return `
    <div class="table-wrap">
      <table>
        <thead><tr><th>Código</th><th>Área</th><th>Solicitante</th><th>Prioridad</th><th>Monto</th><th>Estado</th><th>Vence</th><th>Acciones</th></tr></thead>
        <tbody>
          ${requests.map((request) => `
            <tr>
              <td><strong>${request.id}</strong><br><small>${request.date}</small></td>
              <td>${request.area}<br><small>${request.costCenter}</small></td>
              <td>${request.requester}<br><small>${request.phone}</small></td>
              <td>${priorityChip(request.priority)}</td>
              <td>${money(request.estimatedAmount)}</td>
              <td>${chip(request.status)}</td>
              <td>${request.dueDate}</td>
              <td class="actions">
                <button class="secondary" data-action="detail" data-id="${request.id}">Ver</button>
                ${request.status === "Borrador" || request.status.includes("Observado") ? `<button class="ghost" data-action="edit-request" data-id="${request.id}">Editar</button>` : ""}
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderApprovals() {
  const chief = state.requests.filter((request) => request.status === "En revisión de Jefatura");
  const treasury = state.requests.filter((request) => request.status === "Aprobado por Jefatura" || request.status === "En validación financiera");
  return `
    <div class="grid">
      <section class="panel span-6">
        <h3>Bandeja de Jefatura</h3>
        ${approvalTable(chief, "chief")}
      </section>
      <section class="panel span-6">
        <h3>Bandeja de Tesorería</h3>
        ${approvalTable(treasury, "treasury")}
      </section>
    </div>
  `;
}

function approvalTable(requests, stage) {
  if (!requests.length) return `<div class="empty">No hay solicitudes pendientes.</div>`;
  return `
    <div class="table-wrap">
      <table>
        <thead><tr><th>Código</th><th>Justificación</th><th>Monto</th><th>Estado</th><th>Acciones</th></tr></thead>
        <tbody>
          ${requests.map((request) => `
            <tr>
              <td><strong>${request.id}</strong><br>${request.area}</td>
              <td>${request.justification}</td>
              <td>${money(request.estimatedAmount)}</td>
              <td>${chip(request.status)}</td>
              <td class="actions">
                <button class="primary" data-action="approve" data-stage="${stage}" data-id="${request.id}">Aprobar</button>
                <button class="secondary" data-action="observe" data-stage="${stage}" data-id="${request.id}">Observar</button>
                <button class="danger-btn" data-action="reject" data-stage="${stage}" data-id="${request.id}">Rechazar</button>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderStock() {
  const pending = state.requests.filter((request) => request.status === "Aprobado financieramente" || request.status === "En verificación de stock");
  return `
    <div class="grid">
      <section class="panel span-7">
        <h3>Catálogo de stock</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Producto</th><th>Unidad</th><th>Disponible</th><th>Reservado</th><th>Mínimo</th><th>Ubicación</th><th>Estado</th></tr></thead>
            <tbody>
              ${state.products.map((product) => `
                <tr>
                  <td><strong>${product.id}</strong><br>${product.name}</td>
                  <td>${product.unit}</td>
                  <td>${product.available}</td>
                  <td>${product.reserved}</td>
                  <td>${product.min}</td>
                  <td>${product.location}</td>
                  <td>${chip(product.available <= product.min ? "Sin stock" : "Stock disponible")}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </section>
      <section class="panel span-5">
        <h3>Verificación pendiente</h3>
        ${pending.map((request) => `
          <article class="card">
            <strong>${request.id}</strong>
            <p>${request.items.map((i) => `${i.name} (${i.qty} ${i.unit})`).join(", ")}</p>
            <div class="actions">
              <button class="primary" data-action="check-stock" data-id="${request.id}">Verificar y derivar</button>
              <button class="secondary" data-action="detail" data-id="${request.id}">Expediente</button>
            </div>
          </article>
        `).join("") || `<div class="empty">No hay requerimientos por verificar.</div>`}
      </section>
    </div>
  `;
}

function renderPurchases() {
  const purchaseRequests = state.requests.filter((request) => ["Derivado a compra", "En programación de compra", "En cotización", "Proveedor seleccionado", "Orden de compra generada", "En contrato", "En espera de entrega del proveedor"].includes(request.status));
  return `
    <section class="panel">
      <div class="toolbar">
        <div><h3>Programación y seguimiento</h3><p class="muted">Clasifique, priorice y asigne compradores internos.</p></div>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Req.</th><th>Producto</th><th>Comprador</th><th>Tipo</th><th>Fecha estimada</th><th>Estado</th><th>Acciones</th></tr></thead>
          <tbody>
            ${purchaseRequests.map((request) => `
              <tr>
                <td><strong>${request.id}</strong><br>${request.area}</td>
                <td>${request.items.map((item) => item.name).join(", ")}</td>
                <td>${request.buyer || "Sin asignar"}</td>
                <td>${request.purchaseType || "Sin clasificar"}</td>
                <td>${request.dueDate}</td>
                <td>${chip(request.status)}</td>
                <td class="actions">
                  <button class="primary" data-action="program-purchase" data-id="${request.id}">Programar</button>
                  <button class="secondary" data-action="detail" data-id="${request.id}">Ver</button>
                </td>
              </tr>
            `).join("") || `<tr><td colspan="7" class="empty">Sin compras pendientes.</td></tr>`}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function renderProviders() {
  return `
    <section class="panel">
      <div class="toolbar">
        <div><h3>Proveedores</h3><p class="muted">RUC, contacto, cuenta bancaria, crédito, garantías y estado.</p></div>
        <button class="primary" data-action="new-provider">Nuevo proveedor</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>RUC</th><th>Razón social</th><th>Contacto</th><th>Banco</th><th>Crédito</th><th>Rubro</th><th>Estado</th></tr></thead>
          <tbody>
            ${state.providers.map((provider) => `
              <tr>
                <td>${provider.ruc}</td>
                <td><strong>${provider.name}</strong><br>${provider.email}</td>
                <td>${provider.contact}<br>${provider.phone}</td>
                <td>${provider.bank}</td>
                <td>${provider.credit} días</td>
                <td>${provider.line}</td>
                <td>${chip(provider.status === "Activo" ? "Stock disponible" : "Cancelado")}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function renderQuotes() {
  const purchasable = state.requests.filter((request) => ["En cotización", "Derivado a compra", "En programación de compra", "Proveedor seleccionado"].includes(request.status));
  return `
    <div class="grid">
      <section class="panel span-4">
        <h3>Registrar cotización</h3>
        <form id="quoteForm" class="stack">
          <label>Requerimiento<select name="requestId">${purchasable.map((r) => `<option value="${r.id}">${r.id} · ${r.area}</option>`).join("")}</select></label>
          <label>Proveedor<select name="providerId">${state.providers.map((p) => `<option value="${p.id}">${p.name}</option>`).join("")}</select></label>
          <label>Monto total<input name="amount" type="number" min="1" value="1500"></label>
          <label>Días de entrega<input name="deliveryDays" type="number" min="1" value="5"></label>
          <label>Garantía<input name="warranty" value="12 meses"></label>
          <button class="primary" type="submit">Guardar cotización</button>
        </form>
      </section>
      <section class="panel span-8">
        <h3>Comparativo de cotizaciones</h3>
        ${quoteComparison()}
      </section>
    </div>
  `;
}

function quoteComparison() {
  if (!state.quotes.length) return `<div class="empty">Aún no hay cotizaciones.</div>`;
  const grouped = Object.groupBy ? Object.groupBy(state.quotes, (q) => q.requestId) : state.quotes.reduce((acc, q) => ((acc[q.requestId] ||= []).push(q), acc), {});
  return Object.entries(grouped).map(([requestId, quotes]) => `
    <h4>${requestId}</h4>
    <div class="quote-grid">
      ${quotes.map((quote) => `
        <article class="card quote-card ${quote.selected ? "selected" : ""}">
          <strong>${providerName(quote.providerId)}</strong>
          <p>${money(quote.amount)} · Entrega ${quote.deliveryDays} días</p>
          <p class="muted">${quote.warranty} · ${quote.payment || "Condición por definir"}</p>
          <button class="${quote.selected ? "ghost" : "primary"}" data-action="select-quote" data-id="${quote.id}">${quote.selected ? "Seleccionado" : "Seleccionar"}</button>
        </article>
      `).join("")}
    </div>
  `).join("");
}

function renderOrders() {
  const ready = state.requests.filter((request) => request.status === "Proveedor seleccionado" || request.status === "En cotización");
  return `
    <div class="grid">
      <section class="panel span-5">
        <h3>Generar orden de compra</h3>
        <p class="muted">Regla vigente: obligatoria desde ${money(state.parameters.ocMinimum)}.</p>
        ${ready.map((request) => `
          <article class="card">
            <strong>${request.id}</strong>
            <p>${request.items.map((i) => i.name).join(", ")}</p>
            <p>${money(request.estimatedAmount)} ${request.estimatedAmount >= state.parameters.ocMinimum ? "· Requiere OC" : "· OC opcional"}</p>
            <button class="primary" data-action="create-order" data-id="${request.id}">Generar OC</button>
          </article>
        `).join("") || `<div class="empty">No hay requerimientos listos para OC.</div>`}
      </section>
      <section class="panel span-7">
        <h3>Órdenes emitidas</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>OC</th><th>Req.</th><th>Proveedor</th><th>Total</th><th>Estado</th><th>Acciones</th></tr></thead>
            <tbody>
              ${state.orders.map((order) => `
                <tr>
                  <td><strong>${order.id}</strong></td>
                  <td>${order.requestId}</td>
                  <td>${providerName(order.providerId)}</td>
                  <td>${money(order.total)}</td>
                  <td>${chip(order.status)}</td>
                  <td class="actions"><button class="secondary" data-action="accept-order" data-id="${order.id}">Registrar aceptación</button><button class="ghost" data-action="export">PDF</button></td>
                </tr>
              `).join("") || `<tr><td colspan="6" class="empty">Sin órdenes generadas.</td></tr>`}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  `;
}

function renderContracts() {
  return `
    <section class="panel">
      <div class="toolbar">
        <div><h3>Contratos</h3><p class="muted">Toda compra con contrato pasa por Legal, proveedor y Gerencia.</p></div>
        <button class="primary" data-action="new-contract">Crear contrato</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Contrato</th><th>OC</th><th>Proveedor</th><th>Objeto</th><th>Monto</th><th>Estados de firma</th><th>Estado</th><th>Acciones</th></tr></thead>
          <tbody>
            ${state.contracts.map((contract) => `
              <tr>
                <td><strong>${contract.id}</strong><br>Versión ${contract.version}</td>
                <td>${contract.orderId}</td>
                <td>${providerName(contract.providerId)}</td>
                <td>${contract.object}</td>
                <td>${money(contract.amount)}</td>
                <td>Legal: ${contract.legal}<br>Proveedor: ${contract.providerSign}<br>Gerencia: ${contract.managementSign}</td>
                <td>${chip(contract.status)}</td>
                <td class="actions">
                  <button class="primary" data-action="contract-next" data-id="${contract.id}">Avanzar</button>
                  <button class="danger-btn" data-action="contract-observe" data-id="${contract.id}">Observar</button>
                </td>
              </tr>
            `).join("") || `<tr><td colspan="8" class="empty">Sin contratos.</td></tr>`}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function renderReception() {
  const waiting = state.requests.filter((request) => ["En espera de entrega del proveedor", "Orden de compra generada", "Contrato aprobado"].includes(request.status));
  return `
    <section class="panel">
      <h3>Recepción de materiales</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Requerimiento</th><th>Productos</th><th>Proveedor</th><th>Estado</th><th>Acciones</th></tr></thead>
          <tbody>
            ${waiting.map((request) => {
              const order = state.orders.find((o) => o.requestId === request.id);
              return `
                <tr>
                  <td><strong>${request.id}</strong><br>${request.area}</td>
                  <td>${request.items.map((i) => `${i.name} · ${i.qty} ${i.unit}`).join("<br>")}</td>
                  <td>${providerName(order?.providerId)}</td>
                  <td>${chip(request.status)}</td>
                  <td class="actions"><button class="primary" data-action="receive" data-id="${request.id}">Registrar recepción</button><button class="danger-btn" data-action="return" data-id="${request.id}">No conforme</button></td>
                </tr>`;
            }).join("") || `<tr><td colspan="5" class="empty">No hay materiales pendientes de recepción.</td></tr>`}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function renderDeliveries() {
  const candidates = state.requests.filter((request) => ["Stock reservado", "Recepcionado", "En preparación de entrega", "En entrega"].includes(request.status));
  return `
    <div class="grid">
      <section class="panel span-8">
        <h3>Entregas livianas y pesadas</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Req.</th><th>Tipo</th><th>Destino</th><th>Responsable</th><th>Estado</th><th>Acciones</th></tr></thead>
            <tbody>
              ${state.deliveries.map((delivery) => `
                <tr>
                  <td>${delivery.requestId}</td>
                  <td>${delivery.type}</td>
                  <td>${delivery.destination}</td>
                  <td>${delivery.assignee}</td>
                  <td>${chip(delivery.status)}</td>
                  <td class="actions"><button class="primary" data-action="advance-delivery" data-id="${delivery.id}">Avanzar</button><button class="secondary" data-action="delivery-evidence" data-id="${delivery.id}">Conformidad</button></td>
                </tr>
              `).join("") || `<tr><td colspan="6" class="empty">Sin entregas registradas.</td></tr>`}
            </tbody>
          </table>
        </div>
      </section>
      <section class="panel span-4">
        <h3>Crear entrega</h3>
        ${candidates.map((request) => `<article class="card"><strong>${request.id}</strong><p>${request.area}</p><button class="primary" data-action="create-delivery" data-id="${request.id}">Preparar entrega</button></article>`).join("") || `<div class="empty">No hay expedientes listos.</div>`}
      </section>
    </div>
  `;
}

function renderAssets() {
  const candidates = state.requests.filter((request) => request.items.some((item) => state.products.find((p) => p.id === item.productId)?.active) && ["Recepcionado", "En activación de activo", "Entregado"].includes(request.status));
  return `
    <div class="grid">
      <section class="panel span-5">
        <h3>Pendientes de activo fijo</h3>
        ${candidates.map((request) => `<article class="card"><strong>${request.id}</strong><p>${request.items.map((i) => i.name).join(", ")}</p><button class="primary" data-action="register-asset" data-id="${request.id}">Registrar acta</button></article>`).join("") || `<div class="empty">No hay activos pendientes.</div>`}
      </section>
      <section class="panel span-7">
        <h3>Activos registrados</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Código patrimonial</th><th>Req.</th><th>Responsable</th><th>Ubicación</th><th>Estado</th><th>Acción</th></tr></thead>
            <tbody>
              ${state.assets.map((asset) => `<tr><td><strong>${asset.code}</strong></td><td>${asset.requestId}</td><td>${asset.owner}</td><td>${asset.location}</td><td>${chip(asset.status)}</td><td><button class="primary" data-action="activate-asset" data-id="${asset.code}">Activar</button></td></tr>`).join("") || `<tr><td colspan="6" class="empty">Sin activos registrados.</td></tr>`}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  `;
}

function renderTransport() {
  const heavyDeliveries = state.deliveries.filter((delivery) => delivery.type === "Pesada" && delivery.status !== "Conforme");
  return `
    <div class="grid">
      <section class="panel span-4">
        <h3>Programar transporte</h3>
        ${heavyDeliveries.map((delivery) => `<article class="card"><strong>${delivery.id}</strong><p>${delivery.destination}</p><button class="primary" data-action="schedule-transport" data-id="${delivery.id}">Registrar ruta</button></article>`).join("") || `<div class="empty">No hay entregas pesadas pendientes.</div>`}
      </section>
      <section class="panel span-8">
        <h3>Servicios de transporte</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Servicio</th><th>Entrega</th><th>Proveedor</th><th>Ruta</th><th>Fecha</th><th>Estado</th><th>Acción</th></tr></thead>
            <tbody>
              ${state.transports.map((transport) => `<tr><td>${transport.id}</td><td>${transport.deliveryId}</td><td>${transport.provider}</td><td>${transport.origin} → ${transport.destination}</td><td>${transport.date}</td><td>${chip(transport.status)}</td><td><button class="primary" data-action="advance-transport" data-id="${transport.id}">Confirmar traslado</button></td></tr>`).join("") || `<tr><td colspan="7" class="empty">Sin servicios registrados.</td></tr>`}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  `;
}

function renderReturns() {
  return `
    <section class="panel">
      <div class="toolbar"><h3>Devoluciones</h3><button class="primary" data-action="manual-return">Registrar devolución</button></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Código</th><th>Req.</th><th>Motivo</th><th>Acción definida</th><th>Estado</th><th>Acciones</th></tr></thead>
          <tbody>
            ${state.returns.map((item) => `<tr><td>${item.id}</td><td>${item.requestId}</td><td>${item.reason}</td><td>${item.resolution}</td><td>${chip(item.status)}</td><td><button class="primary" data-action="close-return" data-id="${item.id}">Cerrar</button></td></tr>`).join("") || `<tr><td colspan="6" class="empty">Sin devoluciones.</td></tr>`}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function renderReports() {
  const statuses = [...new Set(state.requests.map((request) => request.status))];
  return `
    <div class="grid">
      <section class="panel span-6">
        <div class="toolbar"><h3>Compras por estado</h3><button class="secondary" data-action="export">Exportar Excel</button></div>
        ${statuses.map((status) => {
          const count = state.requests.filter((request) => request.status === status).length;
          return `<p><strong>${status}</strong> <span class="chip">${count}</span></p><div class="kpi-bar"><span style="width:${count * 24}%"></span></div>`;
        }).join("")}
      </section>
      <section class="panel span-6">
        <h3>Auditoría</h3>
        <div class="timeline">${state.audit.slice(0, 12).map(timelineItem).join("")}</div>
      </section>
    </div>
  `;
}

function renderAdmin() {
  return `
    <div class="grid">
      <section class="panel span-4">
        <h3>Parámetros de compra</h3>
        <form id="paramsForm" class="stack">
          <label>Monto mínimo para OC<input name="ocMinimum" type="number" value="${state.parameters.ocMinimum}"></label>
          <label>Moneda<input name="currency" value="${state.parameters.currency}"></label>
          <button class="primary" type="submit">Guardar parámetros</button>
        </form>
      </section>
      <section class="panel span-8">
        <h3>Roles y permisos</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Rol</th><th>Módulos habilitados</th></tr></thead>
            <tbody>${roles.map((role) => `<tr><td><strong>${role}</strong></td><td>${roleAccess[role].map((id) => modules.find((m) => m[0] === id)?.[1]).join(", ")}</td></tr>`).join("")}</tbody>
          </table>
        </div>
      </section>
      <section class="panel span-12">
        <h3>Estados globales controlados</h3>
        <p class="muted">${Object.keys(stateTone).join(" · ")}</p>
      </section>
    </div>
  `;
}

function timelineItem(item) {
  return `
    <div class="timeline-item">
      <time>${fmtDate(item.stamp)}</time>
      <div><strong>${item.action}</strong><br><small>${item.user} · ${item.role}</small><p>${item.from} → ${item.to}${item.comment ? ` · ${item.comment}` : ""}</p></div>
    </div>
  `;
}

function bindViewActions() {
  document.querySelectorAll("[data-action]").forEach((element) => {
    element.addEventListener("click", () => handleAction(element.dataset.action, element.dataset));
  });
  const quoteForm = byId("quoteForm");
  if (quoteForm) quoteForm.addEventListener("submit", saveQuote);
  const paramsForm = byId("paramsForm");
  if (paramsForm) paramsForm.addEventListener("submit", saveParams);
}

function handleAction(action, data) {
  const request = data.id ? requestById(data.id) : null;
  const actionMap = {
    "new-request": () => openRequestForm(),
    "edit-request": () => openRequestForm(request),
    detail: () => openDetail(request),
    approve: () => approveRequest(request, data.stage),
    observe: () => askReason(request, data.stage, "observe"),
    reject: () => askReason(request, data.stage, "reject"),
    "check-stock": () => checkStock(request),
    "program-purchase": () => openPurchaseProgram(request),
    "new-provider": openProviderForm,
    "select-quote": () => selectQuote(data.id),
    "create-order": () => createOrder(request),
    "accept-order": () => acceptOrder(data.id),
    "new-contract": openContractForm,
    "contract-next": () => advanceContract(data.id),
    "contract-observe": () => observeContract(data.id),
    receive: () => receiveRequest(request),
    return: () => registerReturn(request, "Producto no conforme", "En evaluación"),
    "create-delivery": () => createDelivery(request),
    "advance-delivery": () => advanceDelivery(data.id),
    "delivery-evidence": () => confirmDelivery(data.id),
    "register-asset": () => registerAsset(request),
    "activate-asset": () => activateAsset(data.id),
    "schedule-transport": () => scheduleTransport(data.id),
    "advance-transport": () => advanceTransport(data.id),
    "manual-return": () => openReturnForm(),
    "close-return": () => closeReturn(data.id),
    export: () => toast("Exportación simulada generada para el MVP.")
  };
  actionMap[action]?.();
}

function openModal(title, body) {
  byId("modalTitle").textContent = title;
  byId("modalBody").innerHTML = body;
  byId("modal").classList.remove("hidden");
}

function closeModal() {
  byId("modal").classList.add("hidden");
}

function toast(message) {
  byId("alerts").insertAdjacentHTML("afterbegin", `<div class="notice"><strong>${message}</strong><span>Registrado en auditoría cuando aplica.</span></div>`);
}

function openRequestForm(request = null) {
  const isEdit = Boolean(request);
  openModal(isEdit ? "Editar solicitud" : "Nueva solicitud", `
    <form id="requestForm" class="stack">
      <div class="form-grid">
        <label>Área<input name="area" value="${request?.area || "Dirección de Tecnología"}"></label>
        <label>Solicitante<input name="requester" value="${request?.requester || state.session.user}"></label>
        <label>Teléfono<input name="phone" value="${request?.phone || ""}" required></label>
        <label>Centro de costo<input name="costCenter" value="${request?.costCenter || "CC-DTI-001"}"></label>
        <label>Tipo<select name="type"><option>Bien</option><option>Servicio</option></select></label>
        <label>Prioridad<select name="priority"><option>Media</option><option>Alta</option><option>Crítica</option></select></label>
        <label class="full">Justificación<textarea name="justification" required>${request?.justification || ""}</textarea></label>
      </div>
      <h4>Producto o servicio</h4>
      <div class="item-row">
        <label>Catálogo<select name="productId">${state.products.map((p) => `<option value="${p.id}">${p.name}</option>`).join("")}</select></label>
        <label>Cantidad<input name="qty" type="number" min="1" value="${request?.items?.[0]?.qty || 1}"></label>
        <label>Unidad<input name="unit" value="${request?.items?.[0]?.unit || "Unidad"}"></label>
        <label>Monto estimado<input name="estimatedAmount" type="number" min="1" value="${request?.estimatedAmount || 0}"></label>
        <button class="ghost" type="button" title="MVP: un producto por registro">＋</button>
      </div>
      <label>Especificaciones técnicas<textarea name="spec">${request?.items?.[0]?.spec || ""}</textarea></label>
      <div class="actions">
        <button class="ghost" name="draft" value="1" type="submit">Guardar borrador</button>
        <button class="primary" name="send" value="1" type="submit">Enviar a jefatura</button>
      </div>
    </form>
  `);
  byId("requestForm").addEventListener("submit", (event) => saveRequest(event, request));
}

function saveRequest(event, existing) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const product = state.products.find((p) => p.id === form.get("productId"));
  const submitter = event.submitter?.name;
  const status = submitter === "send" ? "En revisión de Jefatura" : "Borrador";
  if (!form.get("justification") || !form.get("unit") || Number(form.get("qty")) <= 0) {
    toast("Validación: justificación, unidad y cantidad son obligatorias.");
    return;
  }
  const payload = {
    id: existing?.id || `REQ-2026-${String(state.requests.length + 1).padStart(4, "0")}`,
    date: existing?.date || today(),
    area: form.get("area"),
    requester: form.get("requester"),
    phone: form.get("phone"),
    costCenter: form.get("costCenter"),
    type: form.get("type"),
    priority: form.get("priority"),
    justification: form.get("justification"),
    status,
    treasuryLocked: existing?.treasuryLocked || false,
    estimatedAmount: Number(form.get("estimatedAmount")),
    requiresContract: Number(form.get("estimatedAmount")) >= 3000,
    buyer: existing?.buyer || "",
    purchaseType: existing?.purchaseType || "",
    dueDate: existing?.dueDate || today(),
    items: [{ productId: product.id, name: product.name, qty: Number(form.get("qty")), unit: form.get("unit"), spec: form.get("spec") }],
    docs: existing?.docs || [],
    history: existing?.history || []
  };
  if (existing) {
    Object.assign(existing, payload);
    addAudit(existing, "Solicitud actualizada", existing.status, status, "Edición desde bandeja");
  } else {
    state.requests.unshift(payload);
    addAudit(payload, "Solicitud creada", "Sin registro", status, submitter === "send" ? "Enviada a aprobación" : "Guardada como borrador");
  }
  saveState();
  closeModal();
  render();
}

function openDetail(request) {
  openModal(`Expediente ${request.id}`, `
    <div class="grid">
      <section class="span-6">
        <p>${chip(request.status)} ${priorityChip(request.priority)}</p>
        <p><strong>Área:</strong> ${request.area}</p>
        <p><strong>Solicitante:</strong> ${request.requester} · ${request.phone}</p>
        <p><strong>Centro de costo:</strong> ${request.costCenter}</p>
        <p><strong>Justificación:</strong> ${request.justification}</p>
        <p><strong>Monto estimado:</strong> ${money(request.estimatedAmount)}</p>
        <p><strong>Documentos:</strong> ${request.docs.join(", ") || "Sin adjuntos"}</p>
      </section>
      <section class="span-6">
        <h4>Productos / servicios</h4>
        ${request.items.map((item) => `<p><strong>${item.name}</strong><br>${item.qty} ${item.unit} · ${item.spec}</p>`).join("")}
      </section>
      <section class="span-12">
        <h4>Línea de tiempo</h4>
        <div class="timeline">${request.history.map(timelineItem).join("")}</div>
      </section>
    </div>
  `);
}

function approveRequest(request, stage) {
  if (stage === "chief") {
    setRequestStatus(request, "Aprobado por Jefatura", "Aprobación de jefatura", "Conforme para validación financiera");
  } else {
    request.treasuryLocked = true;
    setRequestStatus(request, "Aprobado financieramente", "Aprobación de Tesorería", "Autorización bloqueada contra reversión");
  }
}

function askReason(request, stage, kind) {
  const title = kind === "reject" ? "Rechazar solicitud" : "Observar solicitud";
  openModal(title, `
    <form id="reasonForm" class="stack">
      <label>Motivo obligatorio<textarea name="reason" required></textarea></label>
      <button class="${kind === "reject" ? "danger-btn" : "primary"}" type="submit">Confirmar</button>
    </form>
  `);
  byId("reasonForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const reason = new FormData(event.currentTarget).get("reason");
    const actor = stage === "chief" ? "Jefatura" : "Tesorería";
    const status = kind === "reject" ? `Rechazado por ${actor}` : `Observado por ${actor}`;
    setRequestStatus(request, status, title, reason);
    closeModal();
  });
}

function checkStock(request) {
  let allAvailable = true;
  request.items.forEach((item) => {
    const product = state.products.find((p) => p.id === item.productId);
    if (!product || product.available < item.qty) allAvailable = false;
  });
  if (allAvailable) {
    request.items.forEach((item) => {
      const product = state.products.find((p) => p.id === item.productId);
      product.available -= item.qty;
      product.reserved += item.qty;
    });
    state.deliveries.push({ id: `ENT-${String(state.deliveries.length + 1).padStart(3, "0")}`, requestId: request.id, type: "Liviana", status: "Pendiente de preparación", assignee: "Por asignar", destination: request.area, evidence: "" });
    setRequestStatus(request, "Stock reservado", "Verificación de stock", "Stock disponible y reservado");
  } else {
    setRequestStatus(request, "Derivado a compra", "Verificación de stock", "Sin stock; derivado a programación de compras");
  }
}

function openPurchaseProgram(request) {
  openModal(`Programar compra ${request.id}`, `
    <form id="purchaseForm" class="stack">
      <label>Tipo de compra<select name="purchaseType"><option>Compra directa</option><option>Compra menor</option><option>Compra especial</option><option>Servicio recurrente</option></select></label>
      <label>Comprador responsable<input name="buyer" value="${request.buyer || "Marcos Vega"}"></label>
      <label>Fecha estimada<input name="dueDate" type="date" value="${request.dueDate}"></label>
      <button class="primary" type="submit">Guardar programación</button>
    </form>
  `);
  byId("purchaseForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    request.purchaseType = form.get("purchaseType");
    request.buyer = form.get("buyer");
    request.dueDate = form.get("dueDate");
    setRequestStatus(request, "En cotización", "Compra programada", `Asignado a ${request.buyer}`);
    closeModal();
  });
}

function openProviderForm() {
  openModal("Nuevo proveedor", `
    <form id="providerForm" class="stack">
      <div class="form-grid">
        <label>RUC<input name="ruc" required></label>
        <label>Razón social<input name="name" required></label>
        <label>Contacto<input name="contact"></label>
        <label>Teléfono<input name="phone"></label>
        <label>Correo<input name="email" type="email"></label>
        <label>Banco<input name="bank" value="BCP"></label>
        <label>Días de crédito<input name="credit" type="number" value="15"></label>
        <label>Rubro<input name="line" value="General"></label>
      </div>
      <button class="primary" type="submit">Registrar proveedor</button>
    </form>
  `);
  byId("providerForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    state.providers.push({ id: `PR-${String(state.providers.length + 1).padStart(3, "0")}`, ruc: form.get("ruc"), name: form.get("name"), contact: form.get("contact"), phone: form.get("phone"), email: form.get("email"), bank: form.get("bank"), credit: Number(form.get("credit")), line: form.get("line"), status: "Activo" });
    addAudit(null, "Proveedor registrado", "Sin registro", "Activo", form.get("name"));
    saveState();
    closeModal();
    render();
  });
}

function saveQuote(event) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  state.quotes.push({ id: `COT-${String(state.quotes.length + 1).padStart(3, "0")}`, requestId: form.get("requestId"), providerId: form.get("providerId"), amount: Number(form.get("amount")), deliveryDays: Number(form.get("deliveryDays")), warranty: form.get("warranty"), payment: "Por definir", selected: false });
  const request = requestById(form.get("requestId"));
  setRequestStatus(request, "En cotización", "Cotización registrada", providerName(form.get("providerId")));
}

function selectQuote(id) {
  const quote = state.quotes.find((item) => item.id === id);
  state.quotes.filter((item) => item.requestId === quote.requestId).forEach((item) => item.selected = item.id === id);
  const request = requestById(quote.requestId);
  request.estimatedAmount = quote.amount;
  setRequestStatus(request, "Proveedor seleccionado", "Proveedor seleccionado", providerName(quote.providerId));
}

function createOrder(request) {
  const quote = state.quotes.find((item) => item.requestId === request.id && item.selected) || state.quotes.find((item) => item.requestId === request.id);
  if (!quote && request.estimatedAmount >= state.parameters.ocMinimum) {
    toast("Debe seleccionar una cotización antes de generar la OC.");
    return;
  }
  const total = quote?.amount || request.estimatedAmount;
  const subtotal = total / 1.18;
  state.orders.push({ id: `OC-2026-${String(state.orders.length + 1).padStart(4, "0")}`, requestId: request.id, providerId: quote?.providerId || state.providers[0].id, subtotal, igv: total - subtotal, total, status: "Orden de compra generada", payment: quote?.payment || "Por definir", accepted: false });
  setRequestStatus(request, request.requiresContract ? "En contrato" : "Orden de compra generada", "Orden de compra generada", `Total ${money(total)}`);
}

function acceptOrder(id) {
  const order = state.orders.find((item) => item.id === id);
  order.accepted = true;
  order.status = "Orden aceptada";
  const request = requestById(order.requestId);
  setRequestStatus(request, request.requiresContract ? "En contrato" : "En espera de entrega del proveedor", "Orden aceptada", providerName(order.providerId));
}

function openContractForm() {
  const orders = state.orders.filter((order) => !state.contracts.some((contract) => contract.orderId === order.id));
  openModal("Crear contrato", `
    <form id="contractForm" class="stack">
      <label>Orden de compra<select name="orderId">${orders.map((order) => `<option value="${order.id}">${order.id} · ${providerName(order.providerId)}</option>`).join("")}</select></label>
      <label>Tipo<select name="type"><option>Suministro</option><option>Servicio</option><option>Transporte</option></select></label>
      <label>Objeto<textarea name="object">Contrato vinculado a orden de compra</textarea></label>
      <button class="primary" type="submit">Enviar a revisión legal</button>
    </form>
  `);
  byId("contractForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const order = state.orders.find((item) => item.id === form.get("orderId"));
    state.contracts.push({ id: `CON-2026-${String(state.contracts.length + 1).padStart(4, "0")}`, orderId: order.id, providerId: order.providerId, type: form.get("type"), object: form.get("object"), amount: order.total, status: "En revisión legal", version: 1, legal: "Pendiente", providerSign: "Pendiente", managementSign: "Pendiente" });
    setRequestStatus(requestById(order.requestId), "En contrato", "Contrato creado", "Enviado a Legal");
    closeModal();
  });
}

function advanceContract(id) {
  const contract = state.contracts.find((item) => item.id === id);
  const order = state.orders.find((item) => item.id === contract.orderId);
  const request = requestById(order.requestId);
  const flow = {
    "Borrador": ["En revisión legal", "Pendiente", "Pendiente", "Pendiente"],
    "En revisión legal": ["Aprobado por Legal", "Aprobado", "Pendiente", "Pendiente"],
    "Observado por Legal": ["En revisión legal", "Pendiente", "Pendiente", "Pendiente"],
    "Aprobado por Legal": ["Pendiente de firma del proveedor", "Aprobado", "Pendiente", "Pendiente"],
    "Pendiente de firma del proveedor": ["Pendiente de firma de Gerencia", "Aprobado", "Firmado", "Pendiente"],
    "Pendiente de firma de Gerencia": ["Firmado", "Aprobado", "Firmado", "Firmado"],
    "Firmado": ["Archivado", "Aprobado", "Firmado", "Firmado"]
  };
  const next = flow[contract.status] || flow["Borrador"];
  contract.status = next[0];
  contract.legal = next[1];
  contract.providerSign = next[2];
  contract.managementSign = next[3];
  setRequestStatus(request, contract.status === "Firmado" || contract.status === "Archivado" ? "Contrato aprobado" : "En contrato", "Contrato actualizado", contract.status);
}

function observeContract(id) {
  const contract = state.contracts.find((item) => item.id === id);
  contract.status = "Observado por Legal";
  contract.version += 1;
  const order = state.orders.find((item) => item.id === contract.orderId);
  setRequestStatus(requestById(order.requestId), "En contrato", "Contrato observado", `Nueva versión ${contract.version}`);
}

function receiveRequest(request) {
  state.receptions.push({ id: `REC-${String(state.receptions.length + 1).padStart(3, "0")}`, requestId: request.id, status: "Recepcionado conforme", date: today(), guide: `GR-${Date.now().toString().slice(-5)}` });
  request.items.forEach((item) => {
    const product = state.products.find((p) => p.id === item.productId);
    if (product) product.available += item.qty;
  });
  setRequestStatus(request, "Recepcionado", "Recepción conforme", "Stock actualizado y listo para entrega");
}

function createDelivery(request) {
  const heavy = request.items.some((item) => state.products.find((p) => p.id === item.productId)?.heavy);
  state.deliveries.push({ id: `ENT-${String(state.deliveries.length + 1).padStart(3, "0")}`, requestId: request.id, type: heavy ? "Pesada" : "Liviana", status: heavy ? "Pendiente de coordinación" : "Pendiente de preparación", assignee: "Operario asignado", destination: request.area, evidence: "" });
  setRequestStatus(request, "En preparación de entrega", "Entrega preparada", heavy ? "Requiere coordinación de transporte" : "Entrega liviana");
}

function advanceDelivery(id) {
  const delivery = state.deliveries.find((item) => item.id === id);
  const request = requestById(delivery.requestId);
  const flow = delivery.type === "Pesada"
    ? ["Pendiente de coordinación", "Transporte programado", "En ruta", "Entregado", "Conforme"]
    : ["Pendiente de preparación", "Preparado", "En entrega", "Entregado", "Conforme"];
  const next = flow[Math.min(flow.indexOf(delivery.status) + 1, flow.length - 1)] || flow[1];
  delivery.status = next;
  setRequestStatus(request, next === "Conforme" ? "Entregado" : "En entrega", "Entrega actualizada", next);
}

function confirmDelivery(id) {
  const delivery = state.deliveries.find((item) => item.id === id);
  delivery.evidence = "Conformidad digital registrada";
  delivery.status = "Conforme";
  const request = requestById(delivery.requestId);
  const needsAsset = request.items.some((item) => state.products.find((p) => p.id === item.productId)?.active);
  setRequestStatus(request, needsAsset ? "En activación de activo" : "Completado", "Conformidad de entrega", delivery.evidence);
}

function registerAsset(request) {
  const code = `AF-${new Date().getFullYear()}-${String(state.assets.length + 1).padStart(4, "0")}`;
  state.assets.push({ code, requestId: request.id, owner: request.requester, location: request.area, status: "Registrado como activo", date: today() });
  setRequestStatus(request, "En activación de activo", "Acta de activo registrada", code);
}

function activateAsset(code) {
  const asset = state.assets.find((item) => item.code === code);
  asset.status = "Activado";
  const request = requestById(asset.requestId);
  setRequestStatus(request, "Completado", "Activo fijo activado", code);
}

function scheduleTransport(deliveryId) {
  const delivery = state.deliveries.find((item) => item.id === deliveryId);
  state.transports.push({ id: `TR-${String(state.transports.length + 1).padStart(3, "0")}`, deliveryId, provider: "Logística Norte EIRL", origin: "Almacén Central", destination: delivery.destination, date: today(), status: "Transporte programado" });
  delivery.status = "Transporte programado";
  setRequestStatus(requestById(delivery.requestId), "En entrega", "Transporte programado", delivery.destination);
}

function advanceTransport(id) {
  const transport = state.transports.find((item) => item.id === id);
  const delivery = state.deliveries.find((item) => item.id === transport.deliveryId);
  transport.status = transport.status === "Transporte programado" ? "En ruta" : "Entregado";
  delivery.status = transport.status;
  setRequestStatus(requestById(delivery.requestId), "En entrega", "Traslado actualizado", transport.status);
}

function registerReturn(request, reason, status = "Devolución registrada") {
  state.returns.push({ id: `DEV-${String(state.returns.length + 1).padStart(3, "0")}`, requestId: request.id, reason, resolution: "Pendiente de evaluación", status });
  setRequestStatus(request, "En devolución", "Devolución registrada", reason);
}

function openReturnForm() {
  openModal("Registrar devolución", `
    <form id="returnForm" class="stack">
      <label>Requerimiento<select name="requestId">${state.requests.map((request) => `<option>${request.id}</option>`).join("")}</select></label>
      <label>Motivo obligatorio<textarea name="reason" required></textarea></label>
      <button class="primary" type="submit">Registrar devolución</button>
    </form>
  `);
  byId("returnForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    registerReturn(requestById(form.get("requestId")), form.get("reason"));
    closeModal();
  });
}

function closeReturn(id) {
  const item = state.returns.find((returnItem) => returnItem.id === id);
  item.status = "Cerrado";
  item.resolution = "Caso cerrado con trazabilidad";
  setRequestStatus(requestById(item.requestId), "Completado", "Devolución cerrada", item.resolution);
}

function saveParams(event) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  state.parameters.ocMinimum = Number(form.get("ocMinimum"));
  state.parameters.currency = form.get("currency");
  addAudit(null, "Parámetros actualizados", "Valor anterior", "Valor nuevo", `OC desde ${money(state.parameters.ocMinimum)}`);
  saveState();
  render();
}

init();
