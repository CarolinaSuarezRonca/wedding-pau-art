# Conectar el formulario RSVP con Google Sheets

Las respuestas de `rsvp.html` se guardan en una hoja de cálculo de Google por medio de un pequeño script (`Code.gs`). Se configura una sola vez.

Los nombres de los menús pueden variar un poco según el idioma de la cuenta; entre paréntesis está el nombre en inglés.

## 1. Crear la hoja y pegar el código

1. Entrar a [sheets.new](https://sheets.new) con la cuenta de Google donde se quieren guardar las respuestas y ponerle un nombre a la hoja, por ejemplo "RSVP boda".
2. En esa hoja, abrir **Extensiones > Apps Script** (*Extensions > Apps Script*).
3. Borrar lo que aparezca en el editor, pegar todo el contenido de `Code.gs` y guardar.

Las respuestas van a la pestaña "Hoja 1"; los títulos de las columnas se crean solos con la primera. Si se le cambia el nombre a la pestaña, hay que cambiar también `SHEET_NAME` al principio de `Code.gs` y publicar una versión nueva; si no, el script crea otra pestaña "Hoja 1".

Para que la fecha salga en hora de Uruguay: **Archivo > Configuración** (*File > Settings*) y elegir la zona horaria de Montevideo.

**No sirve un archivo de Excel.** Si al lado del nombre aparece la etiqueta `.XLSX`, Apps Script no funciona en ese archivo. Hay que usar una hoja nueva o convertirlo con **Archivo > Guardar como Hojas de cálculo de Google** (*File > Save as Google Sheets*), que crea una copia aparte: el Excel original no recibe las respuestas.

## 2. Publicar el script

1. Arriba a la derecha: **Implementar > Nueva implementación** (*Deploy > New deployment*).
2. En el engranaje, elegir **Aplicación web** (*Web app*).
3. Completar:
   - **Ejecutar como** (*Execute as*): **Yo** (*Me*).
   - **Quién tiene acceso** (*Who has access*): **Cualquier persona** (*Anyone*). No elegir la opción que pide tener cuenta de Google, porque los invitados no podrían enviar el formulario.
4. Tocar **Implementar** (*Deploy*) y autorizar el acceso con la misma cuenta. Si Google avisa que la aplicación no está verificada, es porque el script es propio: entrar en **Configuración avanzada** (*Advanced*) y continuar al proyecto.
5. Copiar la **URL de la aplicación web**. Termina en `/exec`.

La hoja sigue siendo privada: esa URL solo permite agregar respuestas, no leerlas.

## 3. Pegar la URL en la página

En `rsvp.html`, buscar esta línea y pegar la URL entre las comillas:

```js
var GOOGLE_SCRIPT_URL = "";
```

Guardar y subir el cambio a la rama `main` en GitHub, que es la que se publica en el sitio. Mientras esté vacía, el formulario avisa que todavía no está habilitado y no envía nada.

## 4. Probar

1. Abrir `https://paulayarturo.com/rsvp.html` (no hay ningún enlace a esta página; hay que escribir la dirección).
2. Enviar una respuesta de prueba.
3. Comprobar que aparezca en la pestaña "Hoja 1" de la hoja y después borrar esa fila.

Si aparece "No pudimos confirmar que tu respuesta se haya guardado", revisar que la URL esté completa y que el acceso sea **Cualquier persona**.

Al abrir la URL `/exec` directamente en el navegador aparece un error sobre `doGet`. Es normal: el script solo recibe respuestas del formulario.

## Si más adelante se cambia el código

Guardar en el editor no alcanza; hay que publicar una versión nueva:

1. **Implementar > Gestionar implementaciones** (*Deploy > Manage deployments*).
2. Tocar el lápiz para editar la implementación existente.
3. En **Versión** (*Version*), elegir **Nueva versión** (*New version*) y tocar **Implementar** (*Deploy*).

Así la URL sigue siendo la misma. Con "Nueva implementación" se genera otra URL, y habría que volver a pegarla en `rsvp.html`.

Las opciones de asistencia y de restricción alimentaria están en `rsvp.html` y en `Code.gs`. Si se cambia una, hay que cambiarla igual en los dos archivos; si no, el script rechaza la respuesta.
