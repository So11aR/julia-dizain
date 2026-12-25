<script setup lang="ts">
import { serviceImage, serviceImageSize, services } from '~/data/services'
</script>

<template>
	<div class="uslugi-mobile-wrapper">
		<div v-for="(service, index) in services" :key="service.image" class="uslugi-mobile-card">
			<img
				:src="serviceImage(service.image)"
				:alt="service.mobileTitle"
				:width="serviceImageSize(service.image).width"
				:height="serviceImageSize(service.image).height"
				:loading="index === 0 ? 'eager' : 'lazy'"
				:fetchpriority="index === 0 ? 'high' : undefined"
				decoding="async"
			/>
			<span class="uslugi-mobile-card__text">{{ service.mobileTitle }}</span>
			<div class="uslugi-bg-shadow"></div>
		</div>
	</div>
</template>
