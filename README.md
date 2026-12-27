# Portafolio de Jersson Fernández

Proyecto React 19 y Vite 6 basado en la demo v5. Incluye el código editable, los archivos públicos y una compilación en `dist/` para la ruta `/Portafolio-BI/`.

## Abrir en tu equipo

Descomprime el ZIP. Abre la carpeta `Portafolio-BI` en VS Code y usa su terminal con Node.js 22 o 24 y npm.

```sh
npm ci
npm run dev
```

Abre la dirección que muestra Vite, normalmente [http://localhost:5173/Portafolio-BI/](http://localhost:5173/Portafolio-BI/). La aplicación necesita un servidor web para cargar los módulos. Abrir index.html con doble clic no inicia Vite.

## Editar el contenido

| Archivo o carpeta | Contenido |
| --- | --- |
| src/App.jsx | Menú, idioma, tema y visor de imágenes |
| src/useNavigation.js | Desplazamiento y sección activa |
| src/pages/Home.jsx | Presentación, contacto, CV y gráfico mensual |
| src/components/WhatsApp.jsx | Número y enlace de WhatsApp |
| src/data/profile.js | Experiencia y habilidades en ambos idiomas |
| src/pages/Profile.jsx | Formación e idiomas |
| src/pages/Projects.jsx | Tarjeta de Caso Parking y espacios para proyectos futuros |
| src/pages/CasoParking.jsx | Seis apartados del caso en una pestaña independiente |
| src/data/parking.json | Contenido bilingüe del caso |
| src/data/report.js | Enlace al informe de Power BI, que requiere internet |
| src/pages/Certificates.jsx | Orden y datos de las cuatro credenciales |
| public/ | CV, certificados, imágenes, ilustración y fuente Inter |
| src/styles/ | Estilos generales y ajustes para pantallas pequeñas |

Para actualizar el CV, reemplaza el PDF en `public/` conservando su nombre o cambia también la referencia en Home.jsx. Edita el código fuente y vuelve a generar la compilación después de cada cambio.

## Comprobar la compilación

```sh
npm run lint
npm run build
npm run preview
```

Vite muestra la dirección de la vista previa. En Proyectos, pulsa **Explorar más** para abrir el caso. El parámetro `?parking=1` permite recargarlo directamente en GitHub Pages. El menú usa el fragmento de la URL para cada sección.

## Publicar en el repositorio existente

El ZIP excluye el historial de Git y las dependencias instaladas. Para mantener tu historial, trabaja en una rama de tu repositorio original. Conserva su carpeta oculta `.git`. Sustituye las carpetas anteriores `src` y `public` por las de esta entrega para evitar que queden archivos antiguos. Copia también los archivos de configuración, index.html, package.json y package-lock.json.

La base configurada en vite.config.js es `/Portafolio-BI/`. Si cambias el nombre del repositorio, actualiza esa ruta y la propiedad homepage de package.json. Antes de publicar, revisa los PDF y los datos de contacto que serán públicos.

Con el remoto origin apuntando a tu repositorio y credenciales de Git configuradas, el comando opcional `npm run deploy` genera la compilación y publica dist en la rama gh-pages. En GitHub Pages selecciona esa rama y la carpeta raíz. La entrega del ZIP no publica cambios.
