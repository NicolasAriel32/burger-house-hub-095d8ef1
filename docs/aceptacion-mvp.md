# Gestión Inteligente | Prueba de aceptación de demos

**Burger House · 12/12/2026 · Apta para demostración local guiada.** Pendiente de validar el enlace público. Esta evaluación cubre la variante independiente en public/burger-house.html. El panel original sigue igual.

## Prueba comercial de dos minutos

Abrí burger-house.html en Chrome. Reiniciá si ya hay pedidos. Mostrá cómo caja y cocina pueden leer la misma comanda en este navegador.

1. En Caja, elegí Classic Cheese y Papas Clásicas. Comprobá $ 11.300. Elegí Mesa 5 y anotá “Sin cebolla”.
2. Simulá un cobro con tarjeta. Verificá la mesa, la nota y el importe en Cocina. Pasá por Preparar, Marcar listo y Entregar.
3. Abrí Ventas. Verificá un pedido entregado y $ 11.300 con tarjeta.
4. Volvé a Caja, cargá una BBQ Bacon de $ 9.200 y anulala desde Cocina. Comprobá que Ventas mantiene $ 11.300, conserva la anulación y quedan 28 BBQ Bacon disponibles.
5. Reiniciá. El historial queda vacío y las existencias vuelven al inicio.

El stock se mide por producto, sin descontar ingredientes compartidos. Los cobros se simulan al confirmar. La demo guarda sus datos en este navegador. Usá una pestaña para operar y datos inventados. No procesa dinero, no factura ni sincroniza dispositivos.

## Evidencia técnica

Chrome de escritorio con anchos de 1366, 390 y 320 px, altura de 800 px. Las tres ejecuciones pasaron.

| Control | Resultado |
|---|---|
| 16 productos, búsqueda sin tildes, filtro, producto inactivo y carrito vacío | Pasó |
| Agregar, aumentar, restar, total de $ 19.100 y vuelta a $ 11.300 | Pasó |
| Mesa, nota con etiquetas tratadas como texto, recarga, volver del cobro | Pasó |
| Pago simulado, pasos de cocina, recarga durante preparación y entrega | Pasó |
| Anulación, ventas netas, recuperación de stock y tope de 15 Mexicanas | Pasó |
| Reinicio y recarga, sin errores de JavaScript ni desborde horizontal en las vistas medidas | Pasó |

Para repetir desde la raíz del repositorio con Node, Chrome y playwright-core 1.56.1 disponible, ejecutá `node tests/burger-house.cjs`. Para probar un entorno de prueba aislado, agregá como argumento su URL completa. La prueba reinicia los datos de la demo dentro de un contexto nuevo de navegador.

## Ficha reutilizable por rubro

Registrá rubro, versión, URL, fecha, evaluador, navegador, dispositivo y resultado. Para cada punto anotá aprobado, falló o pendiente, con evidencia y pasos para reproducir cualquier falla. Si algo no aplica, explicá por qué.

| Control | Condición de aceptación |
|---|---|
| Entrada | El enlace abre en incógnito sin credenciales privadas ni permisos de administrador. |
| Propuesta | Una persona del rubro puede explicar qué resuelve y completar el recorrido principal en dos minutos sin ayuda. |
| Operación | Definir datos de entrada y resultado esperado antes de empezar. Verificar el resultado en la vista de destino. |
| Límites | Probar vacío, datos inválidos, doble toque, cancelar y volver. No hay duplicados ni totales inconsistentes. |
| Continuidad | Recargar a mitad del recorrido, verificar el estado esperado y repetir desde cero. |
| Aislamiento | Datos ficticios, sin secretos, pagos, mensajes ni cambios reales. Verificar con dos sesiones independientes. |
| Dispositivos | Probar escritorio y un teléfono real. Verificar teclado, scroll, controles y lectura de importes. |
| Salida | Volver al catálogo central y comprobar que el contacto corresponde al rubro sin enviar el mensaje. |

**Decisión.** Para una demo guiada deben pasar el recorrido, sus cálculos, el aislamiento de operaciones reales y el reinicio. Para aparecer en la web central deben pasar todos los controles aplicables sobre el enlace final. Un pendiente impide dar el visto bueno público. Volvé a probar cada falla después de corregirla.

**Pendientes de Burger House.** Enlace final, prueba con una persona del rubro, teléfono físico, doble toque, aislamiento entre sesiones en el sitio y navegación de regreso al catálogo central.

## Recorrido a evaluar en los demás rubros

Todos permanecen pendientes de revisión.

| Rubro | Caso mínimo |
|---|---|
| Kiosco | Vender dos unidades, verificar caja y existencias, anular y reconciliar ambos saldos. |
| Odontología | Reservar un turno ficticio, comprobar la agenda y rechazar una superposición. |
| Psicología | Solicitar, confirmar y cancelar una reserva. Verificar que el horario quede libre. |
| Taller | Ingresar vehículo, cargar tarea y repuesto, cerrar y consultar el historial. |
| Ferretería | Recibir una compra y transferir entre locales sin cambiar el total de unidades. |
| Celulares | Revisar cotización y total, preparar el pedido sin enviarlo. |
| Fitness | Asignar rutina, registrar serie y comprobar el historial del alumno ficticio. |
| Eventos | Elegir servicio y preparar una consulta con los datos elegidos. |
| Industria | Simular diez cajas, registrar control y verificar trazabilidad con datos sintéticos. |