# VOROODKADEH Admin Panel — Preview Behavior

The admin panel is a static front-end demonstration. It does not manage real users, sessions, authentication providers, or production infrastructure.

## Available preview interactions

- Theme color, glass blur, and corner-radius controls update the current page.
- Authentication method toggles and appearance settings can be saved in the current browser using localStorage.
- Discard removes the saved preview configuration and reloads the page defaults.
- Added registration fields are inserted into the current page using safe DOM text nodes.
- The user search filters the visible sample rows by name, email, or other row text.
- The custom-field modal opens and closes; submitted fields are added to the current page preview.
- Chart period controls update their selected state but the chart data remains illustrative and static.
- Pagination controls explain that only the sample rows are available; no additional pages are fetched.
- Session export downloads a CSV generated from the visible sample table.
- Block, unblock, and end-session controls only change the visual status of sample rows.
- Role/access editing is a placeholder.

## Storage and privacy

Settings are stored locally under a page-specific browser key. They are not uploaded, synchronized, or shared with other visitors. Clearing browser site data removes the saved preview configuration. The demo does not store passwords, OTPs, or real user records.

## Production requirements

To turn this interface into a real admin console, connect it to authenticated backend endpoints. Enforce administrator roles and permissions on the server, audit all privileged actions, validate and sanitize input, protect state-changing requests against CSRF, and never trust UI visibility or browser-stored values as authorization.
