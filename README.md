<div align="center">

# 🎟️ Recordatorios de Rifa · WhatsApp

**Sube el Excel de tu rifa → obtén un mensaje listo para WhatsApp por cada persona que aún no ha pagado.**

Un solo HTML. Sin instalación, sin servidor, sin login. Tu archivo nunca sale de tu navegador.

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/es/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/es/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/es/docs/Web/JavaScript)
[![SheetJS](https://img.shields.io/badge/SheetJS-1F7A4D?style=for-the-badge&logo=microsoftexcel&logoColor=white)](https://sheetjs.com/)
[![Sin dependencias](https://img.shields.io/badge/sin_build-0_dependencias-brightgreen?style=for-the-badge)](#-tecnología)
[![Privado por diseño](https://img.shields.io/badge/100%25_local-sin_servidores-1f7a4d?style=for-the-badge&logo=shield&logoColor=white)](#-privacidad)

</div>

---

## ✨ ¿Qué hace?

Organizar el cobro de una rifa suele terminar en una hoja de cálculo, 40 chats y mensajes copiados a mano. Esta herramienta hace ese trabajo en tres pasos:

> 📄 **Cargas el Excel** → 🧮 **Calcula quién debe y cuánto** → 💬 **Abres WhatsApp con el mensaje ya escrito**

- 🧾 Lee tu hoja de control `.xlsx` / `.xls` directamente en el navegador.
- 🙅 Ignora a quienes ya pagaron y te muestra un resumen de ellos.
- 👥 Agrupa por celular: **una persona = un solo mensaje**, con todos sus números.
- 💵 Suma el total pendiente y lo formatea en pesos colombianos.
- ✍️ El mensaje es editable, con marcadores `{nombre}`, `{numeros}` y `{total}`.
- 📱 Un clic en **Enviar** abre WhatsApp con todo escrito; solo das enviar.
- 🌗 Diseño responsive con modo claro/oscuro automático.

---

## 🚀 Cómo usarlo

| Paso | Acción |
|:---:|---|
| **1** | Abre `index.html` en tu navegador. También puedes publicarlo en GitHub Pages (ver abajo). |
| **2** | Carga tu archivo de control de la rifa (`.xlsx`). |
| **3** | Ajusta el mensaje si quieres cambiar el texto. |
| **4** | Revisa el resumen y pulsa **Enviar** junto a cada persona pendiente. |

> 💡 Necesitas internet la primera vez: la librería que lee Excel (SheetJS) se carga desde un CDN, con respaldo automático a un segundo CDN si el primero falla.

---

## 📊 Formato del Excel esperado

Los datos empiezan en la **fila 3** (las dos primeras se usan como encabezado/título):

| A | B | C | D |
|:--:|:--:|:--:|:--:|
| **Número** | **Nombre** | **Contacto** | **¿Pagó?** |
| `07` | `María Pérez` | `3106959348` | `sí` |
| `08` | `María Pérez` | `3106959348` | *(vacío)* |
| `09` | `Carlos Ruiz` | `+57 320 111 2233` | `x` |

- La columna **Número** debe ser de 1 o 2 dígitos.
- **Contacto** puede venir con espacios, guiones o `+57`: se limpia solo.
- Filas sin nombre o sin número válido se ignoran.

---

## 🧠 Reglas de negocio

| Regla | Comportamiento |
|---|---|
| **¿Pagó?** con cualquier marca (`sí`, `x`, `✔`, `1`…) | ✅ Cuenta como pagado → no aparece en la lista |
| **¿Pagó?** vacío, `no`, `n`, `❌`, `0`, `pendiente`, `falta`, `debe` | ⏳ Se le genera recordatorio |
| Celular de 10 dígitos | Se convierte a Colombia: `+57…` |
| Celular inválido | Se marca **“Celular inválido”** en lugar del botón |
| Precio por número | `$10.000` (constante `PRICE` en `app.js`) |

<div align="center">

| Marcador | Se reemplaza por | Ejemplo |
|:---:|:---|:---|
| `{nombre}` | Primer nombre, capitalizado | `María` |
| `{numeros}` | Números en lenguaje natural | `los números 07 y 08` |
| `{total}` | Total a pagar formateado | `20.000` |

</div>

---

## 🗂️ Estructura del proyecto

```
recordatorios-rifa-whatsapp/
├── index.html   → estructura de la página
├── styles.css   → estilos (variables, modo oscuro, responsive)
├── app.js       → lectura del Excel y generación de mensajes
└── .vscode/     → abrir/depurar en Edge con F5
```

---

## 🖥️ Abrir y depurar en Edge (VS Code)

El repo ya incluye la configuración lista:

- **F5** → *Abrir index.html en Edge*: lanza Edge con el depurador conectado (breakpoints, consola). Usa un perfil aislado y el puerto `9222`, para no chocar con tu Edge habitual.
- **Ctrl+Shift+B** → *Abrir index.html en Edge (sin depurar)*: solo abre la página, sin depurador.

Archivos implicados: `.vscode/launch.json`, `.vscode/tasks.json` y `.vscode/kill-edge-debug.ps1`.

---

## 🔒 Privacidad

- El Excel **se procesa íntegramente en tu navegador**. No hay backend, no hay subida de archivos.
- Los archivos `.xlsx` / `.xls` están excluidos en `.gitignore`: **no subas tu control real al repositorio**.
- El perfil temporal de Edge que usa la depuración también está excluido.

---

## 🌐 Publicar en GitHub Pages (opcional)

1. **Settings → Pages**.
2. *Source*: **Deploy from a branch**.
3. Rama `main`, carpeta `/ (root)` → **Save**.
4. En un par de minutos tendrás la app en `https://<tu-usuario>.github.io/recordatorios-rifa-whatsapp/`.

---

## 🛠️ Tecnología

- **HTML + CSS + JavaScript** puros: sin frameworks, sin build, sin `node_modules`.
- **SheetJS (xlsx)** para leer Excel en el navegador.
- **API de WhatsApp** vía enlaces `wa.me` / `api.whatsapp.com` — sin integraciones ni tokens.
- Tipografía del sistema, `prefers-color-scheme` para el tema y `safe-area-inset` para móviles con notch.

---

<div align="center">

**Hecho para que cobrar la rifa no te quite la tarde** 🍀

*Si te sirvió, deja una ⭐ en el repo.*

</div>
