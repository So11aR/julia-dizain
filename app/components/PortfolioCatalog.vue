<script setup lang="ts">
import {
	categoryOptions,
	directionOptions,
	portfolioItems,
	type PortfolioItem,
} from '~/data/portfolio'

const route = useRoute()
const router = useRouter()

function queryValue(value: unknown): string {
	return Array.isArray(value) ? String(value[0] ?? 'all') : String(value ?? 'all')
}

function isValid(options: { value: string }[], value: string) {
	return options.some((option) => option.value === value)
}

const activeDirection = ref(
	isValid(directionOptions, queryValue(route.query.direction)) ? queryValue(route.query.direction) : 'all',
)
const activeCategory = ref(
	isValid(categoryOptions, queryValue(route.query.category)) ? queryValue(route.query.category) : 'all',
)
const filtersOpen = ref(false)
const filtersRoot = ref<HTMLElement | null>(null)

const visibleItems = computed<PortfolioItem[]>(() =>
	portfolioItems.filter((item) => {
		const directionMatch =
			activeDirection.value === 'all' || item.directions.includes(activeDirection.value)
		const categoryMatch =
			activeCategory.value === 'all' || item.categories.includes(activeCategory.value)
		return directionMatch && categoryMatch
	}),
)

function syncQuery() {
	const query = { ...route.query }
	if (activeDirection.value === 'all') delete query.direction
	else query.direction = activeDirection.value
	if (activeCategory.value === 'all') delete query.category
	else query.category = activeCategory.value
	router.replace({ query })
}

function selectDirection(value: string) {
	activeDirection.value = value
	syncQuery()
	filtersOpen.value = false
}

function selectCategory(value: string) {
	activeCategory.value = value
	syncQuery()
	filtersOpen.value = false
}

function resetFilters() {
	activeDirection.value = 'all'
	activeCategory.value = 'all'
	syncQuery()
	filtersOpen.value = false
}

function toggleFilters() {
	filtersOpen.value = !filtersOpen.value
}

function onDocumentClick(event: MouseEvent) {
	if (!filtersOpen.value || !filtersRoot.value) return
	if (!filtersRoot.value.contains(event.target as Node)) filtersOpen.value = false
}

watch(
	() => route.query,
	(query) => {
		const direction = queryValue(query.direction)
		const category = queryValue(query.category)
		activeDirection.value = isValid(directionOptions, direction) ? direction : 'all'
		activeCategory.value = isValid(categoryOptions, category) ? category : 'all'
	},
)

onMounted(() => document.addEventListener('click', onDocumentClick))
onBeforeUnmount(() => document.removeEventListener('click', onDocumentClick))
</script>

<template>
	<main class="portfolio-main">
		<div class="portfolio-header">
			<div class="container">
				<h1 class="portfolio-title">Проекты</h1>
			</div>
		</div>

		<div ref="filtersRoot" class="portfolio-filters">
			<div class="container">
				<button
					class="filters-mobile-header"
					type="button"
					:aria-expanded="filtersOpen"
					aria-controls="portfolio-filters"
					@click.stop="toggleFilters"
				>
					<span class="filters-mobile-title">Фильтры</span>
					<span class="filter-line-mobile"></span>
					<span class="filters-toggle">
						<svg
							class="filters-toggle-icon"
							:style="{ transform: filtersOpen ? 'rotate(180deg)' : 'rotate(0deg)' }"
							width="12"
							height="8"
							viewBox="0 0 12 8"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
							aria-hidden="true"
						>
							<path
								d="M1 1.5L6 6.5L11 1.5"
								stroke="currentColor"
								stroke-width="2"
								stroke-linecap="round"
								stroke-linejoin="round"
							/>
						</svg>
					</span>
				</button>

				<div
					id="portfolio-filters"
					class="portfolio-filters-wrapper filters-dropdown"
					:class="{ active: filtersOpen }"
				>
					<div class="filter-group">
						<div class="filter-label">Отображение</div>
						<div class="filter-line"></div>
						<div class="filter-display">
							<span class="display-option active">Плитка</span>
							<span class="display-option disabled" aria-disabled="true">Список</span>
						</div>
					</div>

					<div class="filter-group">
						<div class="filter-label">Направления</div>
						<div class="filter-line"></div>
						<div id="direction-filters" class="filter-links">
							<button
								v-for="option in directionOptions"
								:key="option.value"
								type="button"
								class="filter-link"
								:class="{ active: activeDirection === option.value }"
								:aria-pressed="activeDirection === option.value"
								@click="selectDirection(option.value)"
							>
								{{ option.label }}
							</button>
						</div>
					</div>

					<div class="filter-group">
						<div class="filter-label">Категории</div>
						<div class="filter-line"></div>
						<div id="category-filters" class="filter-links">
							<button
								v-for="option in categoryOptions"
								:key="option.value"
								type="button"
								class="filter-link"
								:class="{ active: activeCategory === option.value }"
								:aria-pressed="activeCategory === option.value"
								@click="selectCategory(option.value)"
							>
								{{ option.label }}
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>

		<div class="container">
			<div v-show="visibleItems.length > 0" class="portfolio-wrapper">
				<template v-for="item in visibleItems" :key="item.title">
					<NuxtLink
						v-if="item.slug"
						:to="`/projects/${item.slug}`"
						:class="item.className"
					>
						<span class="portfolio-item-text">{{ item.title }}</span>
					</NuxtLink>
					<div v-else :class="item.className">
						<span class="portfolio-item-text">{{ item.title }}</span>
					</div>
				</template>
			</div>

			<div
				id="portfolio-no-results"
				class="portfolio-no-results"
				:style="{ display: visibleItems.length === 0 ? 'block' : 'none' }"
			>
				<div class="no-results-content">
					<div class="no-results-title">Ничего не&nbsp;нашлось</div>
					<div class="no-results-text">Попробуйте изменить параметры фильтрации</div>
					<button id="reset-filters-btn" class="no-results-reset" type="button" @click="resetFilters">
						Сбросить фильтры
					</button>
				</div>
			</div>
		</div>
	</main>
</template>
