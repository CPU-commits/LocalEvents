import { setSession } from '~~/server/utils/cookies'
import { decrypt } from '~~/server/utils/encrypt'
import { storage } from '~~/server/utils/storage'
import { COOKIE_SESSION } from '~~/shared/cookies'

export default defineEventHandler(async (event) => {
	const cookieSession = getCookie(event, COOKIE_SESSION)
	if (!cookieSession) return {}

	// Descrypt and send session
	const decryptedId = decrypt(cookieSession)

	// Extend session
	const session = (await storage.getItem(decryptedId)) as string

	return await setSession(decryptedId, session, event)
})
