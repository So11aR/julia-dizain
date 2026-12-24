<script setup lang="ts">
import { Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/vue'
import type { ProjectPreview } from '~/data/homeProjects'

defineProps<{
	projects: ProjectPreview[]
	nextEl: string
	prevEl: string
}>()

const modules = [Navigation]
</script>

<template>
	<Swiper
		class="swiper"
		:modules="modules"
		:slides-per-view="1"
		:space-between="12"
		:breakpoints="{ 840: { spaceBetween: 24 } }"
		:navigation="{ nextEl, prevEl }"
	>
		<SwiperSlide v-for="project in projects" :key="project.slug">
			<ProjectCard :project="project" />
		</SwiperSlide>
	</Swiper>
</template>
