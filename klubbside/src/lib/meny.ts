/** Hovedmenyen er fast i koden, slik at strukturen ikke kan brytes i Tina. */
export const meny = [
	{ tittel: 'Forside', lenke: '/' },
	{ tittel: 'Om klubben', lenke: '/om-klubben' },
	{ tittel: 'Lag', lenke: '/lag' },
	{ tittel: 'Treningstider', lenke: '/treningstider' },
	{ tittel: 'Bli med', lenke: '/bli-med' },
	{ tittel: 'Nyheter', lenke: '/nyheter' },
	{ tittel: 'Kontakt', lenke: '/kontakt' },
];

export const erAktiv = (lenke: string, sti: string) =>
	lenke === '/' ? sti === '/' : sti === lenke || sti.startsWith(`${lenke}/`);
