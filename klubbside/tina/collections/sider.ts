import type { Collection } from 'tinacms';
import {
	bildeFelt,
	brodtekst,
	ingenNyeDokumenter,
	ingress,
	overskrift,
	seoBeskrivelse,
	seoTittel,
} from './felles';

/* ------------------------------------------------------------------ */
/* Innstillinger: klubbnavn, logo og kontaktinfo (brukes på alle sider) */
/* ------------------------------------------------------------------ */
export const Innstillinger: Collection = {
	name: 'innstillinger',
	label: 'Klubbinfo og kontakt',
	path: 'src/content/innstillinger',
	format: 'json',
	ui: { global: true, ...ingenNyeDokumenter },
	fields: [
		{ type: 'string', name: 'klubbnavn', label: 'Klubbnavn', required: true, isTitle: true },
		{
			type: 'string',
			name: 'slagord',
			label: 'Slagord',
			description: 'Vises i bunnen av siden.',
		},
		{
			type: 'string',
			name: 'beskrivelse',
			label: 'Standardbeskrivelse for Google og deling',
			ui: { component: 'textarea' },
		},
		{ type: 'image', name: 'logo', label: 'Logo', description: 'Kvadratisk bilde (PNG eller WebP).' },
		{
			type: 'object',
			name: 'kontakt',
			label: 'Kontaktinformasjon',
			fields: [
				{ type: 'string', name: 'epost', label: 'E-post' },
				{ type: 'string', name: 'telefon', label: 'Telefon', description: 'F.eks. 900 00 000' },
				{ type: 'string', name: 'adresse', label: 'Adresse (bane/klubbhus)', ui: { component: 'textarea' } },
				{
					type: 'string',
					name: 'kartlenke',
					label: 'Lenke til kart',
					description: 'Lim inn en lenke fra Google Maps eller Apple Kart.',
				},
				{ type: 'string', name: 'orgnr', label: 'Organisasjonsnummer' },
			],
		},
		{
			type: 'object',
			name: 'sosiale',
			label: 'Sosiale medier',
			fields: [
				{ type: 'string', name: 'facebook', label: 'Facebook-lenke' },
				{ type: 'string', name: 'instagram', label: 'Instagram-lenke' },
			],
		},
	],
};

/* -------------------------------- Forside -------------------------------- */
export const Forside: Collection = {
	name: 'forside',
	label: 'Forside',
	path: 'src/content/forside',
	format: 'json',
	ui: { router: () => '/', ...ingenNyeDokumenter },
	fields: [
		seoTittel,
		seoBeskrivelse,
		{
			type: 'object',
			name: 'hero',
			label: 'Toppfelt',
			fields: [
				{ type: 'string', name: 'merkelapp', label: 'Liten tekst over overskriften', description: 'F.eks. «Ny klubb · 2026»' },
				overskrift,
				ingress,
				...bildeFelt(),
				{ type: 'string', name: 'knappTekst', label: 'Tekst på hovedknapp (går til «Bli med»)', required: true },
				{
					type: 'string',
					name: 'knapp2Tekst',
					label: 'Tekst på knapp nr. 2 (går til «Lag og treningstider»)',
				},
			],
		},
		{
			type: 'object',
			name: 'intro',
			label: 'Om oss kort',
			fields: [overskrift, brodtekst('tekst', 'Tekst')],
		},
		{
			type: 'object',
			name: 'punkter',
			label: 'Tre grunner til å bli med',
			list: true,
			ui: {
				max: 4,
				itemProps: (item: { tittel?: string }) => ({ label: item?.tittel || 'Nytt punkt' }),
			},
			fields: [
				{ type: 'string', name: 'tittel', label: 'Tittel', required: true },
				{ type: 'string', name: 'tekst', label: 'Tekst', ui: { component: 'textarea' } },
			],
		},
		{
			type: 'object',
			name: 'nyheter',
			label: 'Nyhetsseksjonen',
			fields: [
				{ ...overskrift, required: false },
				{ type: 'string', name: 'lenkeTekst', label: 'Tekst på lenke til alle nyheter' },
			],
		},
		{
			type: 'object',
			name: 'oppfordring',
			label: 'Oppfordring nederst',
			fields: [
				overskrift,
				{ type: 'string', name: 'tekst', label: 'Tekst', ui: { component: 'textarea' } },
				{ type: 'string', name: 'knappTekst', label: 'Tekst på knapp (går til «Bli med»)' },
			],
		},
	],
};

/* ------------------------------ Om klubben ------------------------------ */
export const OmKlubben: Collection = {
	name: 'omKlubben',
	label: 'Om klubben',
	path: 'src/content/om-klubben',
	format: 'md',
	ui: { router: () => '/om-klubben', ...ingenNyeDokumenter },
	fields: [
		seoTittel,
		seoBeskrivelse,
		overskrift,
		ingress,
		...bildeFelt(),
		{
			type: 'string',
			name: 'verdierOverskrift',
			label: 'Overskrift over verdiene',
		},
		{
			type: 'object',
			name: 'verdier',
			label: 'Verdier',
			list: true,
			ui: {
				max: 6,
				itemProps: (item: { tittel?: string }) => ({ label: item?.tittel || 'Ny verdi' }),
			},
			fields: [
				{ type: 'string', name: 'tittel', label: 'Tittel', required: true },
				{ type: 'string', name: 'tekst', label: 'Tekst', ui: { component: 'textarea' } },
			],
		},
		brodtekst('body', 'Brødtekst', true),
	],
};

/* -------------------------- Lag og treningstider -------------------------- */
const ukedager = ['Mandag', 'Tirsdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lørdag', 'Søndag'];

export const Lag: Collection = {
	name: 'lag',
	label: 'Lag og treningstider',
	path: 'src/content/lag',
	format: 'json',
	ui: { router: () => '/lag-og-treningstider', ...ingenNyeDokumenter },
	fields: [
		seoTittel,
		seoBeskrivelse,
		overskrift,
		ingress,
		{
			type: 'object',
			name: 'lag',
			label: 'Lag',
			list: true,
			ui: { itemProps: (item: { navn?: string }) => ({ label: item?.navn || 'Nytt lag' }) },
			fields: [
				{ type: 'string', name: 'navn', label: 'Lagnavn', required: true, description: 'F.eks. «Jenter 2016»' },
				{ type: 'string', name: 'alder', label: 'Alder / årskull', description: 'F.eks. «9–10 år»' },
				{ type: 'string', name: 'beskrivelse', label: 'Kort om laget', ui: { component: 'textarea' } },
				{ type: 'string', name: 'trenere', label: 'Trenere', description: 'Navn, skilt med komma.' },
				{ type: 'string', name: 'kontakt', label: 'Kontakt (e-post eller telefon)' },
				...bildeFelt(),
				{
					type: 'object',
					name: 'treninger',
					label: 'Treningstider',
					list: true,
					ui: {
						itemProps: (item: { dag?: string; fra?: string; til?: string }) => ({
							label: item?.dag ? `${item.dag} ${item.fra ?? ''}–${item.til ?? ''}` : 'Ny treningstid',
						}),
					},
					fields: [
						{ type: 'string', name: 'dag', label: 'Dag', required: true, options: ukedager },
						{ type: 'string', name: 'fra', label: 'Fra (tt:mm)', required: true, description: 'F.eks. 17:30' },
						{ type: 'string', name: 'til', label: 'Til (tt:mm)', required: true, description: 'F.eks. 18:45' },
						{ type: 'string', name: 'sted', label: 'Sted', description: 'F.eks. «Aursmoen kunstgress»' },
					],
				},
			],
		},
		{
			type: 'string',
			name: 'merknad',
			label: 'Merknad under lagene',
			description: 'F.eks. om ferier, vintertrening eller hvor man finner endringer.',
			ui: { component: 'textarea' },
		},
	],
};

/* -------------------------------- Bli med -------------------------------- */
export const BliMed: Collection = {
	name: 'bliMed',
	label: 'Bli med',
	path: 'src/content/bli-med',
	format: 'md',
	ui: { router: () => '/bli-med', ...ingenNyeDokumenter },
	fields: [
		seoTittel,
		seoBeskrivelse,
		overskrift,
		ingress,
		...bildeFelt(),
		{ type: 'string', name: 'stegOverskrift', label: 'Overskrift over stegene' },
		{
			type: 'object',
			name: 'steg',
			label: 'Slik blir du med (steg)',
			list: true,
			ui: {
				max: 5,
				itemProps: (item: { tittel?: string }) => ({ label: item?.tittel || 'Nytt steg' }),
			},
			fields: [
				{ type: 'string', name: 'tittel', label: 'Tittel', required: true },
				{ type: 'string', name: 'tekst', label: 'Tekst', ui: { component: 'textarea' } },
			],
		},
		{
			type: 'object',
			name: 'paamelding',
			label: 'Påmeldingsknapp',
			fields: [
				{ type: 'string', name: 'tekst', label: 'Tekst på knapp' },
				{
					type: 'string',
					name: 'lenke',
					label: 'Lenke til påmelding',
					description: 'F.eks. lenke til påmeldingsskjema. Står den tom, går knappen til kontaktsiden.',
				},
			],
		},
		brodtekst('body', 'Praktisk informasjon', true),
		{ type: 'string', name: 'faqOverskrift', label: 'Overskrift over spørsmål og svar' },
		{
			type: 'object',
			name: 'faq',
			label: 'Spørsmål og svar',
			list: true,
			ui: { itemProps: (item: { sporsmal?: string }) => ({ label: item?.sporsmal || 'Nytt spørsmål' }) },
			fields: [
				{ type: 'string', name: 'sporsmal', label: 'Spørsmål', required: true },
				{ type: 'string', name: 'svar', label: 'Svar', ui: { component: 'textarea' } },
			],
		},
	],
};

/* ------------------------------ Nyhetsside ------------------------------ */
export const Nyhetsside: Collection = {
	name: 'nyhetsside',
	label: 'Nyheter – forsiden av nyhetene',
	path: 'src/content/nyhetsside',
	format: 'json',
	ui: { router: () => '/nyheter', ...ingenNyeDokumenter },
	fields: [seoTittel, seoBeskrivelse, overskrift, ingress],
};

/* -------------------------------- Kontakt -------------------------------- */
export const Kontakt: Collection = {
	name: 'kontakt',
	label: 'Kontakt',
	path: 'src/content/kontakt',
	format: 'md',
	ui: { router: () => '/kontakt', ...ingenNyeDokumenter },
	fields: [
		seoTittel,
		seoBeskrivelse,
		overskrift,
		ingress,
		{ type: 'string', name: 'personerOverskrift', label: 'Overskrift over kontaktpersoner' },
		{
			type: 'object',
			name: 'personer',
			label: 'Kontaktpersoner',
			list: true,
			ui: { itemProps: (item: { navn?: string; rolle?: string }) => ({ label: item?.navn ? `${item.navn} (${item.rolle ?? ''})` : 'Ny person' }) },
			fields: [
				{ type: 'string', name: 'navn', label: 'Navn', required: true },
				{ type: 'string', name: 'rolle', label: 'Rolle', description: 'F.eks. «Styreleder» eller «Trener J2016»' },
				{ type: 'string', name: 'epost', label: 'E-post' },
				{ type: 'string', name: 'telefon', label: 'Telefon' },
			],
		},
		brodtekst('body', 'Ekstra tekst', true),
	],
};
