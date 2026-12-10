import yaml from './data/site.yml?raw';
import { parse } from 'yaml';

export const site = parse(yaml) as Record<string, string>;

/** Préfixe un chemin interne (page ou média) avec le sous-dossier du site. */
export function u(path: string | null | undefined): string {
  if (!path) return '';
  if (/^(https?:|mailto:|#)/.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + (path.startsWith('/') ? path : '/' + path);
}

export function dateFr(d: Date | null | undefined): string {
  if (!d) return '';
  return d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
