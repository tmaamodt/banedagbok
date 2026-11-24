import type { Collection } from 'tinacms';
import { bildeFelt, brodtekst } from './felles';

export const Nyheter: Collection = {
	name: 'nyhet',
	label: 'Nyheter',
	path: 'src/content/nyheter',
	format: 'md',
	defaultItem: () => ({ dato: new Date().toISOString() }),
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
		brodtekst('body', 'Tekst', true),
	],
};
