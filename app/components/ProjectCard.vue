<script setup lang="ts">
import type { ProjectPreview } from '~/data/homeProjects'

defineProps<{ project: ProjectPreview }>()
</script>

<template>
	<NuxtLink :to="`/projects/${project.slug}`" class="project-card">
		<img
			:src="project.image"
			:alt="project.title"
			width="382"
			height="362"
			loading="lazy"
			decoding="async"
		/>
		<span class="project-card__text">{{ project.title }}</span>
	</NuxtLink>
</template>
