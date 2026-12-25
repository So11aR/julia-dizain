interface ChatraFunction {
	(...args: unknown[]): void
	q?: unknown[][]
}

const CHATRA_SCRIPT_SRC = 'https://call.chatra.io/chatra.js'
const INTERACTION_EVENTS = ['pointerdown', 'keydown', 'touchstart', 'scroll'] as const
const IDLE_DELAY_MS = 1500
const IDLE_TIMEOUT_MS = 4000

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

	let loaded = false
	let idleTimer: number | undefined

	function cleanup() {
		for (const event of INTERACTION_EVENTS) {
			window.removeEventListener(event, loadChatra)
		}
		if (idleTimer !== undefined) {
			window.clearTimeout(idleTimer)
			idleTimer = undefined
		}
	}

	function loadChatra() {
		if (loaded) return
		loaded = true
		cleanup()

		const script = document.createElement('script')
		script.async = true
		script.src = CHATRA_SCRIPT_SRC
		document.head.appendChild(script)
	}

	for (const event of INTERACTION_EVENTS) {
		window.addEventListener(event, loadChatra, { once: true, passive: true })
	}

	function scheduleIdleLoad() {
		idleTimer = window.setTimeout(() => {
			idleTimer = undefined
			if (typeof window.requestIdleCallback === 'function') {
				window.requestIdleCallback(loadChatra, { timeout: IDLE_TIMEOUT_MS })
			} else {
				loadChatra()
			}
		}, IDLE_DELAY_MS)
	}

	if (document.readyState === 'complete') {
		scheduleIdleLoad()
	} else {
		window.addEventListener('load', scheduleIdleLoad, { once: true })
	}
})
