<script setup lang="ts">
import Swiper from 'swiper'
import { Pagination } from 'swiper/modules'
import type { ProjectSlide } from '~/data/projects'

const props = defineProps<{
	titleHtml: string
	slides: ProjectSlide[]
	pagination: boolean
}>()

const root = ref<HTMLElement | null>(null)
let swiper: Swiper | null = null

onMounted(() => {
	if (!root.value) return
	const swiperEl = root.value.querySelector<HTMLElement>('.swiper')
	if (!swiperEl) return
	const paginationEl = root.value.querySelector<HTMLElement>('.swiper-pagination')

	swiper = new Swiper(swiperEl, {
		modules: [Pagination],
		slidesPerView: 1,
		spaceBetween: 12,
		pagination:
			props.pagination && paginationEl
				? {
						el: paginationEl,
						clickable: true,
					}
				: false,
		breakpoints: {
			840: {
				spaceBetween: 24,
			},
		},
	})
})

onBeforeUnmount(() => {
	swiper?.destroy(true, true)
	swiper = null
})
</script>

<template>
	<section ref="root" class="serpuxov-hero-block">
		<div class="absolute-slider-info">
			<h1 class="serpuxov-hero-block__title" v-html="titleHtml"></h1>
			<div v-if="pagination" class="swiper-pagination"></div>
		</div>

		<div class="serpuxov-swiper">
			<div class="swiper">
				<div class="swiper-wrapper">
					<div v-for="(slide, index) in slides" :key="slide.image" class="swiper-slide">
						<div class="project-card">
							<img
								:src="slide.image"
								:srcset="slide.srcSet"
								:sizes="slide.sizes"
								:width="slide.width"
								:height="slide.height"
								:loading="index === 0 ? 'eager' : 'lazy'"
								:fetchpriority="index === 0 ? 'high' : undefined"
								decoding="async"
								alt=""
							/>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>
