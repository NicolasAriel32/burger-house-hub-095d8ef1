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