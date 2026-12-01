import { defineConfig } from 'tinacms';
import { Nyheter } from './collections/nyheter';
import { BliMed, Forside, Innstillinger, Kontakt, Lag, Nyhetsside, OmKlubben, Samarbeidspartnere, Treningstider } from './collections/sider';

// Grenen Tina skal lese og lagre til. Netlify setter HEAD automatisk.
const branch = process.env.TINA_BRANCH || process.env.HEAD || 'main';

export default defineConfig({
	branch,
	clientId: process.env.PUBLIC_TINA_CLIENT_ID,
	token: process.env.TINA_TOKEN,

	build: {
		outputFolder: 'admin',
		publicFolder: 'public',
	},
	media: {
		tina: {
			mediaRoot: 'bilder',
			publicFolder: 'public',
		},
	},
	schema: {
		collections: [Forside, OmKlubben, Lag, Treningstider, BliMed, Nyheter, Nyhetsside, Samarbeidspartnere, Kontakt, Innstillinger],
	},
});
