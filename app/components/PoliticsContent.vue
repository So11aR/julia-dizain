<script setup lang="ts">
import { politicsContent } from '~/data/politicsContent'
</script>

<template>
	<div class="container" v-html="politicsContent"></div>
</template>
