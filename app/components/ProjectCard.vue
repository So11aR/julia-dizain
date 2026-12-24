<script setup lang="ts">
import type { ProjectPreview } from '~/data/homeProjects'

defineProps<{ project: ProjectPreview }>()
</script>

<template>
	<NuxtLink :to="`/projects/${project.slug}`" class="project-card">
		<picture>
			<img :src="project.image" :alt="project.title" />
		</picture>
		<span class="project-card__text">{{ project.title }}</span>
	</NuxtLink>
</template>
