# Portafolio de Agustín Avilés

Sitio de una página hecho con React 19, TypeScript, Vite y Tailwind CSS 4.

## Desarrollo

```bash
npm install
npm run dev
```

`npm run build` genera el sitio en `dist/` y `npm run lint` corre ESLint.

## Dónde se edita cada cosa

- **Contenido** (textos, experiencia, stack, enlaces): `src/data/portfolioData.ts`.
- **Capturas** de cada trabajo: `src/assets/capturas/<id>/`. Ver el README de esa carpeta.
- **CV**: `public/Agustin_Aviles_CV.pdf`.
- **Colores y tipografías**: `@theme` en `src/index.css`.

## Formulario de contacto

Usa [Web3Forms](https://web3forms.com). Copiar `.env.example` a `.env.local` y completar
`VITE_WEB3FORMS_KEY`; en producción, definir la misma variable en el hosting.
