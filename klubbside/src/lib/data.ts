/**
 * Henter innhold via Tinas genererte klient. `requestWithMetadata()` legger på
 * metadata slik at visuell redigering (klikk på tekst → riktig felt) virker.
 */
import { requestWithMetadata } from '@tinacms/astro/data';
import client from '../../tina/__generated__/client';

export const hentInnstillinger = () =>
	requestWithMetadata(client.queries.innstillinger({ relativePath: 'innstillinger.json' }));

export const hentForside = () =>
	requestWithMetadata(client.queries.forside({ relativePath: 'forside.json' }), { priority: 'primary' });

export const hentOmKlubben = () =>
	requestWithMetadata(client.queries.omKlubben({ relativePath: 'om-klubben.md' }), { priority: 'primary' });

export const hentLag = () =>
	requestWithMetadata(client.queries.lag({ relativePath: 'lag.json' }), { priority: 'primary' });

export const hentTreningstider = () =>
	requestWithMetadata(client.queries.treningstider({ relativePath: 'treningstider.json' }), { priority: 'primary' });

export const hentSamarbeidspartnere = () =>
	requestWithMetadata(client.queries.samarbeidspartnere({ relativePath: 'samarbeidspartnere.json' }));

/** Samme dokument, men som hovedinnhold (når selve siden redigeres). */
export const hentSamarbeidspartnereSide = () =>
	requestWithMetadata(client.queries.samarbeidspartnere({ relativePath: 'samarbeidspartnere.json' }), { priority: 'primary' });

export const hentBliMed = () =>
	requestWithMetadata(client.queries.bliMed({ relativePath: 'bli-med.md' }), { priority: 'primary' });

export const hentNyhetsside = () =>
	requestWithMetadata(client.queries.nyhetsside({ relativePath: 'nyhetsside.json' }), { priority: 'primary' });

export const hentKontakt = () =>
	requestWithMetadata(client.queries.kontakt({ relativePath: 'kontakt.md' }), { priority: 'primary' });

export const hentNyhet = (slug: string) =>
	requestWithMetadata(client.queries.nyhet({ relativePath: `${slug}.md` }), { priority: 'primary' });

/** Alle nyheter, nyeste først. */
export async function listNyheter() {
	const result = await client.queries.nyhetConnection({ sort: 'dato', last: 500 });
	return (result.data.nyhetConnection.edges ?? [])
		.flatMap((edge) => (edge?.node ? [edge.node] : []))
		.sort((a, b) => new Date(b.dato ?? 0).valueOf() - new Date(a.dato ?? 0).valueOf());
}

export type Innstillinger = Awaited<ReturnType<typeof hentInnstillinger>>['data']['innstillinger'];
export type Forside = Awaited<ReturnType<typeof hentForside>>['data']['forside'];
export type OmKlubben = Awaited<ReturnType<typeof hentOmKlubben>>['data']['omKlubben'];
export type Lag = Awaited<ReturnType<typeof hentLag>>['data']['lag'];
export type Treningstider = Awaited<ReturnType<typeof hentTreningstider>>['data']['treningstider'];
export type Samarbeidspartnere = Awaited<ReturnType<typeof hentSamarbeidspartnere>>['data']['samarbeidspartnere'];
export type BliMed = Awaited<ReturnType<typeof hentBliMed>>['data']['bliMed'];
export type Nyhetsside = Awaited<ReturnType<typeof hentNyhetsside>>['data']['nyhetsside'];
export type Kontakt = Awaited<ReturnType<typeof hentKontakt>>['data']['kontakt'];
export type Nyhet = Awaited<ReturnType<typeof hentNyhet>>['data']['nyhet'];
export type NyhetListeElement = Awaited<ReturnType<typeof listNyheter>>[number];

/** Datoformat på norsk: «15. januar 2026». */
export function formaterDato(dato?: string | null) {
	if (!dato) return '';
	return new Intl.DateTimeFormat('nb-NO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Oslo' }).format(
		new Date(dato),
	);
}

export function isoDato(dato?: string | null) {
	return dato ? new Date(dato).toISOString().slice(0, 10) : undefined;
}

/** Telefonnummer → tel:-lenke. */
export const telLenke = (tlf: string) => `tel:${tlf.replace(/[^\d+]/g, '')}`;

/** Sant hvis et rik-tekst-felt faktisk har innhold (tomt felt = tom «root»). */
export function harTekst(innhold: unknown): boolean {
	if (!innhold) return false;
	if (typeof innhold === 'string') return innhold.trim().length > 0;
	const barn = (innhold as { children?: { type?: string; children?: { text?: string }[] }[] }).children ?? [];
	return barn.some((b) => b.type !== 'p' || (b.children ?? []).some((c) => (c.text ?? '').trim() || (c as { type?: string }).type === 'a'));
}
