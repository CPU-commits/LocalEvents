import { randomUUID } from 'crypto'
import { setSession } from '../utils/cookies'
import type { Session } from '#shared/types/session/session'
import { COOKIE_SESSION } from '#shared/cookies'

export default defineEventHandler(async (event) => {
	if (event.node.req.url === '/api/healthz') return
	// Create cookie if not exists
	const session = getCookie(event, COOKIE_SESSION)

	if (!session) {
		const uid = randomUUID()
		// Set session
		await setSession(
			uid,
			JSON.stringify({
				createdAt: new Date(),
				uid,
			} as Session),
			event,
		)
	}
})
