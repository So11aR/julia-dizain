<script setup lang="ts">
import { contacts } from '~/data/navigation'

withDefaults(defineProps<{ withBackground?: boolean }>(), {
	withBackground: false,
})
</script>

<template>
	<footer class="footer">
		<div v-if="withBackground" class="bg-footer footer-image-1" aria-hidden="true"></div>

		<div class="container">
			<div class="footer-padding">
				<div class="footer-content">
					<div class="footer-content__col">
						<NuxtLink to="/about" class="footer-content__link">Обо мне</NuxtLink>
						<NuxtLink to="/portfolio" class="footer-content__link">Портфолио</NuxtLink>
						<NuxtLink to="/uslugi" class="footer-content__link">Услуги</NuxtLink>
					</div>

					<div class="footer-content__col">
						<NuxtLink to="/work-steps" class="footer-content__link">Этапы работ</NuxtLink>
						<NuxtLink to="/contacts" class="footer-content__link">Контакты</NuxtLink>
					</div>

					<div class="footer-content__col">
						<span class="footer-content__link">
							ОГРН/ОГРНИП <span>323774600416227</span>
						</span>
						<span class="footer-content__link">ИНН 505010615101</span>
						<span class="footer-content__logo">Юлия Солнцева</span>
					</div>

					<div class="footer-content__col">
						<a :href="contacts.phoneHref" class="footer-content__link">{{ contacts.phone }}</a>
						<a :href="contacts.emailHref" class="footer-content__link">{{ contacts.email }}</a>
						<SocialLinks variant="footer" />
					</div>
				</div>

				<div class="politics-footer-link">
					<NuxtLink to="/politics">Политика конфиденциальности</NuxtLink>
				</div>
			</div>
		</div>
	</footer>
</template>
