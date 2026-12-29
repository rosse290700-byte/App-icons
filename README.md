# App Icons

Colección de recursos gráficos con temática de **Kuromi** (estética *cute / dark*) para personalizar iconos, logotipos y elementos visuales de aplicaciones Android mediante parches de **Morphe**.

> Este repositorio contiene únicamente materiales gráficos y de referencia. No incluye aplicaciones Android ni parches instalables por sí mismo.

**[Abrir galería interactiva en GitHub Pages](https://rosse290700-byte.github.io/App-icons/)** — previsualiza los iconos sobre fondo claro, oscuro, damero o colores de la paleta y prueba máscaras cuadradas, redondeadas y circulares.

## Vista previa y catálogo

Los archivos principales se encuentran en la carpeta [`kuromi.png/`](kuromi.png/). Todos los PNG incluyen información de transparencia (`tRNS` en imágenes indexadas o canal alfa `RGBA`).

| Vista previa | Archivo | Dimensiones | Formato / transparencia | Tamaño | Proporción |
| :---: | --- | :---: | --- | ---: | :---: |
| <img src="kuromi.png/kuromi01.png" alt="kuromi01" width="72" /> | [`kuromi01.png`](kuromi.png/kuromi01.png) | 2000 × 2000 | PNG indexado (`tRNS`) | 406.2 KB | 1:1 |
| <img src="kuromi.png/kuromi02.png" alt="kuromi02" width="72" /> | [`kuromi02.png`](kuromi.png/kuromi02.png) | 360 × 450 | PNG indexado (`tRNS`) | 26.2 KB | 4:5 |
| <img src="kuromi.png/kuromi03.png" alt="kuromi03" width="72" /> | [`kuromi03.png`](kuromi.png/kuromi03.png) | 1280 × 1280 | PNG indexado (`tRNS`) | 257.1 KB | 1:1 |
| <img src="kuromi.png/kuromi04.png" alt="kuromi04" width="72" /> | [`kuromi04.png`](kuromi.png/kuromi04.png) | 2083 × 2341 | PNG RGBA | 317.9 KB | No cuadrada |
| <img src="kuromi.png/kuromi05.png" alt="kuromi05" width="72" /> | [`kuromi05.png`](kuromi.png/kuromi05.png) | 1530 × 1765 | PNG RGBA | 1.1 MB | No cuadrada |
| <img src="kuromi.png/kuromi06.png" alt="kuromi06" width="72" /> | [`kuromi06.png`](kuromi.png/kuromi06.png) | 1491 × 1798 | PNG RGBA | 610.1 KB | No cuadrada |
| <img src="kuromi.png/kuromi07.png" alt="kuromi07" width="72" /> | [`kuromi07.png`](kuromi.png/kuromi07.png) | 2040 × 1853 | PNG RGBA | 1.9 MB | No cuadrada |
| <img src="kuromi.png/kuromi08.png" alt="kuromi08" width="72" /> | [`kuromi08.png`](kuromi.png/kuromi08.png) | 929 × 1192 | PNG RGBA | 785.7 KB | No cuadrada |
| <img src="kuromi.png/kuromi09.png" alt="kuromi09" width="72" /> | [`kuromi09.png`](kuromi.png/kuromi09.png) | 894 × 894 | PNG RGBA | 126.3 KB | 1:1 |

### Archivos comprimidos

| Archivo | Formato | Tamaño | Contenido |
| --- | :---: | ---: | --- |
| [`kuromi.png/kuromi10.zip`](kuromi.png/kuromi10.zip) | ZIP | 1.5 MB | `vecteezy_cute-gothic-bunny-background_24624898.eps`, `.jpg` y `Vecteezy-License-Information.pdf` |
| [`kuromi.png/kuromi11.zip`](kuromi.png/kuromi11.zip) | ZIP | 4.3 MB | `vecteezy_cute-little-bunny-in-social-media-story-template_23948998.eps`, `.jpg` y `Vecteezy-License-Information.pdf` |

## Paleta de colores

Definida en [`kuromi-palette.json`](kuromi-palette.json):

| Nombre | Código HEX | Uso sugerido |
| --- | :---: | --- |
| `pastelLilac` | `#E6CFF5` | Fondos suaves / acentos claros |
| `softPurple` | `#BD95E4` | Elementos secundarios / bordes |
| `pastelPink` | `#FA9FD8` | Detalles y brillos |
| `accentPink` | `#FF66C1` | Resaltados e iconos destacados |
| `darkBlack` | `#1A161F` | Fondos oscuros / contraste |
| `pureWhite` | `#FFFFFF` | Texto claro / contornos |

## Cómo usar los recursos

1. **Descarga el repositorio** desde **Code → Download ZIP** o clónalo:

   ```bash
   git clone https://github.com/rosse290700-byte/App-icons.git
   ```

2. **Elige y prepara la imagen**: descomprime el recurso si está en ZIP y verifica que las dimensiones, el formato y el nombre del archivo coincidan con lo que pide el parche de Morphe.
   - Si el parche requiere iconos cuadrados (`1:1`), usa directamente `kuromi01.png`, `kuromi03.png` o `kuromi09.png`, o coloca las demás imágenes sobre un lienzo cuadrado con margen antes de redimensionar.
3. **Aplica el parche**: sigue las instrucciones específicas del parche de Morphe correspondiente a la aplicación.
   - Si admite **iconos adaptativos**, asigna las capas de primer plano (*foreground*) y fondo (*background*) por separado y prueba el resultado en tu launcher, ya que la máscara y el recorte pueden variar.
   - Conserva siempre una copia de seguridad de los archivos originales.

La compatibilidad y el procedimiento exacto dependen de cada aplicación, el parche elegido y la versión de Morphe.

## Estructura del repositorio

```text
App-icons/
├── .github/workflows/blank.yml   # Validación automática del repositorio (JSON, PNG/ZIP, conflictos y README)
├── .vscode/                      # Configuración recomendada del editor
│   ├── extensions.json           # Extensiones recomendadas
│   └── settings.json             # Ajustes del área de trabajo
├── kuromi.png/                   # Imágenes PNG y paquetes ZIP de Kuromi
├── .gitignore                    # Exclusiones de sistema, temporales y artefactos Android
├── .nojekyll                     # Desactiva Jekyll en GitHub Pages
├── .nomedia                      # Marcador para evitar indexación en Android
├── index.html                    # Galería estática para GitHub Pages
├── styles.css                    # Estilos con la paleta de Kuromi
├── app.js                        # Filtros, fondos, máscaras y vista previa modal
├── kuromi-palette.json           # Metadatos y paleta de colores Kuromi
├── README.md
└── SECURITY.md                   # Política de seguridad
```

## Recursos adicionales

También puedes consultar y descargar la colección compartida en Google Drive:

[Abrir la carpeta de recursos en Google Drive](https://drive.google.com/drive/folders/1TVgtI3MeYiO9YMsTWwDbx4qi9tSAY40n?usp=drive_link)

## Créditos, derechos y uso

Este es un proyecto no oficial y no está afiliado ni respaldado por Sanrio, Morphe ni los desarrolladores de las aplicaciones que se personalicen. **Kuromi** y los personajes, nombres y marcas relacionados pertenecen a Sanrio y/o a sus respectivos titulares.

Este repositorio no declara una licencia general sobre los archivos incluidos ni garantiza que estén libres de derechos. En particular, `kuromi10.zip` y `kuromi11.zip` contienen archivos `Vecteezy-License-Information.pdf` con las condiciones específicas de cada descarga. Antes de usar, modificar o redistribuir cualquier recurso fuera del ámbito personal, verifica su autoría, licencia y permisos aplicables.
