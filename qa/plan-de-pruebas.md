# Plan de pruebas (QA: Anthony Travieso)

## Criterios de aceptación

| HU | Criterio |
|---|---|
| HU1 Reportar punto | Con dirección y descripción se muestra un número de reporte. Si falta alguna, no se envía y se indica cuál. |
| HU2 Adjuntar foto | Una imagen JPG o PNG aparece en el reporte. Otro tipo de archivo se rechaza con un aviso. |
| HU3 Identificarse | Con datos correctos se accede al panel. Con datos incorrectos se muestra un error. |
| HU4 Ver pendientes | Se muestran zona y fecha, del más antiguo al más reciente. |
| HU5 Cambiar estado | El nuevo estado se guarda y el vecino lo ve. Solo el personal identificado puede cambiarlo. |
| HU6 Consultar reporte | Con un número válido se muestra: pendiente, programado o recogido. Con uno inexistente, un aviso. |

## Matriz de riesgos

| HU | Impacto | Probabilidad de fallo | Prioridad de prueba |
|---|---|---|---|
| HU1 | Alto | Media | Alta |
| HU2 | Medio | Media | Media |
| HU3 | Alto | Media | Alta |
| HU4 | Medio | Baja | Media |
| HU5 | Alto | Media | Alta |
| HU6 | Medio | Baja | Baja |

## Casos de prueba

| ID | HU | Pasos | Resultado esperado | Estado |
|---|---|---|---|---|
| CP01 | HU1 | Enviar dirección y descripción | Aparece un número de reporte | Pendiente |
| CP02 | HU1 | Enviar sin dirección | No se envía y se avisa | Pendiente |
| CP03 | HU2 | Adjuntar una imagen JPG | La imagen se ve en el reporte | Pendiente |
| CP04 | HU2 | Adjuntar un PDF | Se rechaza con un aviso | Pendiente |
| CP05 | HU3 | Entrar con datos correctos | Se abre el panel | Pendiente |
| CP06 | HU3 | Entrar con contraseña incorrecta | Mensaje de error, sin acceso | Pendiente |
| CP07 | HU4 | Abrir la lista con 3 reportes de fechas distintas | Orden del más antiguo al más reciente | Pendiente |
| CP08 | HU5 | Cambiar un reporte a "programado" y consultarlo | El vecino ve "programado" | Pendiente |
| CP09 | HU5 | Intentar cambiar el estado sin identificarse | No se permite | Pendiente |
| CP10 | HU6 | Consultar un número inexistente | Aviso de que no existe | Pendiente |
