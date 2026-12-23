import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
	worker: {
		name: 'aurelia',
		entrypoint: '@astrojs/cloudflare/entrypoints/server',
		compatibilityDate: '2026-08-29',
		compatibilityFlags: ['global_fetch_strictly_public'],
		domains: ['blog.re-taro.dev'],
		// 本番はカスタムドメインのみで配信する。PR プレビューは preview URL (pr-<番号>-aurelia.<subdomain>.workers.dev) を使う
		workersDev: false,
		previewUrls: true,
		observability: {
			enabled: true,
		},
		env: {
			ASSETS: bindings.assets(),
			IMAGES: bindings.images({}),
		},
	},
});
