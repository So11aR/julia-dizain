<script setup lang="ts">
const route = useRoute()
const menuOpen = ref(false)

watch(
	() => route.fullPath,
	() => {
		menuOpen.value = false
	},
)
</script>

<template>
	<div class="app-layout">
		<AppHeader :menu-open="menuOpen" @toggle-menu="menuOpen = !menuOpen" />
		<MobileNav :open="menuOpen" @close="menuOpen = false" />

		<div class="app-content">
			<slot />
		</div>

		<AppFooter :with-background="Boolean(route.meta.footerBackground)" />
	</div>
</template>

<style lang="scss">
#__nuxt {
	display: flex;
	flex-direction: column;
	min-height: 100vh;
	width: 100%;
}

.app-layout {
	display: flex;
	flex-direction: column;
	min-height: 100vh;
	width: 100%;
}

.app-content {
	display: flex;
	flex: 1 0 auto;
	flex-direction: column;
}
</style>
