// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tina from '@tinacms/astro/integration';
import { tinaAdminDevRedirect } from '@tinacms/astro/vite';

// Alle sider bygges som statisk HTML. Det eneste som kjøres på forespørsel er
// /tina-island/…, som bare brukes når en redaktør redigerer i Tina. På Netlify
// blir det en liten Netlify Function; lokalt brukes en Node-server.
async function getAdapter() {
	if (process.env.NETLIFY || process.env.DEPLOY_ADAPTER === 'netlify') {
		return (await import('@astrojs/netlify')).default();
	}
	return (await import('@astrojs/node')).default({ mode: 'standalone' });
}

function getSiteUrl() {
	if (process.env.SITE_URL) return process.env.SITE_URL;
	if (process.env.NETLIFY && process.env.URL) return process.env.URL;
	return 'http://localhost:4321';
}

export default defineConfig({
	site: getSiteUrl(),
	output: 'static',
	adapter: await getAdapter(),
	trailingSlash: 'ignore',
	redirects: { '/lag-og-treningstider': '/lag' },
	integrations: [sitemap({ filter: (page) => !page.includes('/admin') }), tina()],
	build: { inlineStylesheets: 'always' },
	vite: {
		plugins: [tinaAdminDevRedirect()],
		ssr: { noExternal: ['@tinacms/astro', '@tinacms/bridge'] },
		build: {
			rollupOptions: {
				onwarn(warning, warn) {
					if (warning.code === 'UNUSED_EXTERNAL_IMPORT' && warning.exporter === 'tinacms/dist/client') return;
					warn(warning);
				},
			},
		},
	},
});
