<script setup lang="ts">
import { navigation } from '~/data/navigation'

defineProps<{ menuOpen: boolean }>()
const emit = defineEmits<{ toggleMenu: [] }>()
</script>

<template>
	<header class="header">
		<div class="container">
			<div class="header__row">
				<div class="header__left-items">
					<NuxtLink to="/" class="logo" aria-label="Юлия Солнцева — на главную">
						<span class="logo__title">Юлия Солнцева</span>
						<span class="logo__subtitle">Архитектурное бюро</span>
					</NuxtLink>
				</div>

				<nav class="header__right-items" aria-label="Основная навигация">
					<NuxtLink
						v-for="item in navigation"
						:key="item.to"
						:to="item.to"
						class="header__nav-link"
					>
						{{ item.label }}
					</NuxtLink>
				</nav>

				<button
					class="mobile-nav-btn"
					type="button"
					aria-label="Открыть меню"
					:aria-expanded="menuOpen"
					aria-controls="mobile-navigation"
					@click="emit('toggleMenu')"
				>
					<span class="nav-icon" :class="{ 'nav-icon--active': menuOpen }"></span>
				</button>
			</div>
		</div>
	</header>
</template>
