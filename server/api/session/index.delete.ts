import { decrypt } from '~~/server/utils/encrypt'
import { storage } from '~~/server/utils/storage'
import { COOKIE_SESSION } from '~~/shared/cookies'

export default defineEventHandler(async (event) => {
	const cookieSession = getCookie(event, COOKIE_SESSION)
	if (!cookieSession)
		return {
			success: true,
		}

	// Descrypt and send session
	const decryptedId = decrypt(cookieSession)

	await storage.removeItem(decryptedId)
	deleteCookie(event, COOKIE_SESSION)

	return {
		success: true,
	}
})
