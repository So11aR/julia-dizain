interface PageSeo {
	title: string
	description: string
	image?: string
}

const SITE_NAME = 'Юлия Солнцева — архитектурное бюро'

export function usePageSeo({ title, description, image }: PageSeo) {
	useSeoMeta({
		title,
		description,
		ogTitle: title,
		ogDescription: description,
		ogType: 'website',
		ogSiteName: SITE_NAME,
		ogLocale: 'ru_RU',
		ogImage: image,
		twitterCard: 'summary_large_image',
		twitterTitle: title,
		twitterDescription: description,
	})
}
