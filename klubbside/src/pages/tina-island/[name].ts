/**
 * Endepunktet Tina bruker for å oppdatere redigerbare områder live.
 * Kjøres på forespørsel (Netlify Function), resten av siden er statisk.
 */
import type { APIRoute } from 'astro';
import { experimental_createIslandRoute } from '@tinacms/astro/experimental';
import { islands } from '../../lib/islands';

export const prerender = false;
export const ALL: APIRoute = experimental_createIslandRoute(islands);
