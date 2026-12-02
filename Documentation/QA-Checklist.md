# ARKAN Release QA Checklist

This checklist distinguishes source-level checks from real browser acceptance tests.

## Repository coverage
- [x] 10 demo folders in RTL and 10 in LTR.
- [x] Every demo has index, forgot-password, admin, register, verify-otp, and reset-password pages.
- [x] Shared auth script is referenced by login and recovery pages.
- [x] Shared admin script is referenced by admin pages.
- [x] All 10 preview image files exist in the repository.
- [x] Shared stylesheet includes mobile breakpoints and reduced-motion handling.

## Authentication — source-level
- [x] Login is intercepted by the shared script and explains that real sign-in requires an API.
- [x] Registration validates fields and transitions to the demo OTP flow.
- [x] OTP preview accepts the documented fixed code.
- [x] OTP resend is identified as a preview and does not claim to send SMS.
- [x] Recovery is local preview only; it does not update a real password.
- [x] Google SSO is a placeholder requiring OAuth and a server callback.
- [x] Password visibility, auth tabs, OTP digit normalization, and paste handling exist in the page/shared scripts.
- [x] Removed fake login and registration success alerts from all 20 index pages.
- [x] Removed fake Google-connection success alert from all 20 index pages.
- [x] Removed fake CDN-upload alert from all 20 admin pages; style actions remain clearly preview-only.

## Admin — source-level
- [x] Admin pages load the shared preview script.
- [x] Admin controls are documented as local/sample-only interactions.
- [x] CSV export uses sample table content.
- [x] Production authorization and audit logging are documented as backend responsibilities.

## Visual — source-level
- [x] All 20 login pages reference shared art-direction CSS.
- [x] All 20 recovery pages reference shared art-direction CSS.
- [x] The 14 image-led login pages (7 demos × RTL/LTR) include a hero photograph and matching local SVG fallback.
- [x] Corporate, Motion, and Education (6 pages across RTL/LTR) use intentional image-free CSS/animated visual compositions.
- [x] Hero copy is layered over the image with a dark readability gradient; the old blanket CSS rule that hid all hero children has been removed.
- [x] Motion login, registration, and OTP use the current planet-and-orbit keyframes; the recovery page retains its separate slow photo rotation. Reduced-motion handling is present.
- [x] Mobile breakpoints and reduced-motion handling exist.

## Repeatable source validation
Run the following command from the extracted ARKAN project root (Node.js required):
```bash
node tools/validate-arkan.mjs
```
The script checks all 20 demo variants, all 120 route files, shared authentication and admin-preview script references, hero image fallbacks, shared stylesheet safeguards, current Motion keyframes/selectors, and catalog structure. It does not replace manual browser testing or verify remote image-host availability.

## Manual browser acceptance — NOT EXECUTED
These checks require a real browser and are not passed by repository inspection:
- [ ] Open all 14 image-led login pages and inspect image loading and image crop.
- [ ] Open the 6 image-free Corporate, Motion, and Education login pages and inspect their visual compositions.
- [ ] Repeat at desktop, tablet, and narrow mobile widths.
- [ ] Click every auth tab, password visibility control, OTP action, recovery link, and admin link.
- [ ] Submit invalid/valid demo values and verify messages and no false-success state.
- [ ] Complete OTP preview with the documented code.
- [ ] Complete recovery steps and back navigation.
- [ ] Test admin controls and CSV download.
- [ ] Inspect console/network for JavaScript errors, missing files, blocked images, and 404 responses.
- [ ] Verify external fonts/icons/images on the target hosting/network.

## Release limitation
No automated browser runner is available in this work session. Browser rendering, external image availability, real-device behavior, console output, and end-to-end click testing remain unverified. Do not claim these checks passed until manually executed.

The fixed OTP, local admin settings, and authentication outcomes are previews. A production backend and security review are required before real accounts use this UI.
