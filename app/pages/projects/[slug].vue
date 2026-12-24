<script setup lang="ts">
import { projectPages } from '~/data/projects'
import { getProjectContent } from '~/data/projectContent'

const route = useRoute()
const router = useRouter()

const slug = computed(() => String(route.params.slug))
const project = computed(() => projectPages[slug.value] ?? null)
const content = computed(() => (project.value ? getProjectContent(project.value.slug) : ''))

if (!project.value) {
	throw createError({
		statusCode: 404,
		statusMessage: 'Проект не найден',
		fatal: true,
	})
}

const seoTitle = computed(() =>
	project.value ? `${project.value.title} — Юлия Солнцева` : 'Проект — Юлия Солнцева',
)
const seoDescription = computed(() => {
	if (!project.value) return ''
	const parts = [project.value.title]
	if (project.value.category) parts.push(`Направление: ${project.value.category}`)
	parts.push('Портфолио архитектурного бюро Юлии Солнцевой.')
	return parts.join('. ') + '.'
})

useSeoMeta({
	title: seoTitle,
	description: seoDescription,
	ogTitle: seoTitle,
	ogDescription: seoDescription,
	ogType: 'website',
	ogSiteName: 'Юлия Солнцева — архитектурное бюро',
	ogLocale: 'ru_RU',
	twitterCard: 'summary_large_image',
	twitterTitle: seoTitle,
	twitterDescription: seoDescription,
})

function onContentClick(event: MouseEvent) {
	if (event.defaultPrevented || event.button !== 0) return
	if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

	const target = event.target as HTMLElement | null
	const anchor = target?.closest<HTMLAnchorElement>('a[href]')
	if (!anchor) return

	const href = anchor.getAttribute('href')
	if (!href || !href.startsWith('/')) return

	event.preventDefault()
	router.push(href)
}
</script>

<template>
	<div v-if="project" class="project-page">
		<ProjectHero
			:title-html="project.titleHtml"
			:slides="project.slides"
			:pagination="project.pagination"
		/>

		<div class="project-content" @click="onContentClick">
			<main :class="project.mainClass">
				<div class="container">
					<ProjectBreadcrumbs
						:category="project.breadcrumbCategory"
						:title="project.breadcrumbTitle"
						:tablet-arrow-in-picture="project.breadcrumbTabletArrowInPicture ?? true"
					/>
					<div v-html="content"></div>
				</div>
			</main>
		</div>
	</div>
</template>
