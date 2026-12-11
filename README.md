# Recordatorios de rifa por WhatsApp

Mini herramienta de una sola página (HTML + JavaScript, sin instalación) que lee el Excel de control de una rifa y genera, para cada persona que aún no ha pagado, un mensaje de recordatorio listo para abrir en WhatsApp.

## Uso
1. Abre `index.html` en el navegador (necesita internet para cargar la librería SheetJS).
2. Carga tu archivo de control (`.xlsx`): columnas **Número, Nombre, Contacto, ¿Pagó?** con los datos desde la fila 3.
3. Edita el mensaje si quieres. Marcadores: `{nombre}`, `{numeros}`, `{total}`.
4. Pulsa **Enviar** junto a cada persona: se abre WhatsApp con el mensaje escrito y solo falta enviarlo.

## Reglas
- Cualquier marca en **¿Pagó?** (✔, x, sí…) cuenta como pagado; vacío, "no", "❌" o "pendiente" cuenta como no pagado.
- Se agrupa por número de celular: cada persona recibe un solo mensaje con todos sus números.
- Celulares de 10 dígitos se convierten a formato Colombia (+57).

## Privacidad
El archivo se procesa en tu navegador y no se sube a ningún servidor. No subas tu Excel real al repositorio (`.gitignore` ya excluye `.xlsx`).

## Publicar en GitHub Pages (opcional)
Settings → Pages → Deploy from branch → `main` / root.
