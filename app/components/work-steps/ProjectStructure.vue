<script setup lang="ts">
import { structureItems } from '~/data/workSteps'

const leftFirstRow = structureItems.slice(0, 7)
const leftSecondRow = structureItems.slice(7, 13)
const rightRow = structureItems.slice(13, 22)
</script>

<template>
	<section class="project-structure-section">
		<div class="container-right">
			<div class="bg-beige">
				<div class="project-structure-section__heading-block">
					<div class="project-structure-heading-left">
						<h2 class="project-structure-heading-h1">
							<span>Состав проекта</span>
						</h2>
						<p class="project-structure-heading-p">(Пример дизайн-проект)</p>
					</div>
					<div class="project-structure-heading-right">
						<p>
							Пункты, отмеченные знаком «**»(звездочки)&nbsp;— не&nbsp;являются обязательными для
							исполнения и&nbsp;выполняются лишь вслучае производственной необходимости.
						</p>
					</div>
				</div>
			</div>
		</div>

		<div class="container">
			<div class="work-steps-project-wrapper">
				<div class="work-steps-project-wrapper__left-col">
					<div class="check-list-row">
						<div class="work-steps-check-list">
							<div
								v-for="item in leftFirstRow"
								:key="item.number"
								class="work-steps-check-list__item"
							>
								<h3 class="work-steps-check-list__text">
									<span>{{ item.number }}</span>{{ ' ' }}
									<template v-for="(line, index) in item.titleLines" :key="line">
										{{ line }}
										<br v-if="index < item.titleLines.length - 1" />
									</template>
								</h3>
							</div>
						</div>

						<img
							class="check-list-image--absolute-mobile"
							src="/img/pages-work-steps/project-01-mobile.webp"
							alt=""
							width="359"
							height="269"
							loading="lazy"
							decoding="async"
						/>
						<img
							class="check-list-image--absolute-1"
							src="/img/pages-work-steps/project-01-tablet.webp"
							alt=""
							width="301"
							height="287"
							loading="lazy"
							decoding="async"
						/>
						<img
							class="check-list-image"
							src="/img/pages-work-steps/project-01.webp"
							alt=""
							width="239"
							height="279"
							loading="lazy"
							decoding="async"
						/>
					</div>

					<div class="check-list-row">
						<img
							class="check-list-image"
							src="/img/pages-work-steps/project-02.webp"
							alt=""
							width="240"
							height="276"
							loading="lazy"
							decoding="async"
						/>
						<img
							class="check-list-image--absolute-2"
							src="/img/pages-work-steps/project-02-tablet.webp"
							alt=""
							width="374"
							height="231"
							loading="lazy"
							decoding="async"
						/>
						<img
							class="check-list-image--absolute-mobile"
							src="/img/pages-work-steps/project-02-mobile.webp"
							alt=""
							width="359"
							height="276"
							loading="lazy"
							decoding="async"
						/>

						<div class="work-steps-check-list">
							<div
								v-for="item in leftSecondRow"
								:key="item.number"
								class="work-steps-check-list__item"
							>
								<h3 class="work-steps-check-list__text">
									<span>{{ item.number }}</span>{{ ' ' }}
									<template v-for="(line, index) in item.titleLines" :key="line">
										{{ line }}
										<br v-if="index < item.titleLines.length - 1" />
									</template>
								</h3>
							</div>
						</div>
					</div>

					<div class="check-list-notice">
						<p class="check-list-notice__text">
							В&nbsp;состав проекта не&nbsp;входят инженерные работы. Стоимость данных услуг
							рассчитывается после согласования планировок
						</p>
					</div>
				</div>

				<div class="work-steps-project-wrapper__right-col">
					<div class="check-list-row">
						<div class="work-steps-check-list">
							<div
								v-for="item in rightRow"
								:key="item.number"
								class="work-steps-check-list__item"
							>
								<h3 class="work-steps-check-list__text">
									<span>{{ item.number }}</span>{{ ' ' }}
									<template v-for="(line, index) in item.titleLines" :key="line">
										{{ line }}
										<br v-if="index < item.titleLines.length - 1" />
									</template>
								</h3>
							</div>
						</div>

						<img
							class="check-list-image--absolute-mobile"
							src="/img/pages-work-steps/project-03-mobile.webp"
							alt=""
							width="359"
							height="276"
							loading="lazy"
							decoding="async"
						/>
						<img
							class="check-list-image--absolute-3"
							src="/img/pages-work-steps/project-03-tablet.webp"
							alt=""
							width="318"
							height="353"
							loading="lazy"
							decoding="async"
						/>
						<img
							class="check-list-image"
							src="/img/pages-work-steps/project-03.webp"
							alt=""
							width="300"
							height="373"
							loading="lazy"
							decoding="async"
						/>
					</div>
				</div>

				<div class="check-list-notice--tablet">
					<p class="check-list-notice__text">
						В&nbsp;состав проекта не&nbsp;входят инженерные работы. Стоимость данных услуг
						рассчитывается после согласования планировок
					</p>
				</div>
			</div>
		</div>
	</section>
</template>
