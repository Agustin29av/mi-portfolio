# Capturas

Cada carpeta corresponde a un trabajo y se llama igual que su `id` en
`src/data/portfolioData.ts`:

- `tuautogestion/`
- `trading-miami-school/`
- `sweet/`

Cualquier imagen (`.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`) que se agregue a una
carpeta aparece sola en el sitio, ordenada por nombre de archivo. Las dos
primeras se ven como miniaturas y el resto en el visor.

- Nombrarlas con prefijo numérico para fijar el orden: `01-panel.jpg`, `02-chat.jpg`.
- Tamaño recomendado: 1600 px de ancho, apaisadas (la miniatura recorta a 2:1 desde arriba).
- El epígrafe es opcional y se define en `portfolioData.ts`, en `captions`, con el
  nombre del archivo sin extensión como clave:

  ```ts
  captions: { '01-panel': 'Cola de casos del panel de vendedores' }
  ```

Para sumar capturas a otro trabajo, crear una carpeta con su `id`.
No subir capturas con datos reales de clientes o alumnos.
