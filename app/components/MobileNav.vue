<script setup lang="ts">
import { navigation } from '~/data/navigation'

const props = defineProps<{ open: boolean }>()
const emit = defineEmits<{ close: [] }>()

const route = useRoute()

function closeOnNavigate() {
	emit('close')
}

function onKeydown(event: KeyboardEvent) {
	if (event.key === 'Escape' && props.open) emit('close')
}

watch(
	() => props.open,
	(open) => {
		if (import.meta.client) document.body.classList.toggle('no-scroll', open)
	},
	{ immediate: true },
)

watch(
	() => route.fullPath,
	() => {
		if (props.open) emit('close')
	},
)

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => {
	window.removeEventListener('keydown', onKeydown)
	if (import.meta.client) document.body.classList.remove('no-scroll')
})
</script>

<template>
	<div
		id="mobile-navigation"
		class="mobile-nav"
		:class="{ 'mobile-nav--open': open }"
		:aria-hidden="!open"
		:inert="!open || undefined"
	>
		<div class="mobile-nav__container">
			<div class="mobile-nav__row">
				<NuxtLink to="/" class="logo-tablet" @click="closeOnNavigate">
					<span class="logo-tablet__title">Юлия Солнцева</span>
					<span class="logo-tablet__subtitle">Архитектурное бюро</span>
				</NuxtLink>
			</div>

			<div class="mobile-nav__row">
				<nav aria-label="Мобильная навигация">
					<ul class="mobile-nav__list">
						<li v-for="item in navigation" :key="item.to">
							<NuxtLink class="mobile-nav__list-item" :to="item.to" @click="closeOnNavigate">
								{{ item.label }}
							</NuxtLink>
						</li>
					</ul>
				</nav>
			</div>
		</div>
	</div>
</template>
