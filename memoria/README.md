# Plantilla de memorias en article para la ETSIT-UPV

Versión de `memoria_report_latex` basada en la clase `article`. Conserva la portada institucional, los logotipos, las fuentes, los colores, los márgenes a doble cara, el abstract, el índice y la bibliografía opcional.

## Empezar

1. Personaliza el título, el tipo de trabajo, la asignatura y los autores en `main.tex`. Separa los autores con comas para mostrarlos en líneas independientes.
2. Escribe el contenido en `content/section/1_section.tex`. Añade otros archivos mediante `\input` en `content/section/0_section.tex`.
3. Escribe el abstract en inglés en `opening/abstract.tex`. Si no lo necesitas, comenta `\include{opening/abstract}` en `main.tex`.
4. Ajusta los apéndices en `content/appendix/`. Para omitirlos, comenta `\include{content/appendix/0_appendix}` en `main.tex`.
5. Guarda las figuras en `images/` y enlázalas mediante `\includegraphics`.

## Diferencias respecto a report

- La clase es `article`, con las opciones `twoside,titlepage,12pt`.
- El contenido utiliza `\section`, `\subsection` y `\subsubsection`; no existe `\chapter`.
- Las secciones se numeran 1, 1.1, 1.1.1; los apéndices se identifican con letras A, B, etc.
- Las secciones del cuerpo continúan en la página disponible. La portada, el abstract, el índice, el cuerpo, la bibliografía y los apéndices se separan mediante `\include`.
- No se fuerzan comienzos en página impar ni se insertan hojas separadoras vacías.
- Los preliminares mantienen números romanos (el abstract empieza en II) y el cuerpo empieza en 1. Las cabeceras del cuerpo muestran secciones y subsecciones.
- Las figuras, tablas y ecuaciones usan la numeración consecutiva propia de `article`.

## Bibliografía opcional

1. Añade entradas a `bibliography/references.bib` y cítalas mediante `\cite{clave}`.
2. Descomenta `\include{bibliography/bibliography}` en `main.tex` para mostrar la lista final.

Para ocultarla, comenta esa misma línea. El soporte de citas está siempre cargado; no hay que activar ninguna variable. La lista incluye las referencias citadas: si todavía no hay citas, no aparecerán entradas.

Se usa `biblatex` con Biber y estilo IEEE. La bibliografía aparece a una columna y se incorpora al índice como sección.

## Compilación

Requiere XeLaTeX, `latexmk`, las fuentes Libertinus e IBM Plex Mono y Biber para procesar las referencias. No uses pdfLaTeX.

Desde esta carpeta:

```sh
mkdir -p auxiliary_files/opening auxiliary_files/content/section auxiliary_files/content/appendix auxiliary_files/bibliography
latexmk -xelatex -synctex=1 -interaction=nonstopmode -halt-on-error -file-line-error -emulate-aux-dir -auxdir=auxiliary_files -outdir=. main.tex
```

El resultado es `main.pdf`. Los archivos intermedios se guardan en `auxiliary_files/`; ambos están excluidos mediante `.gitignore`. En LaTeX Workshop, utiliza la receta de XeLaTeX con `main.tex` como raíz.

Si Biber falla en un Mac Apple Silicon con `extracting arm64 binary with lipo failed`, utiliza un ejecutable Biber ARM64 en el `PATH`. En este equipo está disponible en `~/.local/texlive-2026-arm64/bin`; puedes anteponer esa carpeta al `PATH` al ejecutar `latexmk`.
