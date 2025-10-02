import type { AuthData } from '~/stores/useAuthStore'
import { decrypt } from '~~/server/utils/encrypt'
import { storage } from '~~/server/utils/storage'
import { COOKIE_SESSION } from '~~/shared/cookies'
import type { Session } from '~~/shared/types/session/session'

export default defineEventHandler(
	async (event): Promise<Session<AuthData> | null> => {
		const cookieSession = getCookie(event, COOKIE_SESSION)
		if (!cookieSession || cookieSession === 'undefined') return null

		// Descrypt and send session
		const decryptedId = decrypt(cookieSession)

		const session = await storage.getItem<Session<AuthData>>(decryptedId)
		if (!session) return null

		return session
	},
)
