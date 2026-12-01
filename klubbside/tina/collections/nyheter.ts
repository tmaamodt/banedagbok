import type { Collection } from 'tinacms';
import { bildeFelt, brodtekst } from './felles';

export const Nyheter: Collection = {
	name: 'nyhet',
	label: 'Nyheter',
	path: 'src/content/nyheter',
	format: 'md',
	defaultItem: () => ({ dato: new Date().toISOString(), bildeVisning: 'hele' }),
	ui: {
		router: ({ document }) => `/nyheter/${document._sys.filename}`,
		filename: {
			// Lag filnavn (og nettadresse) automatisk fra tittelen: «Første trening!» → forste-trening
			slugify: (values: { tittel?: string }) =>
				(values?.tittel || 'nyhet')
					.toLowerCase()
					.replace(/æ/g, 'ae')
					.replace(/ø/g, 'o')
					.replace(/å/g, 'a')
					.normalize('NFKD')
					.replace(/[̀-ͯ]/g, '')
					.replace(/[^a-z0-9]+/g, '-')
					.replace(/^-+|-+$/g, '')
					.slice(0, 80),
		},
	},
	fields: [
		{ type: 'string', name: 'tittel', label: 'Tittel', isTitle: true, required: true },
		{ type: 'datetime', name: 'dato', label: 'Dato', required: true, ui: { dateFormat: 'DD.MM.YYYY' } },
		{
			type: 'string',
			name: 'ingress',
			label: 'Ingress',
			description: 'Kort sammendrag som vises i nyhetslista og øverst i saken.',
			ui: { component: 'textarea' },
		},
		...bildeFelt(),
		{
			type: 'string',
			name: 'bildeVisning',
			label: 'Hvordan bildet vises',
			description:
				'«Vis hele bildet» krymper bildet så alt synes. «Fyll rammen» fyller hele feltet, men kan kutte kantene.',
			options: [
				{ value: 'hele', label: 'Vis hele bildet (krymp)' },
				{ value: 'fyll', label: 'Fyll rammen (beskjær)' },
			],
			ui: { component: 'radio-group', direction: 'horizontal' } as never,
		},
		brodtekst('body', 'Tekst', true),
	],
};
