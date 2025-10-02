// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	runtimeConfig: {
		public: {
			API: 'http://localhost:8000',
		},
		cookies: {
			CRYPTO_KEY: 'ESTA_ES_UNA_LLAVE_DE_DESARROLLO',
			EXPIRY_IN_SECONDS: 60 * 60 * 2,
			REDIS_URL: '',
		},
	},
	typescript: {
		strict: true,
		typeCheck: true,
	},
	css: ['@/assets/scss/main.scss'],
	compatibilityDate: '2025-07-15',
	devtools: { enabled: true },
	modules: [
		'@pinia/nuxt',
		'nuxt-security',
		'@nuxt/eslint',
		'@nuxtjs/i18n',
		'@nuxt/image',
		'@nuxtjs/robots',
	],
	robots: {
		blockAiBots: true,
		blockNonSeoBots: true,
	},
	imports: {
		dirs: ['stores'],
	},
	vite: {
		css: {
			preprocessorOptions: {
				scss: {
					additionalData:
						'@use "@/assets/scss/_variables.scss" as *;',
				},
			},
		},
	},
	app: {
		head: {
			title: 'Site',
			htmlAttrs: {
				lang: 'es',
			},
			link: [
				{
					rel: 'icon',
					type: 'image/vnd.microsoft.icon',
					href: '/favicon.ico',
				},
			],
		},
	},
	site: {
		url: process.env.NUXT_SITE_NAME ?? '',
		name: process.env.NUXT_SITE_URL ?? '',
	},
	i18n: {
		locales: [
			{ code: 'en', file: 'en.json' },
			{ code: 'es', file: 'es.json' },
		],
		defaultLocale: 'es',
		langDir: 'langs',
		strategy: 'prefix_except_default',
		baseUrl: process.env.NUXT_SITE_URL ?? '',
	},
	security: {
		headers: {
			contentSecurityPolicy: {
				'img-src': ['*', 'data:', 'https:'],
			},
			crossOriginEmbedderPolicy: 'credentialless',
		},
	},
	eslint: {
		checker: true,
	},
})
