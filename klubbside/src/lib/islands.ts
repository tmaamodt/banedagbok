/**
 * Redigerbare områder («øyer»). Når en redaktør endrer noe i Tina, henter
 * siden det oppdaterte området fra /tina-island/<navn> og bytter det ut live.
 * Ny redigerbar seksjon = ny oppføring her.
 */
import type { IslandRegistry } from '@tinacms/astro/experimental';

import Topp from '../components/Topp.astro';
import Bunn from '../components/Bunn.astro';
import ForsideInnhold from '../components/islands/ForsideInnhold.astro';
import OmKlubbenInnhold from '../components/islands/OmKlubbenInnhold.astro';
import LagInnhold from '../components/islands/LagInnhold.astro';
import TreningstiderInnhold from '../components/islands/TreningstiderInnhold.astro';
import SamarbeidspartnereInnhold from '../components/islands/SamarbeidspartnereInnhold.astro';
import PartnerBand from '../components/PartnerBand.astro';
import BliMedInnhold from '../components/islands/BliMedInnhold.astro';
import NyhetssideTopp from '../components/islands/NyhetssideTopp.astro';
import KontaktInnhold from '../components/islands/KontaktInnhold.astro';
import NyhetInnhold from '../components/islands/NyhetInnhold.astro';
import {
	hentBliMed,
	hentForside,
	hentInnstillinger,
	hentKontakt,
	hentLag,
	hentNyhet,
	hentNyhetsside,
	hentOmKlubben,
	hentSamarbeidspartnere,
	hentSamarbeidspartnereSide,
	hentTreningstider,
	listNyheter,
} from './data';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const d = (data: unknown) => (data as { data?: any }).data;

export const islands: IslandRegistry = {
	topp: {
		fetch: () => hentInnstillinger(),
		component: Topp,
		wrapper: { tag: 'div' },
		propsFromData: (data, params) => ({ innstillinger: d(data)?.innstillinger, sti: params.get('sti') ?? '' }),
	},
	bunn: {
		fetch: () => hentInnstillinger(),
		component: Bunn,
		wrapper: { tag: 'div' },
		propsFromData: (data) => ({ innstillinger: d(data)?.innstillinger }),
	},
	forside: {
		fetch: async () => {
			const [side, nyheter] = await Promise.all([hentForside(), listNyheter()]);
			return { ...side, nyheter };
		},
		component: ForsideInnhold,
		wrapper: { tag: 'div' },
		propsFromData: (data) => ({ side: d(data)?.forside, nyheter: (data as { nyheter?: unknown }).nyheter }),
	},
	omKlubben: {
		fetch: () => hentOmKlubben(),
		component: OmKlubbenInnhold,
		wrapper: { tag: 'div' },
		propsFromData: (data) => ({ side: d(data)?.omKlubben }),
	},
	lag: {
		fetch: () => hentLag(),
		component: LagInnhold,
		wrapper: { tag: 'div' },
		propsFromData: (data) => ({ side: d(data)?.lag }),
	},
	treningstider: {
		fetch: () => hentTreningstider(),
		component: TreningstiderInnhold,
		wrapper: { tag: 'div' },
		propsFromData: (data) => ({ side: d(data)?.treningstider }),
	},
	samarbeidspartnere: {
		fetch: () => hentSamarbeidspartnereSide(),
		component: SamarbeidspartnereInnhold,
		wrapper: { tag: 'div' },
		propsFromData: (data) => ({ side: d(data)?.samarbeidspartnere }),
	},
	partnerband: {
		fetch: () => hentSamarbeidspartnere(),
		component: PartnerBand,
		wrapper: { tag: 'div' },
		propsFromData: (data) => ({ side: d(data)?.samarbeidspartnere }),
	},
	bliMed: {
		fetch: () => hentBliMed(),
		component: BliMedInnhold,
		wrapper: { tag: 'div' },
		propsFromData: (data) => ({ side: d(data)?.bliMed }),
	},
	nyhetsside: {
		fetch: () => hentNyhetsside(),
		component: NyhetssideTopp,
		wrapper: { tag: 'div' },
		propsFromData: (data) => ({ side: d(data)?.nyhetsside }),
	},
	kontakt: {
		// Kontaktsiden viser også klubbens kontaktinfo (fra «Klubbinfo og kontakt»),
		// så begge dokumentene hentes og kan redigeres herfra.
		fetch: async () => {
			const [side, info] = await Promise.all([hentKontakt(), hentInnstillinger()]);
			return { side, info };
		},
		component: KontaktInnhold,
		wrapper: { tag: 'div' },
		propsFromData: (data) => {
			const { side, info } = data as { side: unknown; info: unknown };
			return { side: d(side)?.kontakt, innstillinger: d(info)?.innstillinger };
		},
	},
	nyhet: {
		fetch: (_req, params) => hentNyhet(params.get('slug') ?? ''),
		component: NyhetInnhold,
		wrapper: { tag: 'div' },
		propsFromData: (data) => ({ nyhet: d(data)?.nyhet }),
	},
};
