import type { VercelRequest, VercelResponse } from '@vercel/node'
import { google } from 'googleapis'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const { code } = req.query as { code?: string }
  if (!code) return res.status(400).end()

  const auth = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI,
  )

  const { tokens } = await auth.getToken(code)
  const accessToken = tokens.access_token

  if (!accessToken) return res.status(400).json({ error: 'no_token' })

  // Store in HttpOnly cookie — 1 hour to match Google's short-lived token
  res.setHeader('Set-Cookie', [
    `google_token=${accessToken}; HttpOnly; Secure; SameSite=Strict; Max-Age=3600; Path=/`,
  ])

  // Close the OAuth popup and signal success to the opener
  return res.send(`
    <script>
      if (window.opener) {
        window.opener.postMessage('avisa_auth_success', '*');
        window.close();
      } else {
        window.location.href = '/';
      }
    </script>
  `)
}
