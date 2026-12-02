// src/lib/captures.ts

/**
 * Capturas de pantalla por trabajo. Cada carpeta de src/assets/capturas/
 * se llama igual que el `id` del trabajo en portfolioData.ts; cualquier
 * imagen que se agregue ahí aparece sola, ordenada por nombre de archivo.
 */
const modules = import.meta.glob<string>(
  '../assets/capturas/*/*.{jpg,jpeg,png,webp,avif}',
  { eager: true, query: '?url', import: 'default' },
);

export interface Capture {
  src: string;
  /** Nombre del archivo sin extensión; es la clave de `captions`. */
  name: string;
}

export function getCaptures(folder: string): Capture[] {
  return Object.entries(modules)
    .map(([path, src]) => {
      const parts = path.split('/');
      return {
        folder: parts[parts.length - 2],
        file: parts[parts.length - 1],
        src,
      };
    })
    .filter((c) => c.folder === folder)
    .sort((a, b) => a.file.localeCompare(b.file, 'es', { numeric: true }))
    .map((c) => ({ src: c.src, name: c.file.replace(/\.[^.]+$/, '') }));
}
