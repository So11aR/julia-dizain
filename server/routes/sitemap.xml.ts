import { projectPages } from '../../app/data/projects'

const STATIC_ROUTES = ['/', '/about', '/uslugi', '/portfolio', '/work-steps', '/contacts', '/politics']

function escapeXml(value: string) {
	return value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;')
}

export default defineEventHandler((event) => {
	const config = useRuntimeConfig(event)
	const siteUrl = String(config.public.siteUrl).replace(/\/+$/, '')
	const routes = [
		...STATIC_ROUTES,
		...Object.values(projectPages).map((project) => `/projects/${project.slug}`),
	]

	const urls = routes
		.map((path) => `  <url><loc>${escapeXml(`${siteUrl}${path}`)}</loc></url>`)
		.join('\n')

	setResponseHeader(event, 'Content-Type', 'application/xml; charset=utf-8')

	return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
})
