// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	compatibilityDate: '2026-01-01',
	devtools: { enabled: false },
	ssr: true,

	css: ['~/assets/scss/main.scss'],

	app: {
		head: {
			htmlAttrs: { lang: 'ru' },
			meta: [
				{ charset: 'utf-8' },
				{ name: 'viewport', content: 'width=device-width, initial-scale=1' },
				{ name: 'format-detection', content: 'telephone=no' },
				{ name: 'yandex-verification', content: '73133f335b0c7e29' },
				{ name: 'theme-color', content: '#ffffff' },
			],
			link: [
				{ rel: 'icon', type: 'image/svg+xml', href: '/img/favicons/favicon.svg' },
				{ rel: 'apple-touch-icon', sizes: '180x180', href: '/img/favicons/apple-touch-icon.png' },
			],
		},
	},

	runtimeConfig: {
		public: {
			chatraId: process.env.NUXT_PUBLIC_CHATRA_ID || 'TY8We98re9ZX4PhP6',
		},
	},

	nitro: {
		prerender: {
			crawlLinks: true,
			routes: ['/', '/about', '/uslugi', '/portfolio', '/work-steps', '/contacts', '/politics'],
		},
	},

	typescript: {
		strict: true,
		typeCheck: false,
	},

	vite: {
		css: {
			preprocessorOptions: {
				scss: {
					silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'legacy-js-api'],
				},
			},
		},
	},
});
