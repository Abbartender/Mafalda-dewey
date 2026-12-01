# Pensar el Mundo · Revista de Primer Grado 2026

Revista digital con efecto de pasar página. Cada página muestra a un chico o una chica de Primer Grado con su pregunta del video de cierre "Mafalda: Pensar el Mundo".

- Sitio estático: `index.html`, `styles.css`, `app.js` e `img/`.
- Efecto de página: [StPageFlip](https://github.com/Nodlik/StPageFlip) (`page-flip@2.0.7`, desde jsDelivr).
- Para editar textos o el orden de las páginas: arreglo `SECTIONS` al principio de `app.js`.

## Ver en local

```bash
python3 -m http.server 5173
```

## Desplegar

En Vercel: "Add New → Project", importar este repositorio, Framework Preset "Other", sin comando de build. Cada push a `main` se publica solo.
