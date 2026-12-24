<script setup lang="ts">
import { serviceImage, services } from '~/data/services'
</script>

<template>
	<div class="uslugi-mobile-wrapper">
		<div v-for="service in services" :key="service.image" class="uslugi-mobile-card">
			<picture>
				<img :src="serviceImage(service.image)" :alt="service.mobileTitle" />
			</picture>
			<span class="uslugi-mobile-card__text">{{ service.mobileTitle }}</span>
			<div class="uslugi-bg-shadow"></div>
		</div>
	</div>
</template>
