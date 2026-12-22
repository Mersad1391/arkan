# VOROODKADEH Authentication UI Kit

VOROODKADEH is a static HTML/CSS/JavaScript authentication interface kit. The included authentication forms are front-end demonstrations; they are not a production identity provider.

## Demo authentication flow

- Demo OTP: `12345`
- Login and registration validate form fields in the browser only.
- OTP entry, resend timer, and password recovery are simulated locally.
- Password reset does not change a real account password.
- Google sign-in is a UI placeholder and requires a real OAuth client, callback endpoint, and server-side token validation.
- No credentials, passwords, OTP values, or user records are transmitted to a server by the demo script.

The shared front-end flow is located at `shared/js/befarma-auth-flow.js` and is included by the RTL/LTR demo login and recovery pages.

## Production integration

A production implementation must provide a backend/API. Do not put API secrets, OAuth client secrets, signing keys, or privileged tokens in browser JavaScript.

Suggested endpoints (adapt to the buyer's backend):

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/login` | Verify credentials and create a secure session |
| POST | `/api/auth/register` | Create an account after server-side validation |
| POST | `/api/auth/otp/request` | Request a rate-limited OTP |
| POST | `/api/auth/otp/verify` | Verify OTP on the server |
| POST | `/api/auth/password/forgot` | Start account recovery |
| POST | `/api/auth/password/reset` | Reset password using a short-lived server token |
| GET | `/api/auth/google` | Start the OAuth authorization flow |

### Security requirements

1. Hash passwords with a modern password-hashing algorithm on the server (for example Argon2id or bcrypt); never store plaintext passwords.
2. Enforce OTP expiry, single use, attempt limits, resend cooldowns, and rate limiting on the server.
3. Use HTTPS, secure HttpOnly cookies, appropriate SameSite settings, CSRF protection where applicable, and session rotation.
4. Validate all input on the server. Browser validation is for usability only.
5. Never trust a role, user ID, price, or authorization decision supplied by the browser.
6. OAuth authorization-code exchange and ID-token validation must happen on the server.
7. Do not store passwords or OTPs in localStorage/sessionStorage.

## Static preview

Open the desired file directly or serve the package through a local static web server. The preview code is intentionally fixed and must never be used as real account security.


## Standalone demo routes

Each of the 11 demos in both RTL and LTR includes these route entry files:

- `register.html` opens the registration tab in that demo's `index.html`.
- `verify-otp.html` opens the OTP phone-verification flow in that demo's `index.html`.
- `reset-password.html` opens the password-entry preview in `forgot-password.html`.

These lightweight route files reuse the shared UI and avoid duplicating large HTML documents. The reset-password route is a visual preview only: it does not validate a recovery token or prove that an email/OTP step occurred. A production application must enforce that sequence on the server before accepting a password update.
