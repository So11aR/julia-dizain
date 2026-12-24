<script setup lang="ts">
withDefaults(
	defineProps<{
		category: string
		title: string
		tabletArrowInPicture?: boolean
	}>(),
	{
		tabletArrowInPicture: true,
	},
)
</script>

<template>
	<p class="pages-navigation-descktop">
		<a href="/portfolio" class="pages-navigation-descktop__link pages-navigation-descktop--underline">Все проекты</a>
		<picture><img class="text-arrow" src="/img/arrow-right-thin.webp" alt="" decoding="async" /></picture>
		<span class="pages-navigation-descktop__text pages-navigation-descktop--underline">{{ category }}</span>
		<picture><img class="text-arrow" src="/img/arrow-right-thin.webp" alt="" decoding="async" /></picture>
		<span class="pages-navigation-descktop__text">{{ title }}</span>
	</p>

	<p class="pages-navigation-tablet">
		<picture v-if="tabletArrowInPicture">
			<img class="text-arrow" src="/img/arrow-left-thin-tablet.webp" alt="" decoding="async" />
		</picture>
		<img v-else class="text-arrow" src="/img/arrow-left-thin-tablet.webp" alt="" decoding="async" />
		<a href="/portfolio" class="pages-navigation-tablet__link pages-navigation-tablet--underline">{{ category }}</a>
	</p>
</template>
