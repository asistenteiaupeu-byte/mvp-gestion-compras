# MVP Gestión de Compras

Aplicación navegable en HTML, CSS y JavaScript puro para simular el módulo de Gestión de Compras de un sistema logístico institucional, adaptada al Design System UPeU / Lamb.

## Cómo usar

Abra `index.html` en el navegador. El sistema inicia con un login simulado donde puede elegir cualquiera de los 10 roles funcionales:

- Solicitante
- Aprobador de Área
- Finanzas / Tesorería
- Compras
- Almacén
- Activos Fijos
- Transporte
- Legal
- Gerencia
- Administrador del Sistema

Los datos se guardan en `localStorage`, por lo que las acciones realizadas permanecen en el navegador hasta limpiar el almacenamiento.

## Alcance del MVP

El MVP cubre el expediente digital de punta a punta:

1. Registro de solicitud.
2. Aprobación u observación por Jefatura.
3. Validación presupuestal por Tesorería.
4. Verificación de stock.
5. Derivación automática a entrega o compra.
6. Programación de compras.
7. Registro y comparación de cotizaciones.
8. Generación de orden de compra.
9. Gestión de contrato con Legal, proveedor y Gerencia.
10. Recepción de materiales.
11. Entrega liviana o pesada.
12. Programación de transporte.
13. Registro y activación de activos fijos.
14. Gestión de devoluciones.
15. Reportes y auditoría.
16. Administración de parámetros y permisos.

## Reglas implementadas

- No se puede crear una solicitud válida sin justificación, unidad y cantidad.
- Todo rechazo u observación solicita motivo obligatorio.
- La aprobación de Tesorería marca la autorización como bloqueada.
- Si hay stock suficiente, se reserva y se genera entrega.
- Si no hay stock, se deriva a Programación de Compras.
- El monto mínimo para exigir orden de compra es parametrizable.
- Las compras con contrato pasan por revisión legal y firma de Gerencia.
- Las entregas requieren conformidad para cerrar.
- Los bienes marcados como activos pasan por registro patrimonial.
- Toda acción relevante se registra en la línea de tiempo y auditoría.

## Arquitectura funcional

La app está separada en tres archivos:

- `index.html`: estructura base, login, layout, modal y contenedores.
- `styles.css`: diseño responsive tipo ERP, tablas, chips, dashboard y formularios.
- `app.js`: datos semilla, permisos por rol, renderizado de módulos, validaciones, cambios de estado y auditoría.

## Diseño aplicado

La interfaz usa los tokens principales del Design System UPeU / Lamb:

- Azul marino institucional `#003264` y header `#002f5d`.
- Turquesa `#08C1B8` para énfasis, estados informativos y barras de progreso.
- Amarillo `#F8A900` / `#f59e0b` para alertas e indicadores activos.
- Rojo `#B31C12` / `#dc2626` para errores, rechazos y acciones destructivas.
- Tipografía web compatible con Google Sans, Roboto, Open Sans, Montserrat e Inter.
- Sidebar institucional, tablas limpias, chips tipo badge, modales con header azul, inputs con foco y sombras suaves.

## Modelo de datos simulado

El MVP trabaja con entidades en memoria persistidas en `localStorage`:

- usuarios y roles
- requerimientos
- productos y stock
- proveedores
- cotizaciones
- órdenes de compra
- contratos
- recepciones
- entregas
- activos
- transporte
- devoluciones
- auditoría
- parámetros del sistema

## Roadmap sugerido

Fase 1: convertir el prototipo a una app con backend REST, autenticación real y base de datos relacional.

Fase 2: agregar carga real de adjuntos, generación de PDF, exportación Excel y notificaciones.

Fase 3: incorporar reglas configurables, firmas digitales, SLA, integración contable y reportes ejecutivos.

Fase 4: endurecer seguridad, auditoría inmutable, permisos por centro de costo y despliegue institucional.
