const rawProjectFiles = import.meta.glob('../content/projects/*.html', {
	query: '?raw',
	import: 'default',
	eager: true,
}) as Record<string, string>

const projectContentBySlug: Record<string, string> = Object.fromEntries(
	Object.entries(rawProjectFiles).map(([filePath, content]) => {
		const fileName = filePath.split('/').pop() ?? ''
		return [fileName.replace(/\.html$/, ''), content]
	}),
)

export function getProjectContent(slug: string): string {
	return projectContentBySlug[slug] ?? ''
}
