const modules = import.meta.glob('../content/politics.html', {
	query: '?raw',
	import: 'default',
	eager: true,
}) as Record<string, string>

export const politicsContent = Object.values(modules)[0] ?? ''
