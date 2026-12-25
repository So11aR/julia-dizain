<script setup lang="ts">
defineProps<{
	category: string
	title: string
}>()
</script>

<template>
	<p class="pages-navigation-descktop">
		<a href="/portfolio" class="pages-navigation-descktop__link pages-navigation-descktop--underline">Все проекты</a>
		<img
			class="text-arrow"
			src="/img/arrow-right-thin.webp"
			alt=""
			width="11"
			height="19"
			loading="lazy"
			decoding="async"
		/>
		<span class="pages-navigation-descktop__text pages-navigation-descktop--underline">{{ category }}</span>
		<img
			class="text-arrow"
			src="/img/arrow-right-thin.webp"
			alt=""
			width="11"
			height="19"
			loading="lazy"
			decoding="async"
		/>
		<span class="pages-navigation-descktop__text">{{ title }}</span>
	</p>

	<p class="pages-navigation-tablet">
		<img
			class="text-arrow"
			src="/img/arrow-left-thin-tablet.webp"
			alt=""
			width="6"
			height="9"
			loading="lazy"
			decoding="async"
		/>
		<a href="/portfolio" class="pages-navigation-tablet__link pages-navigation-tablet--underline">{{ category }}</a>
	</p>
</template>
