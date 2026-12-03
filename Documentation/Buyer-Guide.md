# ARKAN — Buyer Installation & Customization Guide

## Included
ARKAN is a static HTML/CSS/JavaScript authentication UI kit with 10 demos in RTL and LTR: Medical, Creative, Corporate, E-Commerce, Motion, Education, Fintech, Cars, Real Estate, and Beauty. Each demo includes login, recovery, admin-preview, and lightweight register/OTP/reset entry routes.

**This is not a WordPress theme or production authentication system.** No WordPress installer, PHP backend, database, SMS gateway, OAuth provider, or production admin API is included.

## Local preview
1. Extract the complete package.
2. Open the extracted project root folder in Visual Studio Code.
3. Install or enable the Live Server extension.
4. In the Explorer, right-click the desired index.html inside RTL/ or LTR/ and select Open with Live Server.
5. Keep the original folder structure intact so all relative asset and script paths continue to work.

For example, the Medical RTL preview is RTL/01-Medical/index.html. The Cars demo keeps the legacy folder name 09-SaaS for route compatibility; its current design and content are for an automotive showroom.

## cPanel / File Manager deployment
1. Sign in to the hosting control panel and open File Manager.
2. Enter the web root (commonly public_html) or a subfolder.
3. Upload and extract the complete package.
4. Preserve assets/, shared/, Demo-Showcase/, RTL/, and LTR/ paths.
5. Open the selected demo URL, such as https://example.com/RTL/01-Medical/.

To serve one demo from the domain root, configure the document root to that demo directory or add a landing page. Renaming shared folders requires updating relative paths.

## FTP / SFTP deployment
1. Connect with an FTP/SFTP client using hosting credentials.
2. Navigate to the target web root.
3. Upload all extracted files and folders without changing their structure.
4. Wait for transfer completion.
5. Open the demo and verify styles, images, and scripts load. Prefer SFTP where available.

## RTL and LTR
Use RTL/ for Persian, Arabic, and other right-to-left languages; use LTR/ for English and left-to-right languages. The two page sets are separate. Update copy and document language when localizing.

## Customization
- Replace assets/brand/arkan-logo.svg with a logo you are licensed to use.
- Replace catalog thumbnails in Demo-Showcase/previews/ while preserving filenames, or update the references.
- Replace each demo's local image artwork in assets/images/demos/. The Cars demo references an automotive hero image at assets/images/arkan-car-hero.jpg. Include this file in the release package at that exact path, or update both RTL/LTR references to the image you provide.
- Edit labels, headings, placeholders, and footer copy in the selected HTML pages.
- Adjust shared theme variables and responsive rules in assets/css/arkan-art-direction.css and demo-specific stylesheets.
- Keep the shared scripts in shared/js/ linked.
- Re-test RTL/LTR and mobile/desktop after changes.

## Demo behavior
The preview OTP is 12345. Login, registration, OTP, recovery, Google sign-in, and admin interactions are previews only. They do not create accounts, send SMS/email, authenticate users, update passwords, or manage production sessions. Admin appearance settings are stored in the current browser; table records are sample data.

## Production backend
Implement secure server endpoints for login, registration, OTP request/verification, password recovery/reset, and OAuth. Read the Authentication Integration guide in Docs. Use server-side validation, Argon2id/bcrypt password hashing, OTP expiry and attempt limits, rate limiting, HTTPS, secure session cookies, CSRF protection where applicable, and server-side administrator authorization. Browser validation and localStorage are not security controls.

## Updating
This static HTML/CSS/JS product has no WordPress dashboard updater. For a newer release: back up customizations, compare the release, merge custom content/styles, upload the updated files while preserving folders, then re-test. Never overwrite customized files without a backup.

## Support
Use the seller's official support channel. Include order information, product version, affected demo path, browser, and a concise issue description. Never send passwords, API secrets, OTPs, or hosting credentials.

## Package map
ARKAN/
- RTL/ — 10 right-to-left demos
- LTR/ — 10 left-to-right demos
- assets/ — Shared brand, styles, and images
- shared/ — Shared scripts
- Demo-Showcase/ — Product catalog and previews
- Docs/ — Integration and admin-preview notes
- Documentation/ — Buyer and QA guides
