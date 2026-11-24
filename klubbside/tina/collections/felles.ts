import type { TinaField } from 'tinacms';

/**
 * Felles byggeklosser for skjemaet. Alle sider har faste felt – redaktører kan
 * endre innholdet, men ikke legge til nye seksjoner, farger eller layout.
 */

/** Begrenset verktøylinje for brødtekst: ingen bilder, tabeller eller innebygd kode. */
export const rikTekstVerktoy = ['heading', 'link', 'bold', 'italic', 'ul', 'ol', 'quote'] as const;

export const seoTittel: TinaField = {
	type: 'string',
	name: 'seoTittel',
	label: 'Tittel i nettleserfanen',
	description: 'Vises i fanen og i Google. Kort og beskrivende, f.eks. «Om klubben».',
	required: true,
	isTitle: true,
};

export const seoBeskrivelse: TinaField = {
	type: 'string',
	name: 'seoBeskrivelse',
	label: 'Beskrivelse for Google og deling',
	description: 'Én til to setninger. Står du fast, la feltet stå tomt – da brukes klubbens standardtekst.',
	ui: { component: 'textarea' },
};

export const overskrift: TinaField = {
	type: 'string',
	name: 'overskrift',
	label: 'Overskrift',
	required: true,
};

export const ingress: TinaField = {
	type: 'string',
	name: 'ingress',
	label: 'Ingress',
	description: 'Kort innledning under overskriften (1–3 setninger).',
	ui: { component: 'textarea' },
};

/** Bilde + alternativ tekst. Alt-teksten er påkrevd for universell utforming. */
export function bildeFelt(name = 'bilde', label = 'Bilde'): TinaField[] {
	return [
		{
			type: 'image',
			name,
			label,
			description: 'Liggende bilde, helst minst 1600 px bredt og under 1 MB (JPG eller WebP).',
		},
		{
			type: 'string',
			name: `${name}Alt`,
			label: `${label} – beskrivelse (alt-tekst)`,
			description:
				'Beskriv kort hva bildet viser, for de som bruker skjermleser. F.eks. «Jenter på 9 år jubler etter mål på Aursmoen».',
		},
	];
}

export function brodtekst(name = 'brodtekst', label = 'Brødtekst', isBody = false): TinaField {
	return {
		type: 'rich-text',
		name,
		label,
		isBody,
		description: 'Bruk overskriftsknappen (H2/H3) for mellomtitler, og lenker der det passer.',
		overrides: {
			toolbar: [...rikTekstVerktoy],
			headingLevels: ['h2', 'h3'],
		},
	} as TinaField;
}

export const ingenNyeDokumenter = {
	allowedActions: { create: false, delete: false, createNestedFolder: false },
};
