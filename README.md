# ARKAN — HTML Authentication UI Kit

ARKAN is a front-end HTML/CSS/JavaScript UI kit for login, registration, OTP, and password-recovery experiences.

> **Scope:** This repository contains front-end interfaces and demo interactions. Real authentication, SMS/email delivery, OAuth, persistent user data, and secure session management must be connected to the buyer's own backend/API. Demo forms do not authenticate real users.

## Repository layout

```text
arkan-html-template/
├── Demo-Showcase/       # Central demo catalog
├── RTL/                 # Persian / right-to-left demos
│   ├── 01-Medical/
│   ├── 02-Creative/
│   ├── 03-Corporate/
│   ├── 04-E-Commerce/
│   ├── 05-Motion/
│   ├── 06-Education/
│   ├── 07-Fintech/
│   ├── 08-Real-Estate/
│   ├── 09-SaaS/
│   └── 10-Beauty/
├── LTR/                 # English / left-to-right demos
│   └── (same ten demo folders)
├── Shared/              # Shared front-end utilities
├── UI-Components/       # Reusable UI component examples
├── Documentation/       # Product and integration documentation
└── befarma/             # Original creative demo; preserved during migration
```

## Demo catalog

Open `Demo-Showcase/index.html` in a browser. The catalog currently links to the original creative demo. The remaining nine concepts are planned and their folders are prepared; they are not represented as completed demos yet.

## Development

- Active development branch: `work/arkan-development`
- Keep `main` unchanged until the product is reviewed and approved.
- Keep each demo self-contained, with relative asset paths.
- Share generic behavior through `Shared/`; keep each demo's visual identity in its own folder.
- Provide both RTL and LTR versions for every completed demo.

## Integration boundary

Client-side validation is for user experience only. Validate credentials and all sensitive data on the server. Never store passwords, authentication tokens, or secrets in browser storage.
