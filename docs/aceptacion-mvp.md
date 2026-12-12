# Burger House Pro | Aceptación comercial

Demo local en public/burger-house.html. El panel original permanece separado. Las imágenes del catálogo fueron generadas con IA. Los datos de ventas son sintéticos. Funciona en un navegador con almacenamiento local, sin pagos reales ni sincronización entre dispositivos.

## Demostración y valores esperados

1. Reiniciá. Hay 6 de 12 mesas ocupadas, 17 comensales y $ 229.200 en cuentas abiertas. Las mesas 5 y 9 piden la cuenta.
2. Abrí la mesa 1 para dos personas. Sumá Classic Cheese y Papas Clásicas. Probá la sugerencia de bebida calculada por frecuencia de compra y quitá esa bebida. Dejá la nota “Sin cebolla”.
3. Enviá a cocina, prepará, recargá, marcá listo y entregá. La cuenta sigue abierta por $ 11.300. Sumá una Coca-Cola y repetí la entrega.
4. Pedí la cuenta, dividí en dos y verificá $ 6.750 por persona. Simulá el cobro. La mesa vuelve a estar libre y la facturación diaria aumenta $ 13.500.
5. Probá un retiro, anulalo y revisá Ventas. Reiniciá para recuperar el salón inicial.

## Evidencia

Chrome con 1366, 390 y 320 px de ancho. Pasaron las pruebas de dos rondas, sugerencia de bebida, persistencia en preparación, división, liberación, cambio de facturación, anulación de retiro, filtros de tiempo, reinicio y ancho de las vistas medidas. Repetí con Node, Chrome y playwright-core 1.56.1 ejecutando `node tests/burger-house.cjs` desde la raíz. Podés agregar la URL de prueba como argumento.

Métricas agrega cobros locales a un historial simulado reproducible. Ventas detalla únicamente la sesión local. El stock es por producto. El reparto es informativo con un único medio de pago. La recomendación usa frecuencia de coocurrencia, sin consultar servicios externos.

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

## Estándar comercial de Gestión Inteligente

Burger House Pro es la referencia mínima de calidad para los próximos rubros. Aplicá estos criterios al preparar cada demo para el catálogo. Registrá evidencia de lo que se puede hacer y de lo que falta validar.

| Criterio | Prueba para dar el visto bueno |
|---|---|
| Identidad y contexto | Abrir con una jornada en curso, datos ficticios coherentes y una vista propia del oficio. Usar imágenes realistas cuando ayuden a reconocer productos. |
| Trabajo completo | Resolver un caso de principio a fin y una excepción. Verificar que saldos, estados y métricas cambien en conjunto. |
| Análisis comercial | Permitir comparar períodos equivalentes y consultar los registros que explican el indicador. Separar cobros, pendientes y anulaciones. |
| Sugerencia en el momento de decidir | Mostrar el hallazgo, período, cantidad de casos, referencia y acción posible. Permitir descartarla. Ocultarla si dejó de aplicar. |
| Medición | Definir qué resultado se espera mejorar. Registrar si se mostró y aceptó la propuesta. Comparar con un grupo o período comparable antes de atribuirle una mejora. |
| Predicciones | Cuando se usen, identificar horizonte, datos de partida y error en períodos anteriores. Con poco historial, mostrar la limitación. Distinguir una frecuencia observada de un pronóstico. |
| Confianza | Separar simulación, resultados medidos y estimaciones. Validar doble toque, permisos, reinicio, pantalla chica y recorrido sin ayuda. |

### Ejemplo de control sobre Burger House Pro

En los 30 días ficticios iniciales, 161 de 752 tickets con Doble Smash incluyeron Sprite (21,4 %). En otros tickets con hamburguesas individuales fueron 264 de 1.120 (23,6 %). No hay evidencia de preferencia especial por Sprite. En cambio, 251 tickets con Doble Smash no incluyeron ninguna de las tres bebidas (33,4 %). Probar ofrecer una bebida disponible cuando el pedido todavía no tenga una. Medir la proporción de tickets con bebida y, si se conocen costos, el margen por ticket. Excluir combos con bebida incluida.

### Decisiones que debe poder explorar el cliente

| Rubro | Ejemplo de oportunidad | Indicador para evaluar el resultado |
|---|---|---|
| Kiosco | Detectar ventas conjuntas o anticipar faltantes según rotación y plazo de entrega. | Tickets con producto adicional y horas sin stock. |
| Taller | Identificar órdenes demoradas por repuestos y priorizar reclamos a proveedores. | Horas de espera y entregas a tiempo. |
| Consultorio | Detectar franjas con cancelaciones y proponer cubrir vacantes con lista de espera. | Turnos recuperados y ocupación por franja. |
| Ferretería | Sugerir un traslado desde otra sucursal antes de comprar. | Faltantes evitados y costo del traslado. |

Estos criterios guían las próximas revisiones. La referencia de diseño por sí sola no certifica que cada función ya esté implementada.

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