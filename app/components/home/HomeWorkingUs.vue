<script setup lang="ts">
const benefits = [
	{ number: '01', text: ['Многолетний', 'опыт'] },
	{ number: '02', text: ['Внимание', 'к\u00a0деталям'] },
	{ number: '03', text: ['Авторский', 'и\u00a0технический надзор'] },
	{ number: '04', text: ['Решение', 'нестандартных ситуаций'] },
	{ number: '05', text: ['Вся необходимая', 'документация'] },
]
</script>

<template>
	<section class="main-working-us">
		<div class="main-working-us__title-wrapper">
			<h2 class="main-working-us__title">
				Работая с&nbsp;нами<br />
				<span>вы&nbsp;получаете</span>
			</h2>
		</div>

		<div class="container">
			<div class="main-working-us__blocks-holder">
				<div class="working-left">
					<img
						src="/img/projects/main-working-us-vertical-01.webp"
						alt=""
						width="260"
						height="684"
						loading="lazy"
						decoding="async"
					/>
					<img
						src="/img/projects/main-working-us-vertical-02.webp"
						alt=""
						width="260"
						height="529"
						loading="lazy"
						decoding="async"
					/>
				</div>

				<div class="working-right">
					<div v-for="benefit in benefits" :key="benefit.number" class="working-right__item">
						<p class="working-right__item-number">{{ benefit.number }}</p>
						<h3 class="working-right__item-text">
							<template v-for="(line, index) in benefit.text" :key="line">
								{{ line }}
								<br v-if="index < benefit.text.length - 1" />
							</template>
						</h3>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>
