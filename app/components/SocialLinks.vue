<script setup lang="ts">
import { socials } from '~/data/navigation'

const props = withDefaults(defineProps<{ variant?: 'footer' | 'contacts' }>(), {
	variant: 'footer',
})

const rootClass = computed(() =>
	props.variant === 'footer' ? 'footer-content__social-icons' : 'social-icons',
)
const linkClass = computed(() =>
	props.variant === 'footer' ? 'footer-content__link' : 'social-icons__link',
)
</script>

<template>
	<div :class="rootClass">
		<a
			v-for="social in socials"
			:key="social.id"
			:href="social.href"
			target="_blank"
			rel="noopener noreferrer"
			:class="linkClass"
			:aria-label="social.label"
		>
			<svg class="icon" :class="`icon--${social.id}`" aria-hidden="true">
				<use :href="`/img/svgsprite/sprite.symbol.svg#${social.id}`"></use>
			</svg>
		</a>
	</div>
</template>
