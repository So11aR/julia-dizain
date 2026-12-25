import type { MaybeRefOrGetter } from 'vue'

interface PageSeo {
	title: MaybeRefOrGetter<string>
	description: MaybeRefOrGetter<string>
	image?: MaybeRefOrGetter<string | undefined>
}

const SITE_NAME = 'Юлия Солнцева — архитектурное бюро'
const DEFAULT_OG_IMAGE = '/img/og/og-default.jpg'

export function usePageSeo({ title, description, image }: PageSeo) {
	const route = useRoute()
	const config = useRuntimeConfig()
	const siteUrl = String(config.public.siteUrl).replace(/\/+$/, '')

	const canonicalUrl = computed(() => {
		const path = route.path === '/' ? '/' : route.path.replace(/\/+$/, '')
		return `${siteUrl}${path}`
	})

	const ogImageUrl = computed(() => {
		const imagePath = toValue(image) || DEFAULT_OG_IMAGE
		return new URL(imagePath, `${siteUrl}/`).href
	})

	const pageTitle = computed(() => toValue(title))
	const pageDescription = computed(() => toValue(description))

	useSeoMeta({
		title: pageTitle,
		description: pageDescription,
		ogTitle: pageTitle,
		ogDescription: pageDescription,
		ogType: 'website',
		ogSiteName: SITE_NAME,
		ogLocale: 'ru_RU',
		ogUrl: canonicalUrl,
		ogImage: ogImageUrl,
		twitterCard: 'summary_large_image',
		twitterTitle: pageTitle,
		twitterDescription: pageDescription,
		twitterImage: ogImageUrl,
	})

	useHead({
		link: [{ rel: 'canonical', href: canonicalUrl }],
	})
}
