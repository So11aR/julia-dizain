interface ChatraFunction {
	(...args: unknown[]): void
	q?: unknown[][]
}

export default defineNuxtPlugin(() => {
	const chatraId = useRuntimeConfig().public.chatraId
	if (!chatraId) return

	const w = window as Window & {
		ChatraID?: string
		Chatra?: ChatraFunction
	}

	w.ChatraID = chatraId
	const chatra: ChatraFunction =
		w.Chatra ||
		function (...args: unknown[]) {
			chatra.q?.push(args)
		}
	chatra.q = chatra.q || []
	w.Chatra = chatra

	const script = document.createElement('script')
	script.async = true
	script.src = 'https://call.chatra.io/chatra.js'
	document.head.appendChild(script)
})
